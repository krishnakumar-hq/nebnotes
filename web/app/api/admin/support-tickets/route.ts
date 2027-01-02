import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { logSecurityAudit, requirePermission } from '../../../../lib/rbacServer';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';
import { deliverSupportEmailsForTicket, deliverSupportEmail } from '../../../../lib/supportEmail';

const limiter = new BoundedRateLimiter(60_000, 40);
const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };
const VALID_STATUSES = ['open', 'in_progress', 'escalated', 'resolved', 'closed'] as const;
const VALID_PRIORITIES = ['low', 'normal', 'high', 'urgent'] as const;
const SUPPORT_MIGRATION = '0020_student_support_reliability.sql';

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
      const ticketExists = await db.prepare('SELECT id FROM student_support_tickets WHERE id=?1 LIMIT 1')
        .bind(ticketId).first<{ id: string }>();
      if (!ticketExists) return NextResponse.json({ error: 'Support ticket was not found.' }, { status: 404, headers: HEADERS });
      const [messages, history] = await Promise.all([
        db.prepare('SELECT id, ticket_id, sender_type, sender_uid, sender_label, body, created_at FROM student_support_messages WHERE ticket_id=?1 ORDER BY created_at ASC')
          .bind(ticketId).all<Record<string, unknown>>(),
        db.prepare('SELECT id,actor_type,action,from_status,to_status,created_at FROM student_support_ticket_history WHERE ticket_id=?1 ORDER BY created_at ASC')
          .bind(ticketId).all<Record<string, unknown>>(),
      ]);
      return NextResponse.json({ configured: true, messages: messages.results ?? [], history: history.results ?? [] }, { headers: HEADERS });
    }

    const query = (searchParams.get('q') || '').trim().slice(0, 120);
    const category = (searchParams.get('category') || '').trim().slice(0, 60);
    const clauses: string[] = [];
    const binds: unknown[] = [];
    if (VALID_STATUSES.includes(statusFilter as typeof VALID_STATUSES[number])) {
      clauses.push(`t.status=?${binds.length + 1}`);
      binds.push(statusFilter);
    }
    if (category) {
      clauses.push(`t.category=?${binds.length + 1}`);
      binds.push(category);
    }
    if (query) {
      clauses.push(`(t.id LIKE ?${binds.length + 1} OR t.subject LIKE ?${binds.length + 1} OR t.student_label LIKE ?${binds.length + 1})`);
      binds.push(`%${query}%`);
    }
    const where = clauses.length ? ' WHERE ' + clauses.join(' AND ') : '';
    const stmt = db.prepare(
      `SELECT t.*,
              (SELECT o.status FROM support_email_outbox o WHERE o.ticket_id=t.id ORDER BY o.created_at DESC LIMIT 1) AS email_status,
              (SELECT o.last_error_code FROM support_email_outbox o WHERE o.ticket_id=t.id ORDER BY o.created_at DESC LIMIT 1) AS email_error_code
         FROM student_support_tickets t${where} ORDER BY t.updated_at DESC LIMIT 100`
    );
    const res = await (binds.length ? stmt.bind(...binds) : stmt).all<Record<string, unknown>>();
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
        db.prepare(
          `INSERT INTO student_support_ticket_history(id,ticket_id,actor_uid,actor_type,action,from_status,to_status,message_id,created_at)
           VALUES(?1,?2,?3,'admin','created',NULL,'open',?4,?5)`
        ).bind(`hist_${crypto.randomUUID().replace(/-/g,'')}`,id,auth.uid,msgId,now),
      ]);
      await logSecurityAudit({ actorUid: auth.uid, actorRole: auth.role, action: 'support_ticket_create', targetResource: id, result: 'success', ip });
      return NextResponse.json({ ok: true, id }, { status: 201, headers: HEADERS });
    }

    const ticketId = typeof raw.ticketId === 'string' ? raw.ticketId.trim() : '';
    if (!ticketId) return NextResponse.json({ error: 'ticketId is required.' }, { status: 400, headers: HEADERS });

    const ticket = await db.prepare(
      'SELECT id,student_key,student_email,subject,status FROM student_support_tickets WHERE id=?1 LIMIT 1'
    ).bind(ticketId).first<{ id: string; student_key: string; student_email: string | null; subject: string; status: string }>();
    if (!ticket) return NextResponse.json({ error: 'Support ticket was not found.' }, { status: 404, headers: HEADERS });

    if (action === 'retry_notifications') {
      const statuses = await deliverSupportEmailsForTicket(db, ticketId);
      return NextResponse.json({ ok: true, notificationStatuses: statuses }, { headers: HEADERS });
    }

    if (action === 'reply' || action === 'internal_note') {
      const body = typeof raw.body === 'string' ? raw.body.trim() : '';
      if (body.length < 2 || body.length > 4000) {
        return NextResponse.json({ error: 'A staff message must contain between 2 and 4,000 characters.' }, { status: 400, headers: HEADERS });
      }
      const idempotencyKey = typeof raw.idempotencyKey === 'string' ? raw.idempotencyKey.trim() : '';
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(idempotencyKey)) {
        return NextResponse.json({ error: 'A valid message request key is required.' }, { status: 400, headers: HEADERS });
      }
      const existing = await db.prepare(
        'SELECT id,body,ticket_id,sender_type FROM student_support_messages WHERE idempotency_key=?1 LIMIT 1'
      ).bind(idempotencyKey).first<{ id: string; body: string; ticket_id: string; sender_type: string }>();
      if (existing && (existing.body !== body || existing.ticket_id !== ticketId || existing.sender_type !== (action === 'internal_note' ? 'internal_note' : 'admin'))) {
        return NextResponse.json({ error: 'This message request key was already used for different content.' }, { status: 409, headers: HEADERS });
      }
      const suffix = idempotencyKey.replace(/-/g, '').toLowerCase();
      const msgId = `msg_${suffix}`;
      const eventId = `hist_${suffix}`;
      const studentNotificationId = `sntf_${suffix}`;
      const emailOutboxId = `semail_${suffix}`;
      const eventType = action === 'internal_note' ? 'internal_note' : 'replied';
      const statements = [
        db.prepare(
          `INSERT OR IGNORE INTO student_support_messages(
             id,ticket_id,sender_type,sender_uid,sender_label,body,created_at,idempotency_key
           ) VALUES(?1,?2,?3,?4,?5,?6,?7,?8)`
        ).bind(msgId,ticketId,action === 'internal_note' ? 'internal_note' : 'admin',auth.uid,auth.email || 'NEB Notes staff',body,now,idempotencyKey),
        db.prepare('UPDATE student_support_tickets SET updated_at=?1 WHERE id=?2').bind(now,ticketId),
        db.prepare(
          `INSERT OR IGNORE INTO student_support_ticket_history(
             id,ticket_id,actor_uid,actor_type,action,from_status,to_status,message_id,created_at
           ) VALUES(?1,?2,?3,'admin',?4,?5,?5,?6,?7)`
        ).bind(eventId,ticketId,auth.uid,eventType,ticket.status,msgId,now),
      ];
      if (action === 'reply') {
        statements.push(db.prepare(
          `INSERT OR IGNORE INTO student_support_notifications(
             id,student_key,ticket_id,event_type,title,message,read_at,created_at
           ) VALUES(?1,?2,?3,'staff_reply','NEB Notes replied to your support ticket',?4,NULL,?5)`
        ).bind(studentNotificationId,ticket.student_key,ticketId,`The NEB Notes team replied to “${ticket.subject.slice(0,120)}”. Open your support conversation to read the response.`,now));
        if (ticket.student_email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ticket.student_email)) {
          statements.push(db.prepare(
            `INSERT OR IGNORE INTO support_email_outbox(
               id,event_key,event_type,ticket_id,recipient_email,ticket_status_snapshot,status,attempt_count,created_at,updated_at
             ) VALUES(?1,?2,'staff_reply',?3,?4,?5,'pending',0,?6,?6)`
          ).bind(emailOutboxId,`staff-reply/${ticketId}/${msgId}`,ticketId,ticket.student_email,ticket.status,now));
        }
      }
      await db.batch(statements);
      const persisted = await db.prepare(
        'SELECT id,body,ticket_id,sender_type,sender_uid,idempotency_key FROM student_support_messages WHERE id=?1 LIMIT 1'
      ).bind(msgId).first<{id:string;body:string;ticket_id:string;sender_type:string;sender_uid:string|null;idempotency_key:string|null}>();
      if (!persisted || persisted.ticket_id !== ticketId || persisted.body !== body ||
          persisted.sender_type !== (action === 'internal_note' ? 'internal_note' : 'admin') ||
          persisted.sender_uid !== auth.uid || persisted.idempotency_key !== idempotencyKey) {
        return NextResponse.json({ error: 'The staff response could not be confirmed as persisted.' }, { status: 503, headers: HEADERS });
      }
      const emailStatus = action === 'reply' && ticket.student_email
        ? await deliverSupportEmail(db,emailOutboxId)
        : 'not_available';
      await logSecurityAudit({ actorUid: auth.uid, actorRole: auth.role, action: `support_ticket_${action}`, targetResource: ticketId, result: 'success', context: { messageId: msgId }, ip });
      return NextResponse.json({ ok: true, messageId: msgId, emailStatus }, { headers: HEADERS });
    }

    if (action === 'update_status') {
      const status = typeof raw.status === 'string' ? raw.status : '';
      const priority = typeof raw.priority === 'string' && VALID_PRIORITIES.includes(raw.priority as typeof VALID_PRIORITIES[number]) ? raw.priority : null;
      const escalatedReason = typeof raw.escalatedReason === 'string' ? raw.escalatedReason.trim().slice(0, 500) : null;
      if (!VALID_STATUSES.includes(status as typeof VALID_STATUSES[number])) {
        return NextResponse.json({ error: 'Invalid ticket status.' }, { status: 400, headers: HEADERS });
      }
      const resolving = status === 'resolved';
      const body = typeof raw.body === 'string' ? raw.body.trim() : '';
      const idempotencyKey = typeof raw.idempotencyKey === 'string' ? raw.idempotencyKey.trim() : '';
      if (resolving && (body.length < 5 || body.length > 4000)) {
        return NextResponse.json({ error: 'A student-visible resolution message of 5 to 4,000 characters is required before resolving this ticket.' }, { status: 400, headers: HEADERS });
      }
      if (resolving && !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(idempotencyKey)) {
        return NextResponse.json({ error: 'A valid resolution request key is required.' }, { status: 400, headers: HEADERS });
      }
      const resolvedAt = status === 'resolved' || status === 'closed' ? now : null;
      const statements = [
        db.prepare(
          `UPDATE student_support_tickets
              SET status=?1,priority=COALESCE(?2,priority),escalated_reason=COALESCE(?3,escalated_reason),
                  resolved_at=?4,updated_at=?5
            WHERE id=?6`
        ).bind(status,priority,escalatedReason,resolvedAt,now,ticketId),
      ];
      let resolutionMessageId: string | null = null;
      let emailOutboxId: string | null = null;
      if (resolving) {
        const suffix = idempotencyKey.replace(/-/g, '').toLowerCase();
        resolutionMessageId = `msg_${suffix}`;
        const historyId = `hist_${suffix}`;
        const notificationId = `sntf_${suffix}`;
        emailOutboxId = `semail_${suffix}`;
        const existing = await db.prepare(
          'SELECT id,body,ticket_id,sender_type,sender_uid FROM student_support_messages WHERE idempotency_key=?1 LIMIT 1'
        ).bind(idempotencyKey).first<{id:string;body:string;ticket_id:string;sender_type:string;sender_uid:string|null}>();
        const existingResolutionHistory = existing ? await db.prepare(
          "SELECT id FROM student_support_ticket_history WHERE id=?1 AND ticket_id=?2 AND action='resolved' AND message_id=?3 LIMIT 1"
        ).bind(historyId,ticketId,resolutionMessageId).first<{id:string}>() : null;
        if (existing && (
          existing.ticket_id !== ticketId ||
          existing.body !== body ||
          existing.sender_type !== 'admin' ||
          existing.sender_uid !== auth.uid ||
          !existingResolutionHistory
        )) {
          return NextResponse.json({ error: 'This request key is already bound to a different message or action; create a fresh resolution request.' }, { status: 409, headers: HEADERS });
        }
        statements.push(db.prepare(
          `INSERT OR IGNORE INTO student_support_messages(
             id,ticket_id,sender_type,sender_uid,sender_label,body,created_at,idempotency_key
           ) VALUES(?1,?2,'admin',?3,?4,?5,?6,?7)`
        ).bind(resolutionMessageId,ticketId,auth.uid,auth.email || 'NEB Notes staff',body,now,idempotencyKey));
        statements.push(db.prepare(
          `INSERT OR IGNORE INTO student_support_ticket_history(
             id,ticket_id,actor_uid,actor_type,action,from_status,to_status,message_id,created_at
           ) VALUES(?1,?2,?3,'admin','resolved',?4,'resolved',?5,?6)`
        ).bind(historyId,ticketId,auth.uid,ticket.status,resolutionMessageId,now));
        statements.push(db.prepare(
          `INSERT OR IGNORE INTO student_support_notifications(
             id,student_key,ticket_id,event_type,title,message,read_at,created_at
           ) VALUES(?1,?2,?3,'ticket_resolved','Your support request was resolved',?4,NULL,?5)`
        ).bind(notificationId,ticket.student_key,ticketId,`Your request “${ticket.subject.slice(0,120)}” was marked resolved. The NEB Notes team added a resolution message. Open the conversation to read it.`,now));
        if (ticket.student_email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ticket.student_email)) {
          statements.push(db.prepare(
            `INSERT OR IGNORE INTO support_email_outbox(
               id,event_key,event_type,ticket_id,recipient_email,ticket_status_snapshot,status,attempt_count,created_at,updated_at
             ) VALUES(?1,?2,'ticket_resolved',?3,?4,'resolved','pending',0,?5,?5)`
          ).bind(emailOutboxId,`ticket-resolved/${ticketId}/${resolutionMessageId}`,ticketId,ticket.student_email,now));
        }
      } else {
        const actionName = status === 'closed' ? 'closed' : status === 'open' && ['resolved','closed'].includes(ticket.status) ? 'reopened' : 'status_changed';
        statements.push(db.prepare(
          `INSERT INTO student_support_ticket_history(
             id,ticket_id,actor_uid,actor_type,action,from_status,to_status,message_id,created_at
           ) VALUES(?1,?2,?3,'admin',?4,?5,?6,NULL,?7)`
        ).bind(`hist_${crypto.randomUUID().replace(/-/g,'')}`,ticketId,auth.uid,actionName,ticket.status,status,now));
        if (actionName === 'reopened') {
          statements.push(db.prepare(
            `INSERT INTO student_support_notifications(
               id,student_key,ticket_id,event_type,title,message,read_at,created_at
             ) VALUES(?1,?2,?3,'ticket_reopened','Your support request was reopened',?4,NULL,?5)`
          ).bind(`sntf_${crypto.randomUUID().replace(/-/g,'')}`,ticket.student_key,ticketId,`Your support request “${ticket.subject.slice(0,120)}” has been reopened by the NEB Notes team.`,now));
        }
      }
      await db.batch(statements);
      if (resolving && resolutionMessageId) {
        const persisted = await db.prepare(
          "SELECT id,body,ticket_id,sender_type,sender_uid,idempotency_key FROM student_support_messages WHERE id=?1 LIMIT 1"
        ).bind(resolutionMessageId).first<{id:string;body:string;ticket_id:string;sender_type:string;sender_uid:string|null;idempotency_key:string|null}>();
        const current = await db.prepare(
          'SELECT status FROM student_support_tickets WHERE id=?1 LIMIT 1'
        ).bind(ticketId).first<{status:string}>();
        const resolutionHistory = await db.prepare(
          "SELECT id FROM student_support_ticket_history WHERE id=?1 AND ticket_id=?2 AND action='resolved' AND message_id=?3 LIMIT 1"
        ).bind(`hist_${idempotencyKey.replace(/-/g, '').toLowerCase()}`,ticketId,resolutionMessageId).first<{id:string}>();
        if (!persisted || persisted.ticket_id !== ticketId || persisted.body !== body ||
            persisted.sender_type !== 'admin' || persisted.sender_uid !== auth.uid ||
            persisted.idempotency_key !== idempotencyKey || !resolutionHistory || current?.status !== 'resolved') {
          return NextResponse.json({ error: 'The resolution message and status could not be confirmed together.' }, { status: 503, headers: HEADERS });
        }
      }
      const emailStatus = resolving && emailOutboxId && ticket.student_email
        ? await deliverSupportEmail(db,emailOutboxId)
        : 'not_available';
      await logSecurityAudit({ actorUid: auth.uid, actorRole: auth.role, action: 'support_ticket_status', targetResource: ticketId, result: 'success', context: { status, resolutionMessageId }, ip });
      return NextResponse.json({ ok: true, resolutionMessageId, emailStatus }, { headers: HEADERS });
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
