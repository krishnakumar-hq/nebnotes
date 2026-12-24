import type { D1DatabaseLike } from './types';
import { readEnvVar } from '../edgeEnv';
import { getCloudflareEnv } from '../cloudflareContext';

// Cloudflare D1 Free Tier daily limits
export const D1_FREE_DAILY_WRITES_LIMIT = 100_000;
export const D1_SOFT_WRITES_THRESHOLD = 85_000;
export const D1_FREE_DAILY_READS_LIMIT = 5_000_000;
export const D1_SOFT_READS_THRESHOLD = 4_250_000;

export function getAnalyticsDb(): D1DatabaseLike | null {
  try {
    const binding = getCloudflareEnv()?.ANALYTICS_DB as D1DatabaseLike | undefined;
    if (binding && typeof binding.prepare === 'function') {
      return binding;
    }
  } catch {
    // Ignore when Cloudflare request context is unavailable
  }

  const g = globalThis as unknown as Record<string, unknown>;
  const mock = g.__MOCK_ANALYTICS_DB__ as D1DatabaseLike | undefined;
  if (mock && typeof mock.prepare === 'function') {
    return mock;
  }

  return null;
}

export function getUtcDateString(date: Date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

export interface QuotaStatus {
  usageDate: string;
  estimatedReads: number;
  estimatedWrites: number;
  workerRequests: number;
  failedEvents: number;
  degradedMode: boolean;
  writesLimit: number;
  readsLimit: number;
}

export async function checkAndIncrementUsage(
  db: D1DatabaseLike,
  delta: { reads?: number; writes?: number; requests?: number; failed?: number }
): Promise<QuotaStatus> {
  const usageDate = getUtcDateString();
  const nowIso = new Date().toISOString();
  const reads = Math.max(0, Math.floor(delta.reads ?? 0));
  const writes = Math.max(0, Math.floor(delta.writes ?? 0));
  const requests = Math.max(0, Math.floor(delta.requests ?? 1));
  const failed = Math.max(0, Math.floor(delta.failed ?? 0));

  try {
    const existing = await db
      .prepare(
        `SELECT estimated_reads, estimated_writes, worker_requests, failed_events, degraded_mode
         FROM d1_usage_counters WHERE usage_date = ?1`
      )
      .bind(usageDate)
      .first<{
        estimated_reads: number;
        estimated_writes: number;
        worker_requests: number;
        failed_events: number;
        degraded_mode: number;
      }>();

    const nextReads = (existing?.estimated_reads ?? 0) + reads;
    const nextWrites = (existing?.estimated_writes ?? 0) + writes;
    const nextRequests = (existing?.worker_requests ?? 0) + requests;
    const nextFailed = (existing?.failed_events ?? 0) + failed;
    const degraded =
      nextWrites >= D1_SOFT_WRITES_THRESHOLD || nextReads >= D1_SOFT_READS_THRESHOLD ? 1 : 0;

    await db
      .prepare(
        `INSERT INTO d1_usage_counters (
           usage_date, estimated_reads, estimated_writes, worker_requests, failed_events, degraded_mode, updated_at
         ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
         ON CONFLICT(usage_date) DO UPDATE SET
           estimated_reads = estimated_reads + excluded.estimated_reads,
           estimated_writes = estimated_writes + excluded.estimated_writes,
           worker_requests = worker_requests + excluded.worker_requests,
           failed_events = failed_events + excluded.failed_events,
           degraded_mode = CASE WHEN (estimated_writes + excluded.estimated_writes) >= ?8 OR (estimated_reads + excluded.estimated_reads) >= ?9 THEN 1 ELSE 0 END,
           updated_at = excluded.updated_at`
      )
      .bind(
        usageDate,
        reads,
        writes,
        requests,
        failed,
        degraded,
        nowIso,
        D1_SOFT_WRITES_THRESHOLD,
        D1_SOFT_READS_THRESHOLD
      )
      .run();

    return {
      usageDate,
      estimatedReads: nextReads,
      estimatedWrites: nextWrites,
      workerRequests: nextRequests,
      failedEvents: nextFailed,
      degradedMode: degraded === 1,
      writesLimit: D1_FREE_DAILY_WRITES_LIMIT,
      readsLimit: D1_FREE_DAILY_READS_LIMIT,
    };
  } catch {
    return {
      usageDate,
      estimatedReads: 0,
      estimatedWrites: 0,
      workerRequests: 0,
      failedEvents: 0,
      degradedMode: false,
      writesLimit: D1_FREE_DAILY_WRITES_LIMIT,
      readsLimit: D1_FREE_DAILY_READS_LIMIT,
    };
  }
}

const PAGES_ANALYTICS_PEPPER_HEADER = 'x-nebnotes-internal-analytics-pepper';
const TRUSTED_PAGES_HOSTNAME = 'nebnotes.pages.dev';

/**
 * Read the analytics pepper from the Worker secret first. When Pages is the
 * entry point, the Pages gateway forwards its own encrypted secret only over
 * the internal service binding. Accept that forwarded value only on the exact
 * production Pages hostname; direct workers.dev requests cannot supply it.
 */
export function getAnalyticsPepper(headers?: Headers, requestUrl?: string): string {
  let requestHostname = '';
  if (requestUrl) {
    try {
      requestHostname = new URL(requestUrl).hostname.toLowerCase();
    } catch {
      requestHostname = '';
    }
  }

  // The Pages production secret is the canonical value for requests arriving
  // through the public site. Prefer it over a Worker-level fallback so an
  // independently configured Worker secret cannot silently split student IDs.
  if (requestHostname === TRUSTED_PAGES_HOSTNAME) {
    const forwarded = headers?.get(PAGES_ANALYTICS_PEPPER_HEADER);
    if (forwarded && forwarded.trim().length >= 16) {
      return forwarded.trim();
    }
  }

  // Direct workers.dev requests can use a Worker secret, but cannot use a
  // caller-supplied forwarded header because the hostname check above failed.
  const configured = readEnvVar('ANALYTICS_PSEUDONYM_PEPPER');
  if (configured && configured.trim().length >= 16) {
    return configured.trim();
  }

  const g = globalThis as unknown as Record<string, unknown>;
  const isMockTest = Boolean(g.__MOCK_ANALYTICS_DB__);
  if (process.env.NODE_ENV !== 'production' && isMockTest) {
    return 'local-synthetic-test-pepper-only';
  }

  throw new Error('ANALYTICS_PSEUDONYM_PEPPER secret is not configured.');
}
