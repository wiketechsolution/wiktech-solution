import { createServer } from "node:http";
import { appendFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { extname, join } from "node:path";

const port = Number(process.env.PORT || process.env.API_PORT || 8787);
const submissionsPath = resolve(process.env.SUBMISSIONS_PATH || "data/submissions.jsonl");
mkdirSync(dirname(submissionsPath), { recursive: true });
const maxBodySize = 1024 * 1024;

function saveSubmission(type, payload) {
  const record = { type, payload, created_at: new Date().toISOString() };
  appendFileSync(submissionsPath, `${JSON.stringify(record)}\n`);
}

function send(response, status, body) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Cache-Control": "no-store",
  });
  response.end(JSON.stringify(body));
}

function isValidPayload(type, payload) {
  const required = {
    contact: ["name", "email", "phone", "company", "servicesNeeded", "message"],
    audit: ["fullName", "businessName", "email", "whatsapp", "businessType", "monthlyBudget", "biggestChallenge"],
    booking: ["service", "date", "time", "name", "email", "phone"],
  }[type];
  return required?.every((field) => typeof payload[field] === "string" && payload[field].trim()) ?? false;
}

function serveApp(request, response) {
  if (request.method !== "GET" && request.method !== "HEAD") return false;

  const distPath = resolve("dist");
  const requestedPath = request.url === "/" ? "index.html" : request.url?.slice(1).split("?")[0];
  const assetPath = requestedPath ? resolve(join(distPath, requestedPath)) : "";
  const filePath = assetPath.startsWith(`${distPath}${process.platform === "win32" ? "\\" : "/"}`) && existsSync(assetPath)
    ? assetPath
    : join(distPath, "index.html");

  if (!existsSync(filePath)) return false;

  const contentTypes = {
    ".css": "text/css",
    ".js": "text/javascript",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".ico": "image/x-icon",
    ".txt": "text/plain",
    ".xml": "application/xml",
  };
  response.writeHead(200, { "Content-Type": `${contentTypes[extname(filePath)] || "text/html"}; charset=utf-8` });
  response.end(request.method === "HEAD" ? undefined : readFileSync(filePath));
  return true;
}

const server = createServer(async (request, response) => {
  if (request.method === "OPTIONS") {
    response.writeHead(204, { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST, GET, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" });
    response.end();
    return;
  }

  if (request.method === "GET" && request.url === "/api/health") {
    send(response, 200, { ok: true, service: "wiktech-api" });
    return;
  }

  const match = request.method === "POST" && request.url?.match(/^\/api\/(contact|audit|bookings)$/);
  if (!match) {
    if (serveApp(request, response)) return;
    send(response, 404, { error: "Route not found" });
    return;
  }

  try {
    let raw = "";
    for await (const chunk of request) {
      raw += chunk;
      if (Buffer.byteLength(raw) > maxBodySize) {
        send(response, 413, { error: "Request body is too large." });
        request.destroy();
        return;
      }
    }
    const payload = JSON.parse(raw || "{}");
    if (!payload || Array.isArray(payload) || typeof payload !== "object") {
      send(response, 400, { error: "Request body must be a JSON object." });
      return;
    }
    const type = match[1] === "bookings" ? "booking" : match[1];
    if (!isValidPayload(type, payload)) {
      send(response, 400, { error: "Please complete all required fields." });
      return;
    }
    saveSubmission(type, payload);
    send(response, 201, { ok: true, message: "Submission received." });
  } catch (error) {
    console.error(error);
    send(response, 500, { error: "Unable to save submission." });
  }
});

server.listen(port, () => console.log(`WikTech API listening on http://localhost:${port}`));

process.once("SIGINT", () => server.close());
process.once("SIGTERM", () => server.close());
