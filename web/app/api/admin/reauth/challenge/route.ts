import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../../lib/analytics/d1Client';
import { createReauthChallenge } from '../../../../../lib/adminReauth';
import { logSecurityAudit, requirePermission } from '../../../../../lib/rbacServer';
import { getClientIp } from '../../../../../lib/securityUtils';
import { checkSharedRateLimit, getSharedRateLimitStatus } from '../../../../../lib/sharedRateLimit';

const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  try {
    const limit = await checkSharedRateLimit({
      scope: 'admin-reauth-challenge-ip',
      identity: ip,
      limit: 30,
      windowMs: 60_000,
    });
    if (!limit.allowed) {
      return NextResponse.json(
        { error: 'Too many verification requests. Please wait and try again.', code: 'RATE_LIMITED' },
        { status: 429, headers: { ...HEADERS, 'Retry-After': String(limit.retryAfterSeconds) } }
      );
    }
  } catch {
    return NextResponse.json({ error: 'Shared security rate limiting is unavailable.', code: 'RATE_LIMIT_UNAVAILABLE' }, { status: 503, headers: HEADERS });
  }

  const auth = await requirePermission(req.headers, 'dashboard.view', {
    primaryOwnerOnly: true,
    auditAction: 'admin_reauth_challenge',
    auditTarget: '/api/admin/reauth/challenge',
  });
  if (!auth.authorized || !auth.uid || !auth.role) {
    return NextResponse.json({ error: auth.error || 'Forbidden', code: auth.code }, { status: auth.status, headers: HEADERS });
  }

  try {
    const [accountFailures, ipFailures] = await Promise.all([
      getSharedRateLimitStatus({ scope: 'admin-reauth-failure-uid', identity: auth.uid, limit: 5, windowMs: 15 * 60_000 }),
      getSharedRateLimitStatus({ scope: 'admin-reauth-failure-ip', identity: ip, limit: 20, windowMs: 15 * 60_000 }),
    ]);
    if (!accountFailures.allowed || !ipFailures.allowed) {
      const retryAfter = Math.max(accountFailures.retryAfterSeconds, ipFailures.retryAfterSeconds);
      return NextResponse.json(
        { error: 'Too many failed password confirmations. Wait before trying again.', code: 'RATE_LIMITED' },
        { status: 429, headers: { ...HEADERS, 'Retry-After': String(retryAfter) } }
      );
    }
  } catch {
    return NextResponse.json({ error: 'Shared security rate limiting is unavailable.', code: 'RATE_LIMIT_UNAVAILABLE' }, { status: 503, headers: HEADERS });
  }

  const body = await req.json().catch(() => null) as Record<string, unknown> | null;
  const action = typeof body?.action === 'string' ? body.action.trim() : '';
  const resourceType = typeof body?.resourceType === 'string' ? body.resourceType.trim() : '';
  const resourceId = typeof body?.resourceId === 'string' ? body.resourceId.trim() : '*';
  const payloadHash = typeof body?.payloadHash === 'string' ? body.payloadHash.trim() : '*';

  if (!action || action.length > 80 || !resourceType || resourceType.length > 60) {
    return NextResponse.json({ error: 'A valid operation action and resourceType are required.' }, { status: 400, headers: HEADERS });
  }

  const db = getAnalyticsDb();
  if (!db) {
    return NextResponse.json(
      { error: 'Security verification database is unavailable.', code: 'ANALYTICS_DB_UNAVAILABLE' },
      { status: 503, headers: HEADERS }
    );
  }

  try {
    const challenge = await createReauthChallenge({
      db,
      uid: auth.uid,
      action,
      resourceType,
      resourceId,
      payloadHash,
      baselineAuthTime: auth.authTime ?? 0,
    });

    await logSecurityAudit({
      actorUid: auth.uid,
      actorRole: auth.role,
      action: 'admin_reauth_challenge_issued',
      targetResource: `${resourceType}:${resourceId || '*'}`,
      result: 'success',
      context: { reauthAction: action },
      ip,
    });

    return NextResponse.json(
      {
        challengeId: challenge.challengeId,
        expiresAt: challenge.expiresAt,
      },
      { status: 200, headers: HEADERS }
    );
  } catch {
    return NextResponse.json(
      { error: 'Unable to issue verification challenge. Confirm D1 migration 0017 is applied.', code: 'REAUTH_STORAGE_ERROR' },
      { status: 503, headers: HEADERS }
    );
  }
}
