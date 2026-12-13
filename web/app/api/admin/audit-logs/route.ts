import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { requirePermission } from '../../../../lib/rbacServer';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';

export const runtime = 'edge';

const auditLimiter = new BoundedRateLimiter(60_000, 40);

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!auditLimiter.check(ip)) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: NO_STORE_HEADERS });
  }

  const auth = await requirePermission(req.headers, 'security.audit.read', {
    primaryOwnerOnly: true,
    auditAction: 'audit_logs_read',
    auditTarget: '/api/admin/audit-logs',
  });
  if (!auth.authorized) {
    return NextResponse.json(
      { error: auth.error || 'Forbidden', code: auth.code },
      { status: auth.status, headers: NO_STORE_HEADERS }
    );
  }

  const db = getAnalyticsDb();
  if (!db) {
    return NextResponse.json(
      { configured: false, migrationRequired: true, logs: [] },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  const { searchParams } = new URL(req.url);
  const resultFilter = searchParams.get('result');
  const limitRaw = Number(searchParams.get('limit') || '100');
  const limit = Number.isFinite(limitRaw) ? Math.max(1, Math.min(200, Math.floor(limitRaw))) : 100;

  try {
    const query =
      resultFilter && ['success', 'denied', 'error'].includes(resultFilter)
        ? db
            .prepare(
              `SELECT id, actor_uid, actor_role, action, target_resource, result, context_json, ip_hash, created_at
               FROM security_audit_logs WHERE result = ?1 ORDER BY created_at DESC LIMIT ?2`
            )
            .bind(resultFilter, limit)
        : db
            .prepare(
              `SELECT id, actor_uid, actor_role, action, target_resource, result, context_json, ip_hash, created_at
               FROM security_audit_logs ORDER BY created_at DESC LIMIT ?1`
            )
            .bind(limit);

    const res = await query.all<Record<string, unknown>>();
    return NextResponse.json(
      { configured: true, migrationRequired: false, logs: res.results ?? [] },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { configured: true, migrationRequired: true, logs: [] },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }
}
