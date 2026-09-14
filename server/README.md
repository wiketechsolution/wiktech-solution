# WikTech Solution — Backend API

Dependency-light Node HTTP server. It stores form submissions, notifies you about
new leads, and serves the built React app from `dist/`.

```
server.mjs            HTTP server, routing, static file serving
server/config.mjs     env-driven configuration
server/db.mjs         Postgres store (+ JSONL fallback for local dev)
server/validate.mjs   per-type field validation
server/ratelimit.mjs  per-IP submission throttle
server/notify.mjs     webhook / SMTP lead notifications
```

## Storage

| `DATABASE_URL` | Store    | Durable?                                  |
| -------------- | -------- | ----------------------------------------- |
| set            | Postgres | Yes                                       |
| unset          | JSONL    | **No** — container disks reset on deploy  |

> Set `DATABASE_URL` before taking real leads. Without it the server logs a
> warning at startup and `GET /api/health` reports `persistent: false`.

The `submissions` table is created automatically on boot. Common lead fields are
promoted to their own indexed columns; the full form body is kept in `payload`
(JSONB), so adding a form field needs no migration.

```
id  type  name  email  phone  company  status  payload  notes
source_ip  user_agent  created_at  updated_at
```

`status` is one of `new`, `contacted`, `qualified`, `closed`, `spam`.

## Public endpoints

| Method | Path            | Purpose                     |
| ------ | --------------- | --------------------------- |
| GET    | `/api/health`   | Liveness + store type       |
| POST   | `/api/contact`  | Contact form                |
| POST   | `/api/audit`    | Marketing audit request     |
| POST   | `/api/bookings` | Strategy call booking       |

Success is `201 {ok, id, message}`. Validation failure is `400` with per-field
detail:

```json
{ "error": "Please correct the highlighted fields.",
  "fields": { "email": "must be a valid email address" } }
```

Submissions are rate limited per IP (default 10 per 10 minutes) and return `429`
with a `Retry-After` header when exceeded. A `_hp` honeypot field, if filled,
gets a fake success response and is not stored.

## Admin endpoints

All require `Authorization: Bearer $ADMIN_TOKEN`, and return `503` if
`ADMIN_TOKEN` is unset.

| Method | Path                           | Purpose                            |
| ------ | ------------------------------ | ---------------------------------- |
| GET    | `/api/admin/submissions`       | List — `type` `status` `q` `limit` `offset` |
| GET    | `/api/admin/submissions/:id`   | Single submission                  |
| PATCH  | `/api/admin/submissions/:id`   | Update `status` and/or `notes`     |
| GET    | `/api/admin/stats`             | Counts by type/status + last 7 days |

```bash
curl -H "Authorization: Bearer $ADMIN_TOKEN" \
  "https://your-domain/api/admin/submissions?type=contact&status=new&limit=20"

curl -X PATCH -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status":"contacted","notes":"Called Monday"}' \
  "https://your-domain/api/admin/submissions/42"
```

## Notifications

Configured by env, both optional, and never block the response — a delivery
failure is logged but the lead is already saved.

- `LEAD_WEBHOOK_URL` — POSTs the lead as JSON (Slack, Zapier, Make, n8n)
- `SMTP_URL` + `LEAD_NOTIFY_TO` — emails you, with the lead's address as `Reply-To`

## Running locally

```bash
npm run build     # server serves dist/, so build first
npm run api
```

See `.env.example` for every supported variable.
