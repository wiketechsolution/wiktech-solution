// Fixed-window, in-memory rate limiter keyed by client IP.
//
// Good enough for a single-instance deployment. If this ever runs on more than
// one container, move the counters into Postgres or Redis so they are shared.

import { config } from "./config.mjs";

const hits = new Map();

// Drop expired buckets so the map cannot grow without bound.
function sweep(now) {
  for (const [key, bucket] of hits) {
    if (bucket.resetAt <= now) hits.delete(key);
  }
}

let lastSweep = 0;

export function rateLimit(key) {
  const now = Date.now();
  const { windowMs, max } = config.rateLimit;

  if (now - lastSweep > windowMs) {
    sweep(now);
    lastSweep = now;
  }

  const bucket = hits.get(key);
  if (!bucket || bucket.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: max - 1, retryAfterSec: 0 };
  }

  bucket.count += 1;
  if (bucket.count > max) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSec: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    };
  }

  return { allowed: true, remaining: max - bucket.count, retryAfterSec: 0 };
}

export function clientIp(request) {
  // Railway and most proxies set X-Forwarded-For; take the original client.
  const forwarded = request.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim()) {
    return forwarded.split(",")[0].trim();
  }
  return request.socket?.remoteAddress ?? "unknown";
}
