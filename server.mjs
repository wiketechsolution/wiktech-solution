import { createServer } from "node:http";
import { existsSync, readFileSync } from "node:fs";
import { extname, join, resolve } from "node:path";
import { config } from "./server/config.mjs";
import { getStore, STATUSES } from "./server/db.mjs";
import { extractLead, SUBMISSION_TYPES, validateSubmission } from "./server/validate.mjs";
import { clientIp, rateLimit } from "./server/ratelimit.mjs";
import { notifyNewLead } from "./server/notify.mjs";

const CONTENT_TYPES = {
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".txt": "text/plain",
  ".xml": "application/xml",
  ".json": "application/json",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

// POST /api/bookings writes rows of type "booking".
const ROUTE_TO_TYPE = { contact: "contact", audit: "audit", bookings: "booking" };

let store;

/* --------------------------------- helpers -------------------------------- */

function corsHeaders(request) {
  const origin = request.headers.origin;
  if (!origin || !config.allowedOrigins.length) return {};
  if (!config.allowedOrigins.includes(origin)) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, PATCH, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function send(response, request, status, body, extraHeaders = {}) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    ...corsHeaders(request),
    ...extraHeaders,
  });
  response.end(JSON.stringify(body));
}

async function readJsonBody(request, response) {
  let raw = "";
  for await (const chunk of request) {
    raw += chunk;
    if (Buffer.byteLength(raw) > config.maxBodyBytes) {
      send(response, request, 413, { error: "Request body is too large." });
      request.destroy();
      return undefined;
    }
  }

  if (!raw.trim()) return {};

  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      send(response, request, 400, { error: "Request body must be a JSON object." });
      return undefined;
    }
    return parsed;
  } catch {
    send(response, request, 400, { error: "Request body must be valid JSON." });
    return undefined;
  }
}

/** Constant-time-ish bearer check for the admin routes. */
function isAdmin(request) {
  if (!config.adminToken) return false;
  const header = request.headers.authorization ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (token.length !== config.adminToken.length) return false;
  let diff = 0;
  for (let i = 0; i < token.length; i += 1) {
    diff |= token.charCodeAt(i) ^ config.adminToken.charCodeAt(i);
  }
  return diff === 0;
}

function requireAdmin(request, response) {
  if (!config.adminToken) {
    send(response, request, 503, {
      error: "Admin API is disabled. Set ADMIN_TOKEN to enable it.",
    });
    return false;
  }
  if (!isAdmin(request)) {
    send(response, request, 401, { error: "Unauthorized." }, {
      "WWW-Authenticate": 'Bearer realm="wiktech-admin"',
    });
    return false;
  }
  return true;
}

/* --------------------------------- routes --------------------------------- */

async function handleSubmission(request, response, type) {
  const ip = clientIp(request);
  const limit = rateLimit(`submit:${ip}`);
  if (!limit.allowed) {
    send(
      response,
      request,
      429,
      { error: "Too many submissions. Please try again shortly." },
      { "Retry-After": String(limit.retryAfterSec) }
    );
    return;
  }

  const body = await readJsonBody(request, response);
  if (body === undefined) return;

  const result = validateSubmission(type, body);
  if (!result.ok) {
    // Honeypot hits get a success response so bots do not learn they were caught.
    if (result.spam) {
      send(response, request, 201, { ok: true, message: "Submission received." });
      return;
    }
    send(response, request, 400, {
      error: "Please correct the highlighted fields.",
      fields: result.errors,
    });
    return;
  }

  const lead = extractLead(type, result.value);

  try {
    const saved = await store.insert({
      type,
      ...lead,
      payload: result.value,
      sourceIp: ip,
      userAgent: String(request.headers["user-agent"] ?? "").slice(0, 500),
    });

    // Never block the response on outbound delivery.
    notifyNewLead(saved);

    send(response, request, 201, {
      ok: true,
      id: saved.id,
      message: "Submission received.",
    });
  } catch (error) {
    console.error(`[api] failed to store ${type} submission:`, error);
    send(response, request, 500, { error: "Unable to save your submission." });
  }
}

async function handleAdminList(request, response, url) {
  const limit = Math.min(Math.max(Number(url.searchParams.get("limit")) || 50, 1), 200);
  const offset = Math.max(Number(url.searchParams.get("offset")) || 0, 0);
  const type = url.searchParams.get("type") ?? "";
  const status = url.searchParams.get("status") ?? "";
  const q = (url.searchParams.get("q") ?? "").trim();

  if (type && !SUBMISSION_TYPES.includes(type)) {
    send(response, request, 400, { error: `type must be one of ${SUBMISSION_TYPES.join(", ")}` });
    return;
  }
  if (status && !STATUSES.includes(status)) {
    send(response, request, 400, { error: `status must be one of ${STATUSES.join(", ")}` });
    return;
  }

  const { total, items } = await store.list({ type, status, q, limit, offset });
  send(response, request, 200, { total, limit, offset, items });
}

async function handleAdminUpdate(request, response, id) {
  const body = await readJsonBody(request, response);
  if (body === undefined) return;

  const { status, notes } = body;
  if (status !== undefined && !STATUSES.includes(status)) {
    send(response, request, 400, { error: `status must be one of ${STATUSES.join(", ")}` });
    return;
  }
  if (notes !== undefined && typeof notes !== "string") {
    send(response, request, 400, { error: "notes must be text." });
    return;
  }
  if (status === undefined && notes === undefined) {
    send(response, request, 400, { error: "Provide status and/or notes." });
    return;
  }

  const updated = await store.update(id, { status, notes });
  if (!updated) {
    send(response, request, 404, { error: "Submission not found." });
    return;
  }
  send(response, request, 200, { ok: true, submission: updated });
}

/* ----------------------------- static frontend ---------------------------- */

function serveApp(request, response) {
  if (request.method !== "GET" && request.method !== "HEAD") return false;

  const distPath = resolve("dist");
  if (!existsSync(distPath)) return false;

  const requested = request.url === "/" ? "index.html" : decodeURIComponent(request.url.split("?")[0]).slice(1);
  const candidate = resolve(join(distPath, requested));
  const isInsideDist = candidate === distPath || candidate.startsWith(distPath + (process.platform === "win32" ? "\\" : "/"));

  const filePath = isInsideDist && existsSync(candidate) && extname(candidate) ? candidate : join(distPath, "index.html");
  if (!existsSync(filePath)) return false;

  const ext = extname(filePath);
  const isHashedAsset = filePath.includes(`${process.platform === "win32" ? "\\" : "/"}assets${process.platform === "win32" ? "\\" : "/"}`);

  response.writeHead(200, {
    "Content-Type": `${CONTENT_TYPES[ext] || "text/html"}; charset=utf-8`,
    "Cache-Control": isHashedAsset ? "public, max-age=31536000, immutable" : "no-cache",
    "X-Content-Type-Options": "nosniff",
  });
  response.end(request.method === "HEAD" ? undefined : readFileSync(filePath));
  return true;
}

/* --------------------------------- server --------------------------------- */

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url ?? "/", `http://${request.headers.host ?? "localhost"}`);
    const path = url.pathname;

    if (request.method === "OPTIONS") {
      response.writeHead(204, corsHeaders(request));
      response.end();
      return;
    }

    if (path === "/api/health") {
      let dbOk = false;
      try {
        dbOk = await store.health();
      } catch (error) {
        console.error("[api] health check failed:", error.message);
      }
      send(response, request, dbOk ? 200 : 503, {
        ok: dbOk,
        service: "wiktech-api",
        store: store.kind,
        // A file store in production means submissions vanish on redeploy.
        persistent: store.kind === "postgres",
      });
      return;
    }

    const submitMatch = path.match(/^\/api\/(contact|audit|bookings)$/);
    if (submitMatch) {
      if (request.method !== "POST") {
        send(response, request, 405, { error: "Method not allowed." }, { Allow: "POST" });
        return;
      }
      await handleSubmission(request, response, ROUTE_TO_TYPE[submitMatch[1]]);
      return;
    }

    if (path.startsWith("/api/admin/")) {
      if (!requireAdmin(request, response)) return;

      if (path === "/api/admin/submissions" && request.method === "GET") {
        await handleAdminList(request, response, url);
        return;
      }
      if (path === "/api/admin/stats" && request.method === "GET") {
        send(response, request, 200, await store.stats());
        return;
      }

      const idMatch = path.match(/^\/api\/admin\/submissions\/([\w-]+)$/);
      if (idMatch) {
        if (request.method === "GET") {
          const found = await store.get(idMatch[1]);
          if (!found) {
            send(response, request, 404, { error: "Submission not found." });
            return;
          }
          send(response, request, 200, { submission: found });
          return;
        }
        if (request.method === "PATCH") {
          await handleAdminUpdate(request, response, idMatch[1]);
          return;
        }
        send(response, request, 405, { error: "Method not allowed." }, { Allow: "GET, PATCH" });
        return;
      }

      send(response, request, 404, { error: "Route not found." });
      return;
    }

    if (path.startsWith("/api/")) {
      send(response, request, 404, { error: "Route not found." });
      return;
    }

    if (serveApp(request, response)) return;
    send(response, request, 404, { error: "Route not found." });
  } catch (error) {
    console.error("[api] unhandled error:", error);
    if (!response.headersSent) {
      send(response, request, 500, { error: "Internal server error." });
    } else {
      response.end();
    }
  }
});

async function start() {
  store = await getStore();

  if (store.kind === "file" && process.env.NODE_ENV === "production") {
    console.warn(
      "[api] WARNING: no DATABASE_URL set. Falling back to file storage, which is " +
        "wiped on every deploy. Attach a Postgres database before taking leads."
    );
  }

  server.listen(config.port, () => {
    console.log(`WikTech API listening on http://localhost:${config.port} (store: ${store.kind})`);
    if (!config.adminToken) console.log("[api] ADMIN_TOKEN not set — admin routes disabled.");
  });
}

start().catch((error) => {
  console.error("[api] failed to start:", error);
  process.exit(1);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => {
    server.close(() => {
      store?.close?.().finally(() => process.exit(0));
    });
  });
}
