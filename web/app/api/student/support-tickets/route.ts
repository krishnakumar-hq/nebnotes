import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { deriveStudentKey } from '../../../../lib/analytics/pseudonym';
import { FirebaseSessionStatusUnavailableError, verifyFirebaseIdToken } from '../../../../lib/firebaseServerAuth';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';

const limiter = new BoundedRateLimiter(60_000, 30);
const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };

async function authenticate(req: NextRequest) {
  const match = (req.headers.get('authorization') || '').match(/^Bearer\s+([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/);
  if (!match) return { ok: false as const, response: NextResponse.json({ code: 'UNAUTHENTICATED', error: 'Sign in to view your support tickets.' }, { status: 401, headers: HEADERS }) };
  let verified;
  try {
    verified = await verifyFirebaseIdToken(match[1]);
  } catch (error) {
    if (error instanceof FirebaseSessionStatusUnavailableError) {
      return { ok: false as const, response: NextResponse.json({
        code: 'AUTH_STATUS_UNAVAILABLE',
        error: 'Sign-in validation is temporarily unavailable. Your session has not been rejected. Please retry.',
      }, { status: 503, headers: HEADERS }) };
    }
    return { ok: false as const, response: NextResponse.json({
      code: 'INVALID_TOKEN',
      error: 'Your sign-in session has expired or is no longer valid. Refresh your session and retry.',
    }, { status: 401, headers: HEADERS }) };
  }
  if (!verified.emailVerified) {
    return { ok: false as const, response: NextResponse.json({
      code: 'EMAIL_NOT_VERIFIED',
      error: 'Verify your account email before accessing support tickets.',
    }, { status: 403, headers: HEADERS }) };
  }
  // Suspended students still need the support and appeal channel; do not gate this route on study access.
  // Keep identity derivation separate from Firebase verification: a missing D1 pseudonym secret
  // is a service/configuration failure, not evidence that the student's session is invalid.
  try {
    const studentKey = await deriveStudentKey(verified.uid, req.headers, req.url);
    return { ok: true as const, uid: verified.uid, studentKey };
  } catch (error) {
    console.error('Student support identity derivation failed:', error instanceof Error ? error.name : 'unknown');
    return { ok: false as const, response: NextResponse.json({
      code: 'ACCOUNT_REFERENCE_UNAVAILABLE',
      error: 'Your support account reference is temporarily unavailable. Please retry shortly.',
    }, { status: 503, headers: HEADERS }) };
  }
}

export async function GET(req: NextRequest) {
  if (!limiter.check(getClientIp(req.headers))) return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: HEADERS });
  const auth = await authenticate(req);
  if (!auth.ok) return auth.response;
  const db = getAnalyticsDb();
  if (!db) return NextResponse.json({ code: 'SUPPORT_STORAGE_UNAVAILABLE', error: 'Support storage is temporarily unavailable. Please retry.' }, { status: 503, headers: HEADERS });
  const ticketId = (req.nextUrl.searchParams.get('ticketId') || '').trim();
  try {
    if (ticketId) {
      const ticket = await db.prepare(
        'SELECT id,subject,category,priority,status,created_at,updated_at,resolved_at ' +
        'FROM student_support_tickets WHERE id=?1 AND student_key=?2 LIMIT 1'
      ).bind(ticketId, auth.studentKey).first<Record<string, unknown>>();
      if (!ticket) return NextResponse.json({ error: 'Support ticket not found.' }, { status: 404, headers: HEADERS });
      await db.prepare(
        'UPDATE student_support_notifications SET read_at=?1 WHERE ticket_id=?2 AND student_key=?3 AND read_at IS NULL'
      ).bind(new Date().toISOString(), ticketId, auth.studentKey).run();
      const [messages, history] = await Promise.all([
        db.prepare(
          "SELECT id,sender_type,sender_label,body,created_at FROM student_support_messages " +
          "WHERE ticket_id=?1 AND sender_type IN ('student','admin') ORDER BY created_at ASC LIMIT 500"
        ).bind(ticketId).all<Record<string, unknown>>(),
        db.prepare(
          "SELECT id,actor_type,action,from_status,to_status,created_at FROM student_support_ticket_history " +
          "WHERE ticket_id=?1 ORDER BY created_at ASC LIMIT 500"
        ).bind(ticketId).all<Record<string, unknown>>(),
      ]);
      return NextResponse.json({ ticket, messages: messages.results || [], history: history.results || [] }, { headers: HEADERS });
    }
    const rows = await db.prepare(
      'SELECT t.id,t.subject,t.category,t.priority,t.status,t.created_at,t.updated_at,t.resolved_at,' +
      "(SELECT COUNT(*) FROM student_support_messages m WHERE m.ticket_id=t.id AND m.sender_type IN ('student','admin')) AS message_count, " +
      "(SELECT COUNT(*) FROM student_support_notifications n WHERE n.ticket_id=t.id AND n.student_key=t.student_key AND n.read_at IS NULL AND n.event_type IN ('staff_reply','ticket_resolved')) AS has_new_reply " +
      'FROM student_support_tickets t WHERE t.student_key=?1 ORDER BY t.updated_at DESC LIMIT 50'
    ).bind(auth.studentKey).all<Record<string, unknown>>();
    return NextResponse.json({ tickets: rows.results || [] }, { headers: HEADERS });
  } catch (error) {
    console.error('Student support ticket read failed:', error instanceof Error ? error.name : 'unknown');
    return NextResponse.json({ code: 'TICKET_LOAD_FAILED', error: 'Your support ticket history could not be loaded. Please retry.' }, { status: 503, headers: HEADERS });
  }
}

export async function POST(req: NextRequest) {
  if (!limiter.check(getClientIp(req.headers))) return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: HEADERS });
  const auth = await authenticate(req);
  if (!auth.ok) return auth.response;
  const db = getAnalyticsDb();
  if (!db) return NextResponse.json({ code: 'SUPPORT_STORAGE_UNAVAILABLE', error: 'Support storage is temporarily unavailable. Please retry.' }, { status: 503, headers: HEADERS });

  const raw = await req.json().catch(() => null) as Record<string, unknown> | null;
  if (!raw || Array.isArray(raw)) return NextResponse.json({ error: 'Invalid request body.' }, { status: 400, headers: HEADERS });
  const action = typeof raw.action === 'string' ? raw.action : '';
  const ticketId = typeof raw.ticketId === 'string' ? raw.ticketId.trim() : '';
  if (!/^[a-zA-Z0-9_-]{8,100}$/.test(ticketId)) return NextResponse.json({ error: 'A valid support ticket reference is required.' }, { status: 400, headers: HEADERS });

  try {
    const ticket = await db.prepare(
      'SELECT id,subject,status FROM student_support_tickets WHERE id=?1 AND student_key=?2 LIMIT 1'
    ).bind(ticketId, auth.studentKey).first<{ id: string; subject: string; status: string }>();
    if (!ticket) return NextResponse.json({ error: 'Support ticket not found.' }, { status: 404, headers: HEADERS });

    const now = new Date().toISOString();
    if (action === 'reply') {
      const message = typeof raw.message === 'string' ? raw.message.trim() : '';
      if (message.length < 2 || message.length > 3000) return NextResponse.json({ error: 'A reply must contain between 2 and 3,000 characters.' }, { status: 400, headers: HEADERS });
      const idempotencyKey = typeof raw.idempotencyKey === 'string' ? raw.idempotencyKey.trim() : '';
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(idempotencyKey)) {
        return NextResponse.json({ error: 'A valid reply request key is required.' }, { status: 400, headers: HEADERS });
      }
      const existingReply = await db.prepare(
        'SELECT id,body,ticket_id,sender_type,sender_uid FROM student_support_messages WHERE idempotency_key=?1 LIMIT 1'
      ).bind(idempotencyKey).first<{ id: string; body: string; ticket_id: string; sender_type: string; sender_uid: string | null }>();
      if (existingReply && (
        existingReply.body !== message ||
        existingReply.ticket_id !== ticketId ||
        existingReply.sender_type !== 'student' ||
        existingReply.sender_uid !== auth.uid
      )) {
        return NextResponse.json({ error: 'This reply request key is already bound to a different message, ticket, or sender.' }, { status: 409, headers: HEADERS });
      }
      const suffix = idempotencyKey.replace(/-/g, '').toLowerCase();
      const messageId = 'msg_' + suffix;
      await db.batch([
        db.prepare("INSERT OR IGNORE INTO student_support_messages(id,ticket_id,sender_type,sender_uid,sender_label,body,created_at,idempotency_key) VALUES(?1,?2,'student',?3,'Student',?4,?5,?6)")
          .bind(messageId, ticketId, auth.uid, message, now, idempotencyKey),
        db.prepare("UPDATE student_support_tickets SET status=CASE WHEN status IN ('resolved','closed') THEN 'open' ELSE status END, updated_at=?1, resolved_at=NULL WHERE id=?2 AND student_key=?3")
          .bind(now, ticketId, auth.studentKey),
        db.prepare("INSERT OR IGNORE INTO admin_notifications(id,category,severity,title,message,target_section,target_id,is_read,created_at) VALUES(?1,'support','info',?2,?3,'students',?4,0,?5)")
          .bind('ntf_' + suffix, 'Student replied: ' + ticket.subject.slice(0, 120),
            'A student added a reply to support ticket ' + ticketId + '. Open Students → Support to respond.', ticketId, now),
        db.prepare(
          `INSERT OR IGNORE INTO student_support_ticket_history(id,ticket_id,actor_uid,actor_type,action,from_status,to_status,message_id,created_at)
           VALUES(?1,?2,?3,'student','replied',?4,?5,?6,?7)`
        ).bind('hist_' + suffix,ticketId,auth.uid,ticket.status,['resolved','closed'].includes(ticket.status)?'open':ticket.status,messageId,now),
      ]);
      const persistedReply = await db.prepare(
        'SELECT id,body,ticket_id,sender_type,sender_uid,idempotency_key FROM student_support_messages WHERE id=?1 AND ticket_id=?2 LIMIT 1'
      ).bind(messageId, ticketId).first<{ id: string; body: string; ticket_id: string; sender_type: string; sender_uid: string | null; idempotency_key: string | null }>();
      if (!persistedReply || persistedReply.body !== message || persistedReply.ticket_id !== ticketId ||
          persistedReply.sender_type !== 'student' || persistedReply.sender_uid !== auth.uid ||
          persistedReply.idempotency_key !== idempotencyKey) {
        return NextResponse.json({ error: 'The reply could not be persisted consistently.' }, { status: 503, headers: HEADERS });
      }
      return NextResponse.json({ ok: true, messageId }, { headers: HEADERS });
    }

    if (action === 'reopen') {
      if (ticket.status === 'open' || ticket.status === 'in_progress') return NextResponse.json({ ok: true, status: ticket.status }, { headers: HEADERS });
      const historyId = 'hist_' + crypto.randomUUID().replace(/-/g, '');
      const notificationId = 'sntf_' + crypto.randomUUID().replace(/-/g, '');
      await db.batch([
        db.prepare("UPDATE student_support_tickets SET status='open',updated_at=?1,resolved_at=NULL WHERE id=?2 AND student_key=?3")
          .bind(now,ticketId,auth.studentKey),
        db.prepare(
          `INSERT INTO student_support_ticket_history(
             id,ticket_id,actor_uid,actor_type,action,from_status,to_status,message_id,created_at
           ) VALUES(?1,?2,?3,'student','reopened',?4,'open',NULL,?5)`
        ).bind(historyId,ticketId,auth.uid,ticket.status,now),
        db.prepare(
          `INSERT INTO student_support_notifications(
             id,student_key,ticket_id,event_type,title,message,read_at,created_at
           ) VALUES(?1,?2,?3,'ticket_reopened','Your support request was reopened',?4,NULL,?5)`
        ).bind(notificationId,auth.studentKey,ticketId,'You reopened this support request. The NEB Notes team has been notified.',now),
        db.prepare("INSERT INTO admin_notifications(id,category,severity,title,message,target_section,target_id,is_read,created_at) VALUES(?1,'support','warning','Student reopened a support ticket',?2,'students',?3,0,?4)")
          .bind('ntf_' + crypto.randomUUID().replace(/-/g, ''),'Ticket ' + ticketId + ' was reopened by the student. Review the conversation in Students → Support.',ticketId,now),
      ]);
      return NextResponse.json({ ok: true, status: 'open' }, { headers: HEADERS });
    }
    return NextResponse.json({ error: 'Unsupported support ticket action.' }, { status: 400, headers: HEADERS });
  } catch (error) {
    console.error('Student support ticket update failed:', error instanceof Error ? error.name : 'unknown');
    return NextResponse.json({ code: 'TICKET_UPDATE_FAILED', error: 'Your reply could not be safely saved. Please retry.' }, { status: 503, headers: HEADERS });
  }
}
