import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { logSecurityAudit, requirePermission } from '../../../../lib/rbacServer';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';

const limiter = new BoundedRateLimiter(60_000, 40);
const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };
const VALID_STATUSES = ['open', 'in_progress', 'escalated', 'resolved', 'closed'] as const;
const VALID_PRIORITIES = ['low', 'normal', 'high', 'urgent'] as const;
const SUPPORT_MIGRATION = '0017_admin_reauth_and_governance.sql';

// Previous Admin pages derived proof actions from these visible labels when
// their browser tab was already open during deployment. Accept only these
// support-specific legacy identifiers; all still require a fresh one-use
// password proof for the immutable primary Super Admin.
const SUPPORT_LEGACY_REAUTH_BINDINGS: Array<{
  action: string;
  resourceType: string;
  resourceId: string;
}> = [
  { action: 'create_student_support_ticket', resourceType: 'admin_portal', resourceId: '*' },
  { action: 'send_student_support_reply', resourceType: 'admin_portal', resourceId: '*' },
  { action: 'add_internal_support_note', resourceType: 'admin_portal', resourceId: '*' },
  { action: 'mark_support_ticket_resolved', resourceType: 'admin_portal', resourceId: '*' },
  { action: 'move_support_ticket_to_in_progress', resourceType: 'admin_portal', resourceId: '*' },
  { action: 'escalate_support_ticket', resourceType: 'admin_portal', resourceId: '*' },
  { action: 'close_resolved_support_ticket', resourceType: 'admin_portal', resourceId: '*' },
  { action: 'reopen_support_ticket', resourceType: 'admin_portal', resourceId: '*' },
];

function isMissingD1Table(error: unknown, table: string): boolean {
  const message = (error instanceof Error ? error.message : String(error)).toLowerCase();
  return message.includes('no such table: ' + table.toLowerCase()) ||
    message.includes('no such table: main.' + table.toLowerCase());
}

function supportStorageUnavailable(migrationRequired = false) {
  return NextResponse.json({
    configured: false,
    tickets: [],
    messages: [],
    ...(migrationRequired ? {
      migrationRequired: true,
      requiredMigration: SUPPORT_MIGRATION,
      code: 'SUPPORT_TICKETS_MIGRATION_REQUIRED',
      error: 'Student support storage is not ready. Apply D1 migration ' + SUPPORT_MIGRATION + ' to the database bound as ANALYTICS_DB.',
    } : {
      code: 'SUPPORT_TICKETS_STORAGE_UNAVAILABLE',
      error: 'Student support storage is temporarily unavailable. Check the ANALYTICS_DB binding and retry.',
    }),
  }, { status: 503, headers: HEADERS });
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: HEADERS });

  const auth = await requirePermission(req.headers, 'students.read', {
    primaryOwnerOnly: true,
    auditAction: 'support_tickets_read',
    auditTarget: '/api/admin/support-tickets',
  });
  if (!auth.authorized) return NextResponse.json({ error: auth.error || 'Forbidden', code: auth.code, diagnosticCode: auth.diagnosticCode }, { status: auth.status, headers: HEADERS });

  const db = getAnalyticsDb();
  if (!db) return supportStorageUnavailable(false);

  const { searchParams } = new URL(req.url);
  const ticketId = (searchParams.get('ticketId') || '').trim();
  const statusFilter = (searchParams.get('status') || '').trim();

  try {
    if (ticketId) {
      const messages = await db
        .prepare('SELECT id, ticket_id, sender_type, sender_uid, sender_label, body, created_at FROM student_support_messages WHERE ticket_id=?1 ORDER BY created_at ASC LIMIT 200')
        .bind(ticketId)
        .all<Record<string, unknown>>();
      return NextResponse.json({ configured: true, messages: messages.results ?? [] }, { headers: HEADERS });
    }

    const sql = VALID_STATUSES.includes(statusFilter as typeof VALID_STATUSES[number])
      ? 'SELECT * FROM student_support_tickets WHERE status=?1 ORDER BY updated_at DESC LIMIT 100'
      : 'SELECT * FROM student_support_tickets ORDER BY updated_at DESC LIMIT 100';
    const stmt = db.prepare(sql);
    const res = await (VALID_STATUSES.includes(statusFilter as typeof VALID_STATUSES[number]) ? stmt.bind(statusFilter) : stmt).all<Record<string, unknown>>();

    return NextResponse.json({ configured: true, tickets: res.results ?? [] }, { headers: HEADERS });
  } catch (error) {
    if (isMissingD1Table(error, 'student_support_tickets') || isMissingD1Table(error, 'student_support_messages')) {
      return supportStorageUnavailable(true);
    }
    return supportStorageUnavailable(false);
  }
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: HEADERS });

  const auth = await requirePermission(req.headers, 'students.support', {
    primaryOwnerOnly: true,
    requireReauth: true,
    requireReauthProof: true,
    reauthBinding: {
      action: 'support_ticket_mutate',
      resourceType: 'student_support_ticket',
      resourceId: '*',
    },
    reauthBindingFallbacks: SUPPORT_LEGACY_REAUTH_BINDINGS,
    auditAction: 'support_ticket_mutate',
    auditTarget: '/api/admin/support-tickets',
  });
  if (!auth.authorized || !auth.uid || !auth.role) {
    return NextResponse.json({ error: auth.error || 'Forbidden', code: auth.code, diagnosticCode: auth.diagnosticCode }, { status: auth.status, headers: HEADERS });
  }

  const db = getAnalyticsDb();
  if (!db) return NextResponse.json({ error: 'Database unavailable.' }, { status: 503, headers: HEADERS });

  const raw = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!raw) return NextResponse.json({ error: 'Invalid payload.' }, { status: 400, headers: HEADERS });

  const action = typeof raw.action === 'string' ? raw.action : '';
  const now = new Date().toISOString();

  try {
    if (action === 'create') {
      const studentKey = typeof raw.studentKey === 'string' ? raw.studentKey.trim().slice(0, 64) : 'general';
      const studentLabel = typeof raw.studentLabel === 'string' ? raw.studentLabel.trim().slice(0, 120) : 'Student';
      const subject = typeof raw.subject === 'string' ? raw.subject.trim().slice(0, 200) : '';
      const category = typeof raw.category === 'string' ? raw.category.trim().slice(0, 60) : 'general';
      const priority = VALID_PRIORITIES.includes(raw.priority as typeof VALID_PRIORITIES[number]) ? (raw.priority as string) : 'normal';
      const body = typeof raw.body === 'string' ? raw.body.trim().slice(0, 4000) : '';
      if (!subject || !body) return NextResponse.json({ error: 'Subject and initial message are required.' }, { status: 400, headers: HEADERS });

      const id = `tkt_${crypto.randomUUID().replace(/-/g, '')}`;
      const msgId = `msg_${crypto.randomUUID().replace(/-/g, '')}`;
      await db.batch([
        db.prepare(
          `INSERT INTO student_support_tickets(id, student_key, student_label, subject, category, priority, status, assigned_to_uid, assigned_to_email, created_at, updated_at)
           VALUES(?1, ?2, ?3, ?4, ?5, ?6, 'open', ?7, ?8, ?9, ?9)`
        ).bind(id, studentKey, studentLabel, subject, category, priority, auth.uid, auth.email || null, now),
        db.prepare(
          `INSERT INTO student_support_messages(id, ticket_id, sender_type, sender_uid, sender_label, body, created_at)
           VALUES(?1, ?2, 'admin', ?3, ?4, ?5, ?6)`
        ).bind(msgId, id, auth.uid, auth.email || 'Administrator', body, now),
      ]);
      await logSecurityAudit({ actorUid: auth.uid, actorRole: auth.role, action: 'support_ticket_create', targetResource: id, result: 'success', ip });
      return NextResponse.json({ ok: true, id }, { status: 201, headers: HEADERS });
    }

    const ticketId = typeof raw.ticketId === 'string' ? raw.ticketId.trim() : '';
    if (!ticketId) return NextResponse.json({ error: 'ticketId is required.' }, { status: 400, headers: HEADERS });

    if (action === 'reply' || action === 'internal_note') {
      const body = typeof raw.body === 'string' ? raw.body.trim().slice(0, 4000) : '';
      if (!body) return NextResponse.json({ error: 'Message body is required.' }, { status: 400, headers: HEADERS });
      const msgId = `msg_${crypto.randomUUID().replace(/-/g, '')}`;
      await db.batch([
        db.prepare(
          `INSERT INTO student_support_messages(id, ticket_id, sender_type, sender_uid, sender_label, body, created_at)
           VALUES(?1, ?2, ?3, ?4, ?5, ?6, ?7)`
        ).bind(msgId, ticketId, action === 'internal_note' ? 'internal_note' : 'admin', auth.uid, auth.email || 'Administrator', body, now),
        db.prepare('UPDATE student_support_tickets SET updated_at=?1 WHERE id=?2').bind(now, ticketId),
      ]);
      await logSecurityAudit({ actorUid: auth.uid, actorRole: auth.role, action: `support_ticket_${action}`, targetResource: ticketId, result: 'success', ip });
      return NextResponse.json({ ok: true }, { headers: HEADERS });
    }

    if (action === 'update_status') {
      const status = typeof raw.status === 'string' ? raw.status : '';
      const priority = typeof raw.priority === 'string' && VALID_PRIORITIES.includes(raw.priority as typeof VALID_PRIORITIES[number]) ? raw.priority : null;
      const escalatedReason = typeof raw.escalatedReason === 'string' ? raw.escalatedReason.trim().slice(0, 500) : null;
      if (!VALID_STATUSES.includes(status as typeof VALID_STATUSES[number])) {
        return NextResponse.json({ error: 'Invalid ticket status.' }, { status: 400, headers: HEADERS });
      }
      const resolvedAt = status === 'resolved' || status === 'closed' ? now : null;
      await db
        .prepare(
          `UPDATE student_support_tickets
           SET status=?1, priority=COALESCE(?2, priority), escalated_reason=COALESCE(?3, escalated_reason),
               resolved_at=?4, updated_at=?5
           WHERE id=?6`
        )
        .bind(status, priority, escalatedReason, resolvedAt, now, ticketId)
        .run();
      await logSecurityAudit({ actorUid: auth.uid, actorRole: auth.role, action: 'support_ticket_status', targetResource: ticketId, result: 'success', context: { status }, ip });
      return NextResponse.json({ ok: true }, { headers: HEADERS });
    }

    return NextResponse.json({ error: 'Unsupported support ticket action.' }, { status: 400, headers: HEADERS });
  } catch (error) {
    if (isMissingD1Table(error, 'student_support_tickets') || isMissingD1Table(error, 'student_support_messages')) {
      return supportStorageUnavailable(true);
    }
    return NextResponse.json({
      error: 'Support ticket operation failed. No successful change was confirmed.',
      code: 'SUPPORT_TICKET_OPERATION_FAILED',
    }, { status: 503, headers: HEADERS });
  }
}
