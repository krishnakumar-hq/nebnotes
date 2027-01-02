import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import type { D1DatabaseLike, D1PreparedStatementLike } from '../web/lib/analytics/types';
import { deliverSupportEmail, deliverSupportEmailsForTicket } from '../web/lib/supportEmail';

function createD1(sqlite: DatabaseSync): D1DatabaseLike {
  const prepare = (query: string, values: unknown[] = []): D1PreparedStatementLike => ({
    bind(...bound: unknown[]) { return prepare(query, bound); },
    async first<T = Record<string, unknown>>() {
      return (sqlite.prepare(query).get(...(values as never[])) as T | undefined) ?? null;
    },
    async run() {
      const result = sqlite.prepare(query).run(...(values as never[]));
      return { success: true, meta: { changes: Number(result.changes) } };
    },
    async all<T = Record<string, unknown>>() {
      return { success: true, results: sqlite.prepare(query).all(...(values as never[])) as T[] };
    },
  });
  return {
    prepare(query: string) { return prepare(query); },
    async batch(statements: D1PreparedStatementLike[]) {
      const results = [];
      sqlite.exec('BEGIN');
      try {
        for (const statement of statements) results.push(await statement.run());
        sqlite.exec('COMMIT');
        return results;
      } catch (error) {
        sqlite.exec('ROLLBACK');
        throw error;
      }
    },
  };
}

async function main() {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec('PRAGMA foreign_keys=ON');
  sqlite.exec(`
    CREATE TABLE student_support_tickets (
      id TEXT PRIMARY KEY, student_key TEXT NOT NULL, student_label TEXT NOT NULL,
      subject TEXT NOT NULL, category TEXT NOT NULL, priority TEXT NOT NULL, status TEXT NOT NULL,
      assigned_to_uid TEXT, assigned_to_email TEXT, escalated_reason TEXT,
      created_at TEXT NOT NULL, updated_at TEXT NOT NULL, resolved_at TEXT
    );
    CREATE TABLE student_support_messages (
      id TEXT PRIMARY KEY, ticket_id TEXT NOT NULL, sender_type TEXT NOT NULL,
      sender_uid TEXT, sender_label TEXT NOT NULL, body TEXT NOT NULL, created_at TEXT NOT NULL,
      FOREIGN KEY (ticket_id) REFERENCES student_support_tickets(id)
    );
  `);
  const migration = readFileSync(new URL('../migrations/0020_student_support_reliability.sql', import.meta.url), 'utf8');

  const adminSupportRoute = readFileSync(new URL('../web/app/api/admin/support-tickets/route.ts', import.meta.url), 'utf8');
  const adminSupportUi = readFileSync(new URL('../web/components/admin/StudentSupportCentre.tsx', import.meta.url), 'utf8');
  const studentEmailRegexSources = [...adminSupportRoute.matchAll(/ticket\\.student_email && (\\/.*?\\/)\\.test/g)];
  assert.equal(studentEmailRegexSources.length, 2, 'staff reply and resolution each validate the stored verified student email');
  for (const match of studentEmailRegexSources) {
    const regexLiteral = match[1];
    const closingSlash = regexLiteral.lastIndexOf('/');
    const emailPattern = new RegExp(regexLiteral.slice(1, closingSlash), regexLiteral.slice(closingSlash + 1));
    assert.equal(emailPattern.test('student@example.test'), true, 'a normal email address is accepted');
    assert.equal(emailPattern.test('not-an-email'), false, 'an invalid email address is rejected');
  }

  sqlite.exec(migration);

  const contactRoute = readFileSync(new URL('../web/app/api/contact/route.ts', import.meta.url), 'utf8');
  const studentSupportRoute = readFileSync(new URL('../web/app/api/student/support-tickets/route.ts', import.meta.url), 'utf8');
  const adminSupportRoute = readFileSync(new URL('../web/app/api/admin/support-tickets/route.ts', import.meta.url), 'utf8');
  const studentDirectoryRoute = readFileSync(new URL('../web/app/api/admin/students/route.ts', import.meta.url), 'utf8');

  assert.match(contactRoute, /identity\.emailVerified/);
  assert.match(contactRoute, /verifiedStudentEmail/);
  assert.match(contactRoute, /INSERT OR IGNORE INTO support_email_outbox/);
  assert.match(contactRoute, /ticket_status_snapshot/);
  assert.match(studentSupportRoute, /WHERE t\.student_key=\?1/);
  assert.match(studentSupportRoute, /auth\.studentKey/);
  assert.match(studentSupportRoute, /student_support_ticket_history/);
  assert.doesNotMatch(studentSupportRoute, /ORDER BY t\.updated_at DESC LIMIT 50/, 'student ticket list does not hide older tickets');
  assert.doesNotMatch(studentSupportRoute, /ORDER BY created_at ASC LIMIT 500/, 'student conversations and history are not truncated');
  assert.doesNotMatch(adminSupportRoute, /ORDER BY created_at ASC LIMIT 500/, 'admin conversations and history are not truncated');
  assert.match(studentSupportRoute, /idempotencyKey/);
  assert.match(studentSupportRoute, /action === 'reopen'/);
  assert.match(adminSupportRoute, /primaryOwnerOnly: true/);
  assert.match(adminSupportRoute, /requireReauthProof: true/);
  assert.match(adminSupportRoute, /A student-visible resolution message/);
  assert.match(adminSupportRoute, /existingResolutionHistory/);
  assert.match(adminSupportRoute, /existing\.sender_type !== 'admin'/);
  assert.match(adminSupportRoute, /resolutionHistory/);
  assert.match(studentSupportRoute, /existingReply\.sender_type !== 'student'/);
  assert.match(studentSupportRoute, /persistedReply\.sender_uid !== auth\.uid/);
  assert.match(adminSupportRoute, /resolution message and status could not be confirmed together/);
  assert.match(adminSupportRoute, /INSERT OR IGNORE INTO support_email_outbox/);
  assert.match(adminSupportRoute, /ticket_status_snapshot/);
  assert.match(adminSupportRoute, /student_support_notifications/);
  assert.match(adminSupportRoute, /AS email_error_code/);
  assert.match(adminSupportUi, /idempotency_window_expired/);
  assert.match(adminSupportUi, /Manual review/);
  const studentEmailGuards = adminSupportRoute.split('\n').filter((line) =>
    line.includes('ticket.student_email && ') && line.includes('.test(ticket.student_email)')
  );
  assert.equal(studentEmailGuards.length, 2, 'staff replies and resolutions each validate the stored verified student email');
  for (const line of studentEmailGuards) {
    const patternStart = line.indexOf('&& ') + 3;
    const patternEnd = line.indexOf('.test(ticket.student_email)', patternStart);
    const literal = line.slice(patternStart, patternEnd);
    assert.ok(literal.startsWith('/'), 'email validation must use a regular expression');
    const closingSlash = literal.lastIndexOf('/');
    const emailPattern = new RegExp(literal.slice(1, closingSlash), literal.slice(closingSlash + 1));
    assert.equal(emailPattern.test('student@example.test'), true, 'a normal email address is accepted');
    assert.equal(emailPattern.test('not-an-email'), false, 'an invalid email address is rejected');
  }

  const directoryGet = studentDirectoryRoute.slice(
    studentDirectoryRoute.indexOf('export async function GET'),
    studentDirectoryRoute.indexOf('export async function POST')
  );
  assert.doesNotMatch(directoryGet, /setFirebaseStudentAccountStatus|listFirebaseStudentAccounts|UPDATE analytics_users/i,
    'directory GET is read-only and cannot reconcile or reactivate accounts');

  const accountStatusRoute = studentDirectoryRoute.slice(studentDirectoryRoute.indexOf('if (accountStatusAction)'));
  const activationStart = accountStatusRoute.indexOf("if (desiredStatus === 'active')");
  const activationEnd = accountStatusRoute.indexOf('} else {', activationStart);
  const activationBlock = accountStatusRoute.slice(activationStart, activationEnd);
  const deactivationBlock = accountStatusRoute.slice(activationEnd);
  assert.ok(activationBlock.indexOf('await syncD1();') < activationBlock.indexOf('await syncFirestore();'),
    'reactivation leaves the Firestore rule restrictive until D1 is active');
  assert.ok(deactivationBlock.indexOf('await syncFirestore();') < deactivationBlock.indexOf('await syncD1();'),
    'deactivation restricts Firestore before D1');
  const db = createD1(sqlite);
  const oldKey = process.env.RESEND_API_KEY;
  const oldFrom = process.env.CONTACT_FROM_EMAIL;
  process.env.RESEND_API_KEY = 're_test_only_not_a_real_secret';
  process.env.CONTACT_FROM_EMAIL = 'NEB Notes Nepal <support@example.test>';
  const now = new Date().toISOString();

  function seedTicket(id: string, status = 'open') {
    sqlite.prepare(`INSERT INTO student_support_tickets(
      id,student_key,student_label,subject,category,priority,status,created_at,updated_at
    ) VALUES(?,?,'Test student','Test subject','technical_issue','normal',?,?,?)`)
      .run(id,`student_${id}`,status,now,now);
  }
  function seedOutbox(id: string, eventKey: string, ticketId: string, status = 'pending', leaseUntil: string | null = null) {
    sqlite.prepare(`INSERT INTO support_email_outbox(
      id,event_key,event_type,ticket_id,recipient_email,ticket_status_snapshot,status,attempt_count,lease_until,created_at,updated_at
    ) VALUES(?,?,'ticket_created',?,'student@example.test','open',?,0,?,?,?)`)
      .run(id,eventKey,ticketId,status,leaseUntil,now,now);
  }

  try {
    seedTicket('ticket-accepted');
    seedOutbox('outbox-accepted','ticket-created/ticket-accepted','ticket-accepted');
    let providerCalls = 0;
    let sentHeaders: Headers | null = null;
    let sentBody: Record<string, unknown> | null = null;
    assert.equal(await deliverSupportEmail(db,'outbox-accepted',async (_input,init) => {
      providerCalls += 1;
      sentHeaders = new Headers(init?.headers);
      sentBody = JSON.parse(String(init?.body || '{}')) as Record<string, unknown>;
      return Response.json({id:'email_accepted_001'});
    }),'sent');
    assert.equal(sentHeaders?.get('Idempotency-Key'),'nebnotes-support/ticket-created/ticket-accepted');
    assert.equal(sentBody?.from,'NEB Notes Nepal <support@example.test>');
    assert.deepEqual(sentBody?.to,['student@example.test']);
    assert.match(String(sentBody?.html),/NEB Notes Nepal/);
    assert.equal(sqlite.prepare('SELECT status FROM support_email_outbox WHERE id=?').get('outbox-accepted')?.status,'sent');
    assert.equal(sqlite.prepare('SELECT provider_message_id FROM support_email_outbox WHERE id=?').get('outbox-accepted')?.provider_message_id,'email_accepted_001');
    assert.equal(await deliverSupportEmail(db,'outbox-accepted',async () => { providerCalls += 1; return Response.json({id:'duplicate'}); }),'sent');
    assert.equal(providerCalls,1,'provider acceptance is not sent a second time after retry');

    seedTicket('ticket-retry');
    seedOutbox('outbox-retry','staff-reply/ticket-retry/msg-1','ticket-retry');
    assert.equal(await deliverSupportEmail(db,'outbox-retry',async () => new Response('provider rejected',{status:422})),'failed');
    assert.equal(sqlite.prepare('SELECT last_error_code FROM support_email_outbox WHERE id=?').get('outbox-retry')?.last_error_code,'provider_http_422');
    let retryKey = '';
    sqlite.prepare("UPDATE student_support_tickets SET status='resolved' WHERE id='ticket-retry'").run();
    let retryStatusText = '';
    assert.equal(await deliverSupportEmail(db,'outbox-retry',async (_input,init) => {
      retryKey = new Headers(init?.headers).get('Idempotency-Key') || '';
      retryStatusText = String((JSON.parse(String(init?.body || '{}')) as {text?:string}).text || '');
      return Response.json({id:'email_retry_001'});
    }),'sent');
    assert.equal(retryKey,'nebnotes-support/staff-reply/ticket-retry/msg-1');
    assert.match(retryStatusText,/Current status: open/,
      'retry payload keeps the immutable status captured when the outbox event was created');

    seedTicket('ticket-network');
    seedOutbox('outbox-network','staff-reply/ticket-network/msg-2','ticket-network');
    assert.equal(await deliverSupportEmail(db,'outbox-network',async () => { throw new Error('network offline'); }),'failed');
    assert.equal(sqlite.prepare('SELECT last_error_code FROM support_email_outbox WHERE id=?').get('outbox-network')?.last_error_code,'provider_network_failure');

    seedTicket('ticket-config');
    seedOutbox('outbox-config','ticket-created/ticket-config','ticket-config');
    delete process.env.RESEND_API_KEY;
    let callsWithoutConfig = 0;
    assert.equal(await deliverSupportEmail(db,'outbox-config',async () => { callsWithoutConfig += 1; return Response.json({id:'not-sent'}); }),'failed');
    assert.equal(callsWithoutConfig,0);
    assert.equal(sqlite.prepare('SELECT last_error_code FROM support_email_outbox WHERE id=?').get('outbox-config')?.last_error_code,'email_configuration_missing');

    process.env.RESEND_API_KEY = 're_test_only_not_a_real_secret';
    seedTicket('ticket-expired');
    seedOutbox('outbox-expired','ticket-created/ticket-expired','ticket-expired','processing','2000-01-01T00:00:00.000Z');
    assert.deepEqual(await deliverSupportEmailsForTicket(db,'ticket-expired',async () => Response.json({id:'email_expired_001'})),['sent']);

    seedTicket('ticket-ambiguous-expired');
    seedOutbox('outbox-ambiguous-expired','staff-reply/ticket-ambiguous-expired/msg-expired','ticket-ambiguous-expired','processing','2000-01-01T00:00:00.000Z');
    sqlite.prepare("UPDATE support_email_outbox SET updated_at='2000-01-01T00:00:00.000Z' WHERE id='outbox-ambiguous-expired'").run();
    let expiredAmbiguousCalls = 0;
    assert.equal(await deliverSupportEmail(db,'outbox-ambiguous-expired',async () => {
      expiredAmbiguousCalls += 1;
      return Response.json({id:'must-not-send'});
    }),'failed');
    assert.equal(expiredAmbiguousCalls,0,'an ambiguous send is not repeated after the provider idempotency window');
    assert.equal(sqlite.prepare('SELECT last_error_code FROM support_email_outbox WHERE id=?').get('outbox-ambiguous-expired')?.last_error_code,'idempotency_window_expired');
    assert.equal(await deliverSupportEmail(db,'outbox-ambiguous-expired',async () => {
      expiredAmbiguousCalls += 1;
      return Response.json({id:'must-not-send-again'});
    }),'failed');
    assert.equal(expiredAmbiguousCalls,0,'a manual-review event remains blocked from automatic resend');

    seedTicket('ticket-network-expired');
    seedOutbox('outbox-network-expired','staff-reply/ticket-network-expired/msg-expired','ticket-network-expired','failed');
    sqlite.prepare("UPDATE support_email_outbox SET last_error_code='provider_network_failure',updated_at='2000-01-01T00:00:00.000Z' WHERE id='outbox-network-expired'").run();
    let expiredNetworkCalls = 0;
    assert.equal(await deliverSupportEmail(db,'outbox-network-expired',async () => {
      expiredNetworkCalls += 1;
      return Response.json({id:'must-not-send'});
    }),'failed');
    assert.equal(expiredNetworkCalls,0,'an old ambiguous network failure requires manual reconciliation');

    seedTicket('ticket-pending-old');
    seedOutbox('outbox-pending-old','ticket-created/ticket-pending-old','ticket-pending-old','pending');
    sqlite.prepare("UPDATE support_email_outbox SET created_at='2000-01-01T00:00:00.000Z',updated_at='2000-01-01T00:00:00.000Z' WHERE id='outbox-pending-old'").run();
    assert.equal(await deliverSupportEmail(db,'outbox-pending-old',async () => Response.json({id:'email-first-send'})),'sent',
      'an old pending event with no previous provider attempt remains safe to send');

    seedTicket('ticket-missing');
    seedOutbox('outbox-missing','ticket-created/ticket-missing','ticket-missing');
    sqlite.prepare('DELETE FROM student_support_tickets WHERE id=?').run('ticket-missing');
    assert.equal(await deliverSupportEmail(db,'outbox-missing',async () => { throw new Error('must not send'); }),'not_available');

    console.log('PASS: migration 0020 and support email acceptance, failure, retry idempotency, missing configuration and expired leases are covered.');
  } finally {
    if (oldKey === undefined) delete process.env.RESEND_API_KEY; else process.env.RESEND_API_KEY = oldKey;
    if (oldFrom === undefined) delete process.env.CONTACT_FROM_EMAIL; else process.env.CONTACT_FROM_EMAIL = oldFrom;
    sqlite.close();
  }
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
