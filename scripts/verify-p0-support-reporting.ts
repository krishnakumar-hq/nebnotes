import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { NextRequest } from 'next/server';
import { POST as contactPost } from '../web/app/api/contact/route';
import type { D1DatabaseLike, D1PreparedStatementLike } from '../web/lib/analytics/types';

function createD1(sqlite: DatabaseSync): D1DatabaseLike {
  const prepare = (query: string, values: unknown[] = []): D1PreparedStatementLike => ({
    bind(...bound: unknown[]) {
      return prepare(query, bound);
    },
    async first<T = Record<string, unknown>>() {
      return (sqlite.prepare(query).get(...(values as never[])) as T | undefined) ?? null;
    },
    async run() {
      const result = sqlite.prepare(query).run(...(values as never[]));
      return { success: true, meta: { changes: Number(result.changes) } };
    },
    async all<T = Record<string, unknown>>() {
      return {
        success: true,
        results: sqlite.prepare(query).all(...(values as never[])) as T[],
      };
    },
  });

  return {
    prepare(query: string) {
      return prepare(query);
    },
    async batch(statements: D1PreparedStatementLike[]) {
      const results = [];
      for (const statement of statements) results.push(await statement.run());
      return results;
    },
  };
}

async function main() {
  const supportCreateIdempotencyKey = ['82e00ab4', 'b87e', '49f0', '9cc7', 'f745df551901'].join('-');
  const dashboardSource = readFileSync('web/app/dashboard/DashboardClient.tsx', 'utf8');
  const reportSource = readFileSync('web/components/StudentIssueReport.tsx', 'utf8');
  const contactSource = readFileSync('web/app/api/contact/route.ts', 'utf8');
  assert.match(dashboardSource, /<StudentIssueReport/, 'the authenticated student dashboard exposes the report workflow');
  assert.match(contactSource, /verifyFirebaseIdToken/, 'authenticated reports still verify the Firebase identity');
  assert.match(contactSource, /deriveStudentKey/, 'authenticated reports are linked to the pseudonymous student reference');
  assert.doesNotMatch(contactSource, /verifyActiveStudentAccount/, 'suspended students retain access to the support/appeal channel');
  assert.match(reportSource, /fetch\('\/api\/contact'/, 'student reports submit to the central support endpoint');
  assert.match(reportSource, /Authorization: `Bearer \$\{idToken\}`/, 'student reports include the Firebase identity token');
  assert.match(reportSource, /TurnstileWidget action="contact"/, 'student reports require the contact security challenge');
  assert.match(reportSource, /ticketId/, 'students receive a persistent support ticket reference');

  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec(`
    CREATE TABLE api_rate_limit_windows (
      bucket_key TEXT PRIMARY KEY NOT NULL,
      window_start_ms INTEGER NOT NULL,
      request_count INTEGER NOT NULL CHECK (request_count > 0),
      expires_at_ms INTEGER NOT NULL
    );
    CREATE TABLE student_support_tickets (
      id TEXT PRIMARY KEY,
      student_key TEXT NOT NULL,
      student_label TEXT NOT NULL,
      subject TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'general',
      priority TEXT NOT NULL DEFAULT 'normal',
      status TEXT NOT NULL DEFAULT 'open',
      assigned_to_uid TEXT,
      assigned_to_email TEXT,
      escalated_reason TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      resolved_at TEXT,
      student_email TEXT,
      create_request_key TEXT
    );
    CREATE TABLE student_support_messages (
      id TEXT PRIMARY KEY,
      ticket_id TEXT NOT NULL,
      sender_type TEXT NOT NULL,
      sender_uid TEXT,
      sender_label TEXT NOT NULL,
      body TEXT NOT NULL,
      created_at TEXT NOT NULL,
      idempotency_key TEXT,
      FOREIGN KEY (ticket_id) REFERENCES student_support_tickets(id) ON DELETE CASCADE
    );
    CREATE TABLE student_support_notifications (
      id TEXT PRIMARY KEY,
      student_key TEXT NOT NULL,
      ticket_id TEXT NOT NULL,
      event_type TEXT NOT NULL,
      title TEXT NOT NULL,
      message TEXT NOT NULL,
      read_at TEXT,
      created_at TEXT NOT NULL
    );
    CREATE TABLE support_email_outbox (
      id TEXT PRIMARY KEY,
      event_key TEXT NOT NULL UNIQUE,
      event_type TEXT NOT NULL,
      ticket_id TEXT NOT NULL,
      recipient_email TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      attempt_count INTEGER NOT NULL DEFAULT 0,
      lease_until TEXT,
      provider_message_id TEXT,
      last_error_code TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      sent_at TEXT
    );
    CREATE TABLE student_support_ticket_history (
      id TEXT PRIMARY KEY,
      ticket_id TEXT NOT NULL,
      actor_uid TEXT,
      actor_type TEXT NOT NULL,
      action TEXT NOT NULL,
      from_status TEXT,
      to_status TEXT,
      message_id TEXT,
      created_at TEXT NOT NULL
    );
    CREATE TABLE admin_notifications (
      id TEXT PRIMARY KEY,
      category TEXT NOT NULL,
      severity TEXT NOT NULL DEFAULT 'info',
      title TEXT NOT NULL,
      message TEXT NOT NULL,
      target_section TEXT,
      target_id TEXT,
      is_read INTEGER NOT NULL DEFAULT 0,
      read_at TEXT,
      created_at TEXT NOT NULL
    );
  `);

  const state = globalThis as typeof globalThis & { __MOCK_ANALYTICS_DB__?: D1DatabaseLike };
  const previousDb = state.__MOCK_ANALYTICS_DB__;
  const originalFetch = globalThis.fetch;
  const previousEnv = {
    turnstile: process.env.TURNSTILE_SECRET_KEY,
    hosts: process.env.ALLOWED_TURNSTILE_HOSTNAMES,
    appUrl: process.env.NEXT_PUBLIC_APP_URL,
    resend: process.env.RESEND_API_KEY,
    from: process.env.CONTACT_FROM_EMAIL,
  };

  process.env.TURNSTILE_SECRET_KEY = 'isolated-test-turnstile-secret';
  process.env.ALLOWED_TURNSTILE_HOSTNAMES = 'localhost';
  process.env.NEXT_PUBLIC_APP_URL = 'http://localhost:3000';
  delete process.env.RESEND_API_KEY;
  state.__MOCK_ANALYTICS_DB__ = createD1(sqlite);

  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = input instanceof Request ? new URL(input.url) : new URL(input.toString());
    if (url.hostname === 'challenges.cloudflare.com' && url.pathname.endsWith('/siteverify')) {
      return Response.json({ success: true, hostname: 'localhost', action: 'contact' });
    }
    throw new Error(`Unexpected external request in isolated support-report test: ${url.hostname}`);
  }) as typeof fetch;

  try {
    const response = await contactPost(new NextRequest('http://localhost:3000/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-forwarded-for': '198.51.100.25',
      },
      body: JSON.stringify({
        name: 'Test Student',
        email: 'student@example.test',
        feedbackType: 'Technical issue',
        subject: 'A lesson page does not open',
        message: 'The Grade 12 Physics lesson page shows an error when I open it.',
        wantsResponse: true,
        idempotencyKey: supportCreateIdempotencyKey,
        turnstileToken: 'isolated-test-challenge-token',
      }),
    }));

    assert.equal(response.status, 201, 'accepted feedback is acknowledged only after D1 persistence succeeds');
    const result = await response.json() as {
      success?: boolean;
      ticketId?: string;
      notificationEmailSent?: boolean;
    };
    assert.equal(result.success, true);
    assert.match(result.ticketId || '', /^tkt_[a-f0-9]{32}$/);
    assert.equal(result.notificationEmailSent, false, 'email provider is optional and not required for report delivery');

    const ticket = sqlite.prepare('SELECT * FROM student_support_tickets WHERE id=?1').get(result.ticketId) as Record<string, unknown> | undefined;
    assert.ok(ticket, 'the report is persisted as an Admin Support Centre ticket');
    assert.equal(ticket?.status, 'open');
    assert.equal(ticket?.category, 'technical_issue');
    assert.equal(ticket?.student_label, 'Test Student');
    assert.match(String(ticket?.student_key), /^guest_[a-f0-9]{32}$/);

    const messages = sqlite.prepare('SELECT * FROM student_support_messages WHERE ticket_id=?1').all(result.ticketId) as Array<Record<string, unknown>>;
    assert.equal(messages.length, 1);
    assert.equal(messages[0].sender_type, 'student');
    assert.equal(messages[0].body, 'The Grade 12 Physics lesson page shows an error when I open it.');
    assert.equal(messages[0].sender_uid, null);
    assert.equal(sqlite.prepare('SELECT COUNT(*) AS count FROM student_support_ticket_history WHERE ticket_id=?1').get(result.ticketId)?.count, 1);
    assert.equal(sqlite.prepare('SELECT COUNT(*) AS count FROM student_support_notifications WHERE ticket_id=?1').get(result.ticketId)?.count, 0, 'guest reports do not create inaccessible student in-app notifications');

    const notification = sqlite.prepare('SELECT * FROM admin_notifications WHERE target_id=?1').get(result.ticketId) as Record<string, unknown> | undefined;
    assert.ok(notification, 'a new central Admin notification is created for the report');
    assert.equal(notification?.category, 'support');
    assert.equal(notification?.severity, 'warning');
    assert.equal(notification?.target_section, 'students');
    assert.equal(notification?.is_read, 0);
    const repeatedResponse = await contactPost(new NextRequest('http://localhost:3000/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '198.51.100.25' },
      body: JSON.stringify({
        name: 'Test Student', email: 'student@example.test', feedbackType: 'Technical issue',
        subject: 'A lesson page does not open',
        message: 'The Grade 12 Physics lesson page shows an error when I open it.',
        wantsResponse: true, idempotencyKey: supportCreateIdempotencyKey,
        turnstileToken: 'isolated-test-challenge-token',
      }),
    }));
    assert.equal(repeatedResponse.status, 201, 'a repeated creation request with the same key is safe');
    assert.equal((await repeatedResponse.json()).ticketId, result.ticketId);
    assert.equal((sqlite.prepare('SELECT COUNT(*) AS count FROM student_support_tickets').get() as {count:number}).count, 1);
    assert.equal((sqlite.prepare('SELECT COUNT(*) AS count FROM student_support_messages').get() as {count:number}).count, 1);
    assert.equal((sqlite.prepare('SELECT COUNT(*) AS count FROM admin_notifications').get() as {count:number}).count, 1);
    assert.ok(!String(notification?.message).includes('student@example.test'), 'the Admin notification does not expose the submitter email');
    assert.ok(!String(notification?.message).includes('shows an error'), 'the notification contains a pointer, not the full private report text');

    console.log('PASS: contact submissions persist idempotently with one initial message/history event; guest submissions do not create inaccessible student alerts, and Resend remains optional.');
  } finally {
    globalThis.fetch = originalFetch;
    if (previousDb) state.__MOCK_ANALYTICS_DB__ = previousDb;
    else delete state.__MOCK_ANALYTICS_DB__;
    if (previousEnv.turnstile === undefined) delete process.env.TURNSTILE_SECRET_KEY;
    else process.env.TURNSTILE_SECRET_KEY = previousEnv.turnstile;
    if (previousEnv.hosts === undefined) delete process.env.ALLOWED_TURNSTILE_HOSTNAMES;
    else process.env.ALLOWED_TURNSTILE_HOSTNAMES = previousEnv.hosts;
    if (previousEnv.appUrl === undefined) delete process.env.NEXT_PUBLIC_APP_URL;
    else process.env.NEXT_PUBLIC_APP_URL = previousEnv.appUrl;
    if (previousEnv.resend === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = previousEnv.resend;
    if (previousEnv.from === undefined) delete process.env.CONTACT_FROM_EMAIL;
    else process.env.CONTACT_FROM_EMAIL = previousEnv.from;
    sqlite.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
