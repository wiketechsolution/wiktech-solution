// Storage layer. Uses Postgres when DATABASE_URL is set (production), and
// falls back to a JSONL file for local development.
//
// The file store is DEVELOPMENT ONLY: container filesystems are ephemeral, so
// anything written there is lost on the next deploy.

import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { config, hasDatabase } from "./config.mjs";

export const STATUSES = ["new", "contacted", "qualified", "closed", "spam"];

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS submissions (
    id          BIGSERIAL PRIMARY KEY,
    type        TEXT        NOT NULL,
    name        TEXT        NOT NULL DEFAULT '',
    email       TEXT        NOT NULL DEFAULT '',
    phone       TEXT        NOT NULL DEFAULT '',
    company     TEXT        NOT NULL DEFAULT '',
    status      TEXT        NOT NULL DEFAULT 'new',
    payload     JSONB       NOT NULL,
    notes       TEXT        NOT NULL DEFAULT '',
    source_ip   TEXT        NOT NULL DEFAULT '',
    user_agent  TEXT        NOT NULL DEFAULT '',
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
  );
  CREATE INDEX IF NOT EXISTS submissions_type_created_idx ON submissions (type, created_at DESC);
  CREATE INDEX IF NOT EXISTS submissions_status_idx       ON submissions (status);
  CREATE INDEX IF NOT EXISTS submissions_email_idx        ON submissions (lower(email));
  CREATE INDEX IF NOT EXISTS submissions_created_idx      ON submissions (created_at DESC);
`;

function sslOption() {
  const mode = config.databaseSsl;
  if (mode === "false" || mode === "off" || mode === "disable") return false;
  if (mode === "true" || mode === "on" || mode === "require") {
    return { rejectUnauthorized: false };
  }
  // auto: managed Postgres providers present a self-signed chain.
  return /(railway|rlwy\.net|amazonaws|render\.com|neon\.tech|supabase)/.test(config.databaseUrl)
    ? { rejectUnauthorized: false }
    : false;
}

/* ------------------------------- Postgres -------------------------------- */

export function createPostgresStore(pool) {
  const rowToRecord = (row) => ({
    id: String(row.id),
    type: row.type,
    name: row.name,
    email: row.email,
    phone: row.phone,
    company: row.company,
    status: row.status,
    notes: row.notes,
    payload: row.payload,
    createdAt: row.created_at instanceof Date ? row.created_at.toISOString() : row.created_at,
    updatedAt: row.updated_at instanceof Date ? row.updated_at.toISOString() : row.updated_at,
  });

  return {
    kind: "postgres",

    async init() {
      await pool.query(SCHEMA);
    },

    async health() {
      const { rows } = await pool.query("SELECT 1 AS ok");
      return rows[0]?.ok === 1;
    },

    async insert(record) {
      const { rows } = await pool.query(
        `INSERT INTO submissions (type, name, email, phone, company, payload, source_ip, user_agent)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
         RETURNING *`,
        [
          record.type,
          record.name ?? "",
          record.email ?? "",
          record.phone ?? "",
          record.company ?? "",
          record.payload,
          record.sourceIp ?? "",
          record.userAgent ?? "",
        ]
      );
      return rowToRecord(rows[0]);
    },

    async list({ type, status, q, limit, offset }) {
      const where = [];
      const params = [];

      if (type) {
        params.push(type);
        where.push(`type = $${params.length}`);
      }
      if (status) {
        params.push(status);
        where.push(`status = $${params.length}`);
      }
      if (q) {
        params.push(`%${q.toLowerCase()}%`);
        const p = `$${params.length}`;
        where.push(`(lower(name) LIKE ${p} OR lower(email) LIKE ${p} OR lower(company) LIKE ${p})`);
      }

      const clause = where.length ? `WHERE ${where.join(" AND ")}` : "";

      // Each query gets its own params array — the count query has no
      // LIMIT/OFFSET placeholders, so it must not receive those values.
      const totalResult = await pool.query(
        `SELECT count(*)::int AS total FROM submissions ${clause}`,
        [...params]
      );

      const pagedParams = [...params, limit, offset];
      const { rows } = await pool.query(
        `SELECT * FROM submissions ${clause}
         ORDER BY created_at DESC
         LIMIT $${pagedParams.length - 1} OFFSET $${pagedParams.length}`,
        pagedParams
      );

      return { total: totalResult.rows[0].total, items: rows.map(rowToRecord) };
    },

    async get(id) {
      const { rows } = await pool.query("SELECT * FROM submissions WHERE id = $1", [id]);
      return rows[0] ? rowToRecord(rows[0]) : null;
    },

    async update(id, { status, notes }) {
      const { rows } = await pool.query(
        `UPDATE submissions
            SET status = COALESCE($2, status),
                notes  = COALESCE($3, notes),
                updated_at = now()
          WHERE id = $1
        RETURNING *`,
        [id, status ?? null, notes ?? null]
      );
      return rows[0] ? rowToRecord(rows[0]) : null;
    },

    async stats() {
      const { rows } = await pool.query(
        "SELECT type, status, count(*)::int AS count FROM submissions GROUP BY type, status"
      );
      const { rows: recent } = await pool.query(
        "SELECT count(*)::int AS count FROM submissions WHERE created_at > now() - interval '7 days'"
      );
      return { breakdown: rows, last7Days: recent[0].count };
    },

    async close() {
      await pool.end();
    },
  };
}

/* ------------------------------- File store ------------------------------- */

function createFileStore() {
  const path = resolve(config.submissionsPath);
  mkdirSync(dirname(path), { recursive: true });

  const readAll = () => {
    if (!existsSync(path)) return [];
    return readFileSync(path, "utf8")
      .split("\n")
      .filter(Boolean)
      .map((line, i) => {
        try {
          const parsed = JSON.parse(line);
          // Tolerate rows written by the original append-only format.
          return {
            id: parsed.id ?? String(i + 1),
            type: parsed.type,
            name: parsed.name ?? parsed.payload?.name ?? "",
            email: parsed.email ?? parsed.payload?.email ?? "",
            phone: parsed.phone ?? parsed.payload?.phone ?? "",
            company: parsed.company ?? parsed.payload?.company ?? "",
            status: parsed.status ?? "new",
            notes: parsed.notes ?? "",
            payload: parsed.payload ?? {},
            createdAt: parsed.createdAt ?? parsed.created_at ?? null,
            updatedAt: parsed.updatedAt ?? parsed.created_at ?? null,
          };
        } catch {
          return null;
        }
      })
      .filter(Boolean);
  };

  const writeAll = (records) => {
    writeFileSync(path, records.map((r) => JSON.stringify(r)).join("\n") + "\n");
  };

  return {
    kind: "file",

    async init() {
      if (!existsSync(path)) writeFileSync(path, "");
    },

    async health() {
      return existsSync(dirname(path));
    },

    async insert(record) {
      const now = new Date().toISOString();
      const saved = {
        id: String(Date.now()),
        type: record.type,
        name: record.name ?? "",
        email: record.email ?? "",
        phone: record.phone ?? "",
        company: record.company ?? "",
        status: "new",
        notes: "",
        payload: record.payload,
        createdAt: now,
        updatedAt: now,
      };
      appendFileSync(path, `${JSON.stringify(saved)}\n`);
      return saved;
    },

    async list({ type, status, q, limit, offset }) {
      let records = readAll();
      if (type) records = records.filter((r) => r.type === type);
      if (status) records = records.filter((r) => r.status === status);
      if (q) {
        const needle = q.toLowerCase();
        records = records.filter((r) =>
          [r.name, r.email, r.company].some((f) => (f ?? "").toLowerCase().includes(needle))
        );
      }
      records.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
      return { total: records.length, items: records.slice(offset, offset + limit) };
    },

    async get(id) {
      return readAll().find((r) => r.id === String(id)) ?? null;
    },

    async update(id, { status, notes }) {
      const records = readAll();
      const target = records.find((r) => r.id === String(id));
      if (!target) return null;
      if (status) target.status = status;
      if (notes !== undefined && notes !== null) target.notes = notes;
      target.updatedAt = new Date().toISOString();
      writeAll(records);
      return target;
    },

    async stats() {
      const records = readAll();
      const map = new Map();
      for (const r of records) {
        const key = `${r.type}|${r.status}`;
        map.set(key, (map.get(key) ?? 0) + 1);
      }
      const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
      return {
        breakdown: [...map].map(([key, count]) => {
          const [type, status] = key.split("|");
          return { type, status, count };
        }),
        last7Days: records.filter((r) => Date.parse(r.createdAt ?? "") > weekAgo).length,
      };
    },

    async close() {},
  };
}

/* --------------------------------- Factory -------------------------------- */

let store = null;

export async function getStore() {
  if (store) return store;

  if (hasDatabase()) {
    const { default: pg } = await import("pg");
    const pool = new pg.Pool({
      connectionString: config.databaseUrl,
      ssl: sslOption(),
      max: 5,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
    });
    pool.on("error", (err) => console.error("[db] idle client error:", err.message));
    store = createPostgresStore(pool);
  } else {
    store = createFileStore();
  }

  await store.init();
  return store;
}
