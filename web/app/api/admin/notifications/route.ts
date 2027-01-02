import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { logSecurityAudit, requirePermission, requireAdminMutation } from '../../../../lib/rbacServer';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';

const limiter = new BoundedRateLimiter(60_000, 40);
const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: HEADERS });

  const auth = await requirePermission(req.headers, 'dashboard.view', {
    primaryOwnerOnly: true,
    auditAction: 'admin_notifications_read',
    auditTarget: '/api/admin/notifications',
  });
  if (!auth.authorized) return NextResponse.json({ error: auth.error || 'Forbidden', code: auth.code }, { status: auth.status, headers: HEADERS });

  const db = getAnalyticsDb();
  if (!db) return NextResponse.json({ configured: false, notifications: [], unreadCount: 0 }, { headers: HEADERS });

  try {
    const countRow = await db.prepare('SELECT COUNT(*) AS unread_count FROM admin_notifications WHERE is_read=0').first<{ unread_count: number }>();
    const unreadCount = Math.max(0, Number(countRow?.unread_count || 0));
    if (req.nextUrl.searchParams.get('summary') === '1') {
      return NextResponse.json({ configured: true, unreadCount }, { headers: HEADERS });
    }
    const res = await db
      .prepare('SELECT id, category, severity, title, message, target_section, target_id, is_read, read_at, created_at FROM admin_notifications ORDER BY created_at DESC LIMIT 50')
      .all<Record<string, unknown>>();
    const notifications = (res.results ?? []).map((n) => ({
      id: String(n.id),
      category: String(n.category),
      severity: String(n.severity),
      title: String(n.title),
      message: String(n.message),
      targetSection: n.target_section ? String(n.target_section) : null,
      targetId: n.target_id ? String(n.target_id) : null,
      isRead: Number(n.is_read) === 1,
      readAt: n.read_at ? String(n.read_at) : null,
      createdAt: String(n.created_at),
    }));
    return NextResponse.json({ configured: true, notifications, unreadCount }, { headers: HEADERS });
  } catch {
    return NextResponse.json({ configured: true, migrationRequired: true, notifications: [], unreadCount: 0 }, { headers: HEADERS });
  }
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: HEADERS });

  const auth = await requireAdminMutation(req, 'dashboard.view', {
    primaryOwnerOnly: true,
    auditAction: 'admin_notifications_update',
    auditTarget: '/api/admin/notifications',
  });
  if (!auth.authorized || !auth.uid || !auth.role) {
    return NextResponse.json({ error: auth.error || 'Forbidden', code: auth.code }, { status: auth.status, headers: HEADERS });
  }

  const db = getAnalyticsDb();
  if (!db) return NextResponse.json({ error: 'Database unavailable.' }, { status: 503, headers: HEADERS });

  const raw = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const action = typeof raw?.action === 'string' ? raw.action : '';
  const id = typeof raw?.id === 'string' ? raw.id : '';
  const now = new Date().toISOString();

  try {
    if (action === 'mark_all_read') {
      await db.prepare('UPDATE admin_notifications SET is_read=1, read_at=?1 WHERE is_read=0').bind(now).run();
    } else if (action === 'mark_read' && id) {
      await db.prepare('UPDATE admin_notifications SET is_read=1, read_at=?1 WHERE id=?2').bind(now, id).run();
    } else if (action === 'mark_unread' && id) {
      await db.prepare('UPDATE admin_notifications SET is_read=0, read_at=NULL WHERE id=?1').bind(id).run();
    } else {
      return NextResponse.json({ error: 'Invalid notification action.' }, { status: 400, headers: HEADERS });
    }
    await logSecurityAudit({ actorUid: auth.uid, actorRole: auth.role, action: `notification_${action}`, targetResource: id || 'all', result: 'success', ip });
    return NextResponse.json({ ok: true }, { headers: HEADERS });
  } catch {
    return NextResponse.json({ error: 'Unable to update notifications.' }, { status: 503, headers: HEADERS });
  }
}
