// Central runtime configuration. Everything is env-driven so the same build
// runs locally (file store) and on Railway (Postgres) without code changes.

const int = (value, fallback) => {
  const n = Number.parseInt(value ?? "", 10);
  return Number.isFinite(n) && n > 0 ? n : fallback;
};

const list = (value) =>
  (value ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

export const config = {
  port: int(process.env.PORT ?? process.env.API_PORT, 8787),

  // Postgres. Railway injects DATABASE_URL when a Postgres service is attached.
  databaseUrl: process.env.DATABASE_URL ?? "",
  // Railway's managed Postgres terminates TLS with a self-signed chain.
  databaseSsl: (process.env.DATABASE_SSL ?? "auto").toLowerCase(),

  // Fallback store, used only when no DATABASE_URL is present.
  submissionsPath: process.env.SUBMISSIONS_PATH ?? "data/submissions.jsonl",

  // Empty list => same-origin only (no CORS headers emitted).
  allowedOrigins: list(process.env.ALLOWED_ORIGINS),

  // Protects every /api/admin/* route. Unset => admin routes are disabled.
  adminToken: process.env.ADMIN_TOKEN ?? "",

  rateLimit: {
    windowMs: int(process.env.RATE_LIMIT_WINDOW_MS, 10 * 60 * 1000),
    max: int(process.env.RATE_LIMIT_MAX, 10),
  },

  maxBodyBytes: int(process.env.MAX_BODY_BYTES, 64 * 1024),

  notify: {
    webhookUrl: process.env.LEAD_WEBHOOK_URL ?? "",
    smtpUrl: process.env.SMTP_URL ?? "",
    to: process.env.LEAD_NOTIFY_TO ?? "",
    from: process.env.LEAD_NOTIFY_FROM ?? "",
  },
};

export const hasDatabase = () => Boolean(config.databaseUrl);
