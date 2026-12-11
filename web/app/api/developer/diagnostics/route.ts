import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb, getUtcDateString } from '../../../../lib/analytics/d1Client';
import { readEnvVar } from '../../../../lib/edgeEnv';
import { requirePermission } from '../../../../lib/rbacServer';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';

export const runtime = 'edge';

const devDiagLimiter = new BoundedRateLimiter(60_000, 30);

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!devDiagLimiter.check(ip)) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: NO_STORE_HEADERS });
  }

  const auth = await requirePermission(req.headers, 'system.monitor', {
    auditAction: 'developer_diagnostics_read',
    auditTarget: '/api/developer/diagnostics',
  });
  if (!auth.authorized) {
    return NextResponse.json(
      { error: auth.error || 'Forbidden', code: auth.code },
      { status: auth.status, headers: NO_STORE_HEADERS }
    );
  }

  const db = getAnalyticsDb();
  const todayUtc = getUtcDateString();
  const commitSha = readEnvVar('CF_PAGES_COMMIT_SHA') || null;
  const branch = readEnvVar('CF_PAGES_BRANCH') || null;
  const projectId = readEnvVar('NEXT_PUBLIC_FIREBASE_PROJECT_ID') || 'nebnotes-nepal';

  const diagnostics: Record<string, unknown> = {
    runtime: 'cloudflare-edge',
    timestamp: new Date().toISOString(),
    deployment: {
      commitSha: commitSha ? commitSha.slice(0, 12) : null,
      branch,
      firebaseProjectId: projectId,
    },
    database: {
      analyticsDbBound: Boolean(db),
      rbacMigrationReady: false,
      quotaToday: null,
      tableCounts: null,
    },
    securitySummary: {
      last24h: [],
    },
  };

  if (db) {
    try {
      const quota = await db
        .prepare(
          `SELECT usage_date, estimated_reads, estimated_writes, worker_requests, failed_events, degraded_mode
           FROM d1_usage_counters WHERE usage_date = ?1`
        )
        .bind(todayUtc)
        .first<Record<string, unknown>>();

      const tables = [
        'analytics_users',
        'learning_sessions',
        'learning_events',
        'mcq_attempts',
        'quiz_attempts',
        'api_rate_limit_windows',
      ];
      const counts: Record<string, number | null> = {};
      for (const t of tables) {
        try {
          const row = await db.prepare(`SELECT COUNT(*) as c FROM ${t}`).first<{ c: number }>();
          counts[t] = row?.c ?? 0;
        } catch {
          counts[t] = null;
        }
      }

      let rbacMigrationReady = false;
      const securitySummary: Array<{ action: string; result: string; total: number }> = [];
      try {
        const staffCount = await db.prepare(`SELECT COUNT(*) as c FROM staff_roles`).first<{ c: number }>();
        counts.staff_roles = staffCount?.c ?? 0;
        rbacMigrationReady = true;

        const auditSummary = await db
          .prepare(
            `SELECT action, result, COUNT(*) as total
             FROM security_audit_logs
             WHERE created_at >= datetime('now', '-1 day')
             GROUP BY action, result
             ORDER BY total DESC LIMIT 20`
          )
          .all<{ action: string; result: string; total: number }>();
        securitySummary.push(...(auditSummary.results ?? []));
      } catch {
        rbacMigrationReady = false;
      }

      diagnostics.database = {
        analyticsDbBound: true,
        rbacMigrationReady,
        quotaToday: quota ?? null,
        tableCounts: counts,
      };
      diagnostics.securitySummary = {
        last24h: securitySummary,
      };
    } catch {
      // Keep non-sensitive degraded diagnostics
    }
  }

  return NextResponse.json(diagnostics, { status: 200, headers: NO_STORE_HEADERS });
}
