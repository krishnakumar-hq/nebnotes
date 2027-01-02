import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../../lib/analytics/d1Client';
import { exchangeReauthChallengeForProof } from '../../../../../lib/adminReauth';
import { verifyFirebaseIdToken } from '../../../../../lib/firebaseServerAuth';
import { readEnvVar } from '../../../../../lib/edgeEnv';
import { logSecurityAudit, requirePermission } from '../../../../../lib/rbacServer';
import { getClientIp } from '../../../../../lib/securityUtils';
import { checkSharedRateLimit } from '../../../../../lib/sharedRateLimit';

const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  try {
    const limit = await checkSharedRateLimit({
      scope: 'admin-reauth-verify-ip',
      identity: ip,
      limit: 15,
      windowMs: 60_000,
    });
    if (!limit.allowed) {
      return NextResponse.json(
        { error: 'Too many verification requests. Please wait and retry.', code: 'RATE_LIMITED' },
        { status: 429, headers: { ...HEADERS, 'Retry-After': String(limit.retryAfterSeconds) } }
      );
    }
  } catch {
    return NextResponse.json({ error: 'Shared security rate limiting is unavailable.', code: 'RATE_LIMIT_UNAVAILABLE' }, { status: 503, headers: HEADERS });
  }

  const auth = await requirePermission(req.headers, 'dashboard.view', {
    primaryOwnerOnly: true,
    auditAction: 'admin_reauth_verify',
    auditTarget: '/api/admin/reauth/verify',
  });
  if (!auth.authorized || !auth.uid || !auth.role || !auth.idToken) {
    return NextResponse.json({ error: auth.error || 'Forbidden', code: auth.code }, { status: auth.status, headers: HEADERS });
  }

  const body = await req.json().catch(() => null) as Record<string, unknown> | null;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Invalid verification request.' }, { status: 400, headers: HEADERS });
  }
  const challengeId = typeof body?.challengeId === 'string' ? body.challengeId.trim() : '';
  const action = typeof body?.action === 'string' ? body.action.trim() : '';
  const resourceType = typeof body?.resourceType === 'string' ? body.resourceType.trim() : '';
  const resourceId = typeof body.resourceId === 'string' ? body.resourceId.trim() : '';
  const payloadHash = typeof body.payloadHash === 'string' ? body.payloadHash.trim() : '';

  if (!/^rch_[a-f0-9]{48}$/i.test(challengeId) || !action || action.length > 80 || !resourceType || resourceType.length > 60 || !resourceId || resourceId.length > 140 || !/^[a-f0-9]{64}$/i.test(payloadHash)) {
    return NextResponse.json({ error: 'Challenge, action, resource, and exact SHA-256 payload binding are required.' }, { status: 400, headers: HEADERS });
  }

  const db = getAnalyticsDb();
  if (!db) {
    return NextResponse.json(
      { error: 'Security verification database is unavailable.', code: 'ANALYTICS_DB_UNAVAILABLE' },
      { status: 503, headers: HEADERS }
    );
  }

  try {
    const projectId = readEnvVar('NEXT_PUBLIC_FIREBASE_PROJECT_ID') || 'nebnotes-nepal';
    const verified = await verifyFirebaseIdToken(auth.idToken, { projectId });

    const result = await exchangeReauthChallengeForProof({
      db,
      verified,
      challengeId,
      action,
      resourceType,
      resourceId,
      payloadHash,
    });

    if (!result.ok) {
      await logSecurityAudit({
        actorUid: auth.uid,
        actorRole: auth.role,
        action: 'admin_reauth_verify_failed',
        targetResource: `${resourceType}:${resourceId || '*'}`,
        result: 'denied',
        context: { code: result.code, reauthAction: action },
        ip,
      });
      return NextResponse.json({ error: result.error, code: result.code }, { status: result.status, headers: HEADERS });
    }


    await logSecurityAudit({
      actorUid: auth.uid,
      actorRole: auth.role,
      action: 'admin_reauth_verify_success',
      targetResource: `${resourceType}:${resourceId || '*'}`,
      result: 'success',
      context: { reauthAction: action },
      ip,
    });

    return NextResponse.json(
      {
        proofToken: result.proofToken,
        expiresAt: result.expiresAt,
      },
      { status: 200, headers: HEADERS }
    );
  } catch {
    return NextResponse.json(
      { error: 'Unable to verify authentication proof.', code: 'REAUTH_VERIFY_ERROR' },
      { status: 503, headers: HEADERS }
    );
  }
}
