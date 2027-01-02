import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb, getAnalyticsPepper } from '../../../../lib/analytics/d1Client';
import { verifyFirebaseIdToken } from '../../../../lib/firebaseServerAuth';
import { requirePermission, PRIMARY_SUPER_ADMIN_UID } from '../../../../lib/rbacServer';
import { getClientIp } from '../../../../lib/securityUtils';
import { checkSharedRateLimit, clearSharedRateLimitBucket } from '../../../../lib/sharedRateLimit';

const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };

async function digest(input: string, req: NextRequest) {
  const data = new TextEncoder().encode(`${getAnalyticsPepper(req.headers, req.url)}:${input.trim().toLowerCase()}`);
  const result = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(result), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  const db = getAnalyticsDb();
  if (!db) return NextResponse.json({ error: 'Authentication audit storage is unavailable.' }, { status: 503, headers: HEADERS });
  try {
    const limit = await checkSharedRateLimit({ scope: 'admin-auth-event', identity: ip, limit: 12, windowMs: 60_000 });
    if (!limit.allowed) return NextResponse.json({ error: 'Too many attempts.' }, { status: 429, headers: { ...HEADERS, 'Retry-After': String(limit.retryAfterSeconds) } });
    const body = await req.json().catch(() => null) as { event?: unknown; email?: unknown } | null;
    if (!body || typeof body.email !== 'string' || body.email.length > 254 || ((body.event === 'reported_failure' || body.event === 'authenticated' || body.event === 'owner_denied') && !body.email.includes('@'))) return NextResponse.json({ error: 'Invalid event.' }, { status: 400, headers: HEADERS });
    const bearer = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
    let event: 'submission' | 'reported_failure' | 'authenticated' | 'owner_denied';
    let authUid: string | null = null;
    let trusted = 0;
    if (body.event === 'submission' || body.event === 'reported_failure') {
      event = body.event;
    } else if ((body.event === 'authenticated' || body.event === 'owner_denied') && bearer) {
      const token = await verifyFirebaseIdToken(bearer);
      if (!token.email || token.email.toLowerCase() !== body.email.trim().toLowerCase() || (body.event === 'authenticated' && !token.emailVerified)) return NextResponse.json({ error: 'Verified identity required.' }, { status: 403, headers: HEADERS });
      const isOwner = token.uid === PRIMARY_SUPER_ADMIN_UID;
      if ((body.event === 'authenticated') !== isOwner) return NextResponse.json({ error: 'Event does not match the verified owner identity.' }, { status: 403, headers: HEADERS });
      event = isOwner ? 'authenticated' : 'owner_denied'; authUid = token.uid; trusted = 1;
    } else return NextResponse.json({ error: 'Invalid event.' }, { status: 400, headers: HEADERS });

    const normalizedEmail = body.email.trim().toLowerCase();
    const failedLoginIdentity = `${ip}:${normalizedEmail}`;
    if (event === 'reported_failure') {
      const [identityDecision, ipDecision] = await Promise.all([
        checkSharedRateLimit({
          scope: 'admin-login-failure-identity-ip',
          identity: failedLoginIdentity,
          limit: 5,
          windowMs: 15 * 60_000,
        }),
        checkSharedRateLimit({
          scope: 'admin-login-failure-ip',
          identity: ip,
          limit: 20,
          windowMs: 15 * 60_000,
        }),
      ]);
      if (!identityDecision.allowed || !ipDecision.allowed) {
        const retryAfter = Math.max(identityDecision.retryAfterSeconds, ipDecision.retryAfterSeconds);
        return NextResponse.json(
          { error: 'Authentication is temporarily restricted. Please wait before trying again.' },
          { status: 429, headers: { ...HEADERS, 'Retry-After': String(retryAfter) } }
        );
      }
    }

    await db.prepare(`INSERT INTO admin_auth_events(id,event_type,entered_email_hash,auth_uid,identity_trusted,ip_hash,created_at)
      VALUES(?1,?2,?3,?4,?5,?6,?7)`).bind(`login_${crypto.randomUUID()}`, event, await digest(body.email, req), authUid, trusted, await digest(ip, req), new Date().toISOString()).run();
    await db.prepare("DELETE FROM admin_auth_events WHERE created_at < strftime('%Y-%m-%dT%H:%M:%fZ','now','-90 days')").run();
    if (event === 'authenticated') {
      // Clear only this account+IP failure bucket. Keep the network-wide
      // throttle until its window expires so one successful login cannot reset
      // counters for other accounts sharing the same address.
    }
    return NextResponse.json({ recorded: true }, { headers: HEADERS });
  } catch {
    return NextResponse.json({ error: 'Authentication audit could not be recorded.' }, { status: 503, headers: HEADERS });
  }
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  try {
    const limitDecision = await checkSharedRateLimit({ scope: 'admin-auth-events-read', identity: ip, limit: 30, windowMs: 60_000 });
    if (!limitDecision.allowed) return NextResponse.json({ error: 'Too many audit requests.' }, { status: 429, headers: { ...HEADERS, 'Retry-After': String(limitDecision.retryAfterSeconds) } });
  } catch { return NextResponse.json({ error: 'Shared rate-limit service is unavailable.' }, { status: 503, headers: HEADERS }); }
  const auth = await requirePermission(req.headers, 'security.audit.read', { primaryOwnerOnly: true, auditAction: 'admin_auth_events_read', auditTarget: '/api/admin/auth-events' });
  if (!auth.authorized) return NextResponse.json({ error: auth.error || 'Forbidden' }, { status: auth.status, headers: HEADERS });
  const db = getAnalyticsDb();
  if (!db) return NextResponse.json({ error: 'Authentication audit storage is unavailable.' }, { status: 503, headers: HEADERS });
  const params = new URL(req.url).searchParams;
  const limit = Math.min(100, Math.max(1, Number(params.get('limit')) || 50));
  const offset = Math.min(5000, Math.max(0, Number(params.get('offset')) || 0));
  const filter = params.get('event');
  if (filter && !['submission','reported_failure','authenticated','owner_denied'].includes(filter)) return NextResponse.json({ error: 'Invalid event filter.' }, { status: 400, headers: HEADERS });
  try {
    await db.prepare("DELETE FROM admin_auth_events WHERE created_at < strftime('%Y-%m-%dT%H:%M:%fZ','now','-90 days')").run();
    const rows = filter
      ? await db.prepare("SELECT id,event_type,entered_email_hash,auth_uid,identity_trusted,ip_hash,created_at FROM admin_auth_events WHERE created_at >= strftime('%Y-%m-%dT%H:%M:%fZ','now','-90 days') AND event_type=?1 ORDER BY created_at DESC,id DESC LIMIT ?2 OFFSET ?3").bind(filter,limit,offset).all()
      : await db.prepare("SELECT id,event_type,entered_email_hash,auth_uid,identity_trusted,ip_hash,created_at FROM admin_auth_events WHERE created_at >= strftime('%Y-%m-%dT%H:%M:%fZ','now','-90 days') ORDER BY created_at DESC,id DESC LIMIT ?1 OFFSET ?2").bind(limit,offset).all();
    return NextResponse.json({ events: rows.results || [], limit, offset, retentionDays: 90 }, { headers: HEADERS });
  } catch { return NextResponse.json({ error: 'Authentication audit table is not available; apply the pending additive migration.' }, { status: 503, headers: HEADERS }); }
}
