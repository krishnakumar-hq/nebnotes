import { readEnvVar } from './edgeEnv';
import type { D1DatabaseLike } from './analytics/types';

export type SupportEmailStatus = 'pending' | 'sent' | 'failed' | 'not_available';

interface OutboxRecord {
  id: string;
  event_key: string;
  event_type: 'ticket_created' | 'staff_reply' | 'ticket_resolved';
  ticket_id: string;
  recipient_email: string;
  ticket_status: string;
  status: SupportEmailStatus | 'processing';
  attempt_count: number;
  subject: string;
  ticket_status: string;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character] || character);
}

function getEmailTemplate(record: OutboxRecord): { subject: string; text: string; html: string } {
  const dashboardUrl = 'https://nebnotes.pages.dev/dashboard';
  let heading = 'Your support request has been received';
  let message = 'The NEB Notes Nepal team has received your request and will review it.';
  let subjectPrefix = 'Request received';
  if (record.event_type === 'staff_reply') {
    heading = 'The NEB Notes Nepal team has replied';
    message = 'A staff member has added a response to your support conversation. Sign in to read the complete reply.';
    subjectPrefix = 'New staff reply';
  } else if (record.event_type === 'ticket_resolved') {
    heading = 'Your support request has been marked as resolved';
    message = 'The team has marked this request as resolved and added a resolution message. Sign in to read the explanation. You can reopen the conversation from your dashboard if you still need help.';
    subjectPrefix = 'Request resolved';
  }
  const status = record.ticket_status.replace(/_/g, ' ');
  const subject = `[NEB Notes Support] ${subjectPrefix}: ${record.ticket_id}`;
  const text = `NEB Notes Nepal\n\n${heading}\n\nTicket: ${record.ticket_id}\nSubject: ${record.subject}\nCurrent status: ${status}\n\n${message}\n\nView the conversation: ${dashboardUrl}\n\nPlease sign in with the account used to submit this ticket.`;
  const html = `<!doctype html><html><body style="margin:0;padding:24px;background:#f5f5f3;font-family:Arial,sans-serif;color:#20251f"><main style="max-width:560px;margin:0 auto;padding:24px;border:1px solid #e2e7e1;border-radius:16px;background:#fff"><p style="font-size:12px;font-weight:700;letter-spacing:.04em;color:#316b3a">NEB NOTES NEPAL</p><h1 style="font-size:20px;line-height:1.35">${heading}</h1><p>${message}</p><div style="padding:14px;border-radius:10px;background:#f5f7f3"><p style="margin:0 0 6px"><strong>Ticket:</strong> ${escapeHtml(record.ticket_id)}</p><p style="margin:0 0 6px"><strong>Subject:</strong> ${escapeHtml(record.subject)}</p><p style="margin:0"><strong>Status:</strong> ${escapeHtml(status)}</p></div><p style="margin-top:22px"><a href="${dashboardUrl}" style="display:inline-block;padding:11px 16px;border-radius:9px;background:#2e7d32;color:#fff;text-decoration:none;font-weight:700">Open Student Support Centre</a></p><p style="font-size:12px;color:#697269">Sign in using the account associated with this ticket. This email does not contain your private conversation.</p></main></body></html>`;
  return { subject, text, html };
}

/**
 * Sends one durable outbox item. A database lease prevents concurrent sends;
 * Resend's Idempotency-Key protects retries after an ambiguous response.
 * "sent" means the provider accepted the request, not that it reached the inbox.
 */
export async function deliverSupportEmail(
  db: D1DatabaseLike,
  outboxId: string,
  fetchImpl: typeof fetch = fetch
): Promise<SupportEmailStatus> {
  const now = new Date();
  const nowIso = now.toISOString();
  const automaticRetryWindowMs = 23 * 60 * 60 * 1000; // Resend retains idempotency keys for 24 hours.
  const previousAttempt = await db.prepare(
    'SELECT status,updated_at,last_error_code,lease_until FROM support_email_outbox WHERE id=?1 LIMIT 1'
  ).bind(outboxId).first<{status:string;updated_at:string;last_error_code:string|null;lease_until:string|null}>();
  if (!previousAttempt) return 'not_available';
  if (previousAttempt.status === 'failed' && previousAttempt.last_error_code === 'idempotency_window_expired') {
    return 'failed';
  }
  const lastAttemptAt = Date.parse(previousAttempt.updated_at);
  const leaseUntilAt = previousAttempt.lease_until ? Date.parse(previousAttempt.lease_until) : 0;
  if (previousAttempt.status === 'processing' && Number.isFinite(leaseUntilAt) && leaseUntilAt > now.getTime()) {
    return 'pending';
  }
  const ambiguousPreviousAttempt =
    previousAttempt.status === 'processing' ||
    (previousAttempt.status === 'failed' && (
      previousAttempt.last_error_code === 'provider_network_failure' ||
      /^provider_http_5\d{2}$/.test(previousAttempt.last_error_code || '')
    ));
  const retryWindowExpired = !Number.isFinite(lastAttemptAt) ||
    now.getTime() - lastAttemptAt >= automaticRetryWindowMs;
  if (ambiguousPreviousAttempt && retryWindowExpired) {
    await db.prepare(
      `UPDATE support_email_outbox
          SET status='failed',lease_until=NULL,last_error_code='idempotency_window_expired',updated_at=?1
        WHERE id=?2 AND status IN ('processing','failed')`
    ).bind(nowIso,outboxId).run();
    return 'failed';
  }
  const leaseUntil = new Date(now.getTime() + 120_000).toISOString();
  const claimed = await db.prepare(
    `UPDATE support_email_outbox
       SET status='processing', attempt_count=attempt_count+1, lease_until=?1,
           last_error_code=NULL, updated_at=?2
     WHERE id=?3 AND status!='sent'
       AND (status!='processing' OR lease_until IS NULL OR lease_until<=?2)`
  ).bind(leaseUntil, nowIso, outboxId).run();
  if (Number(claimed.meta?.changes ?? 0) !== 1) {
    const current = await db.prepare('SELECT status FROM support_email_outbox WHERE id=?1')
      .bind(outboxId).first<{ status: string }>();
    if (current?.status === 'sent') return 'sent';
    if (current?.status === 'processing' || current?.status === 'pending') return 'pending';
    return current ? 'failed' : 'not_available';
  }

  const record = await db.prepare(
    `SELECT o.id,o.event_key,o.event_type,o.ticket_id,o.recipient_email,o.status,o.attempt_count,
            t.subject,o.ticket_status_snapshot AS ticket_status
       FROM support_email_outbox o
       JOIN student_support_tickets t ON t.id=o.ticket_id
      WHERE o.id=?1 LIMIT 1`
  ).bind(outboxId).first<OutboxRecord>();

  if (!record) {
    await db.prepare(
      `UPDATE support_email_outbox SET status='failed',lease_until=NULL,last_error_code='outbox_record_missing',updated_at=?1
        WHERE id=?2 AND status='processing'`
    ).bind(new Date().toISOString(),outboxId).run();
    return 'not_available';
  }

  const apiKey = readEnvVar('RESEND_API_KEY');
  const from = readEnvVar('CONTACT_FROM_EMAIL');
  if (!apiKey || !from) {
    await db.prepare(
      `UPDATE support_email_outbox
          SET status='failed', lease_until=NULL, last_error_code='email_configuration_missing', updated_at=?1
        WHERE id=?2 AND status='processing'`
    ).bind(new Date().toISOString(), outboxId).run();
    return 'failed';
  }

  const template = getEmailTemplate(record);
  try {
    const response = await fetchImpl('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `nebnotes-support/${record.event_key}`,
      },
      body: JSON.stringify({
        from,
        to: [record.recipient_email],
        subject: template.subject,
        text: template.text,
        html: template.html,
      }),
    });
    const payload = await response.json().catch(() => ({})) as { id?: unknown };
    if (!response.ok) {
      await db.prepare(
        `UPDATE support_email_outbox
            SET status='failed', lease_until=NULL, last_error_code=?1, updated_at=?2
          WHERE id=?3 AND status='processing'`
      ).bind(`provider_http_${response.status}`, new Date().toISOString(), outboxId).run();
      return 'failed';
    }
    const providerId = typeof payload.id === 'string' ? payload.id.slice(0, 128) : null;
    await db.prepare(
      `UPDATE support_email_outbox
          SET status='sent', lease_until=NULL, provider_message_id=?1,
              last_error_code=NULL, sent_at=?2, updated_at=?2
        WHERE id=?3 AND status='processing'`
    ).bind(providerId, new Date().toISOString(), outboxId).run();
    return 'sent';
  } catch {
    await db.prepare(
      `UPDATE support_email_outbox
          SET status='failed', lease_until=NULL, last_error_code='provider_network_failure', updated_at=?1
        WHERE id=?2 AND status='processing'`
    ).bind(new Date().toISOString(), outboxId).run();
    return 'failed';
  }
}

export async function deliverSupportEmailsForTicket(
  db: D1DatabaseLike,
  ticketId: string,
  fetchImpl: typeof fetch = fetch
): Promise<SupportEmailStatus[]> {
  const rows = await db.prepare(
    `SELECT id FROM support_email_outbox
      WHERE ticket_id=?1 AND (status IN ('pending','failed') OR (status='processing' AND (lease_until IS NULL OR lease_until<=?2)))
      ORDER BY created_at ASC LIMIT 10`
  ).bind(ticketId, new Date().toISOString()).all<{ id: string }>();
  const statuses: SupportEmailStatus[] = [];
  for (const row of rows.results || []) {
    statuses.push(await deliverSupportEmail(db, row.id, fetchImpl));
  }
  return statuses;
}
