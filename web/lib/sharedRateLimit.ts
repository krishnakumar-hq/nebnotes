import { getAnalyticsDb } from './analytics/d1Client';

export interface SharedRateLimitDecision {
  allowed: boolean;
  limit: number;
  resetAt: number;
  retryAfterSeconds: number;
}

interface SharedRateLimitOptions {
  scope: string;
  identity: string;
  limit: number;
  windowMs: number;
  now?: number;
}

let cleanupRequests = 0;
const CLEANUP_INTERVAL = 500;

async function hashRateLimitKey(scope: string, identity: string): Promise<string> {
  const input = new TextEncoder().encode(`${scope}\u0000${identity}`);
  const digest = await crypto.subtle.digest('SHA-256', input);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export async function checkSharedRateLimit({
  scope,
  identity,
  limit,
  windowMs,
  now = Date.now(),
}: SharedRateLimitOptions): Promise<SharedRateLimitDecision> {
  if (!scope || !identity || !Number.isInteger(limit) || limit < 1 || !Number.isInteger(windowMs) || windowMs < 1) {
    throw new Error('Invalid shared rate-limit configuration.');
  }

  const db = getAnalyticsDb();
  if (!db) {
    throw new Error('ANALYTICS_DB binding is unavailable for shared rate limiting.');
  }

  const bucketKey = await hashRateLimitKey(scope, identity);
  const windowStart = Math.floor(now / windowMs) * windowMs;
  const resetAt = windowStart + windowMs;
  const row = await db
    .prepare(
      `INSERT INTO api_rate_limit_windows (bucket_key, window_start_ms, request_count, expires_at_ms)
       VALUES (?1, ?2, 1, ?3)
       ON CONFLICT(bucket_key) DO UPDATE SET
         request_count = CASE
           WHEN api_rate_limit_windows.window_start_ms = excluded.window_start_ms
             THEN api_rate_limit_windows.request_count + 1
           ELSE 1
         END,
         window_start_ms = excluded.window_start_ms,
         expires_at_ms = excluded.expires_at_ms
       RETURNING request_count`
    )
    .bind(bucketKey, windowStart, resetAt)
    .first<{ request_count: number }>();

  if (!row || !Number.isInteger(row.request_count)) {
    throw new Error('ANALYTICS_DB did not return a shared rate-limit counter.');
  }

  cleanupRequests += 1;
  if (cleanupRequests >= CLEANUP_INTERVAL) {
    cleanupRequests = 0;
    await db
      .prepare('DELETE FROM api_rate_limit_windows WHERE expires_at_ms <= ?1')
      .bind(now)
      .run();
  }

  return {
    allowed: row.request_count <= limit,
    limit,
    resetAt,
    retryAfterSeconds: Math.max(1, Math.ceil((resetAt - now) / 1000)),
  };
}

export interface SharedRateLimitStatus extends SharedRateLimitDecision {
  requestCount: number;
}

/**
 * Read a rate-limit bucket without incrementing it. This is used to enforce a
 * temporary block after reported failed authentication attempts without
 * counting successful reauthentication challenges as failures.
 */
export async function getSharedRateLimitStatus({
  scope,
  identity,
  limit,
  windowMs,
  now = Date.now(),
}: SharedRateLimitOptions): Promise<SharedRateLimitStatus> {
  if (!scope || !identity || !Number.isInteger(limit) || limit < 1 || !Number.isInteger(windowMs) || windowMs < 1) {
    throw new Error('Invalid shared rate-limit configuration.');
  }
  const db = getAnalyticsDb();
  if (!db) throw new Error('ANALYTICS_DB binding is unavailable for shared rate limiting.');

  const bucketKey = await hashRateLimitKey(scope, identity);
  const windowStart = Math.floor(now / windowMs) * windowMs;
  const resetAt = windowStart + windowMs;
  const row = await db.prepare(
    'SELECT window_start_ms, request_count FROM api_rate_limit_windows WHERE bucket_key=?1 LIMIT 1'
  ).bind(bucketKey).first<{ window_start_ms: number; request_count: number }>();
  const requestCount = row && Number(row.window_start_ms) === windowStart
    ? Math.max(0, Number(row.request_count) || 0)
    : 0;

  return {
    allowed: requestCount < limit,
    limit,
    resetAt,
    retryAfterSeconds: Math.max(1, Math.ceil((resetAt - now) / 1000)),
    requestCount,
  };
}

/** Clear one hashed D1 bucket after a successful authentication event. */
export async function clearSharedRateLimitBucket(scope: string, identity: string): Promise<void> {
  if (!scope || !identity) throw new Error('Invalid shared rate-limit bucket.');
  const db = getAnalyticsDb();
  if (!db) throw new Error('ANALYTICS_DB binding is unavailable for shared rate limiting.');
  const bucketKey = await hashRateLimitKey(scope, identity);
  await db.prepare('DELETE FROM api_rate_limit_windows WHERE bucket_key=?1').bind(bucketKey).run();
}
