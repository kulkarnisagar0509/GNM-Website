// Simple in-memory rate limiter for the form API routes.
//
// Best-effort spam guard for a single long-running process (e.g. cPanel /
// Phusion Passenger). NOT suitable for multi-instance serverless — the state
// lives in this process's memory and resets on restart.
//
// Limit: MAX submissions per IP per WINDOW_MS.

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX = 5;

const hits = new Map(); // ip -> { count, resetAt }

/**
 * @param {string} ip
 * @returns {{ ok: true } | { ok: false, retryAfterSec: number }}
 */
export function checkRateLimit(ip) {
  const now = Date.now();
  const entry = hits.get(ip);

  if (!entry || now > entry.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true };
  }

  entry.count += 1;
  if (entry.count > MAX) {
    return { ok: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }
  return { ok: true };
}

// Best-effort client IP extraction. Behind cPanel/Apache the real IP arrives
// in X-Forwarded-For (or X-Real-IP).
export function clientIp(request) {
  const xff = request.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}