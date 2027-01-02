import assert from 'node:assert/strict';
import { NextRequest } from 'next/server';
import { POST as recordAdminAuthEvent } from '../web/app/api/admin/auth-events/route';

async function main() {
  const globals = globalThis as unknown as Record<string, unknown>;
  const previousDb = globals.__MOCK_ANALYTICS_DB__;
  const previousPepper = process.env.ANALYTICS_PSEUDONYM_PEPPER;
  process.env.ANALYTICS_PSEUDONYM_PEPPER = 'unit-test-pepper-not-production-secret';
  const writes: Array<{ sql: string; values: unknown[] }> = [];
  globals.__MOCK_ANALYTICS_DB__ = {
    prepare(sql: string) {
      const statement = {
        values: [] as unknown[],
        bind(...values: unknown[]) { this.values = values; return this; },
        async first() { return { request_count: 1 }; },
        async all() { return { success: true, results: [] }; },
        async run() { writes.push({ sql, values: this.values }); return { success: true, meta: { changes: 1 } }; },
      };
      return statement;
    },
    async batch() { return []; },
  };
  try {
    const response = await recordAdminAuthEvent(new NextRequest('https://nebnotes.pages.dev/api/admin/auth-events', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '198.51.100.42' },
      body: JSON.stringify({ event: 'submission', email: 'owner@example.test' }),
    }));
    assert.equal(response.status, 200);
    const auditWrite = writes.find((write) => write.sql.includes('INSERT INTO admin_auth_events'));
    assert.ok(auditWrite, 'authentication event is written to D1');
    assert.equal(auditWrite.values[1], 'submission');
    assert.equal(typeof auditWrite.values[2], 'string');
    assert.equal((auditWrite.values[2] as string).length, 64);
    assert.notEqual(auditWrite.values[2], 'owner@example.test');
    assert.equal(auditWrite.values[3], null);
    assert.equal(auditWrite.values[4], 0, 'anonymous identity stays explicitly untrusted');
    assert.equal(typeof auditWrite.values[5], 'string');
    assert.equal((auditWrite.values[5] as string).length, 64);
    assert.notEqual(auditWrite.values[5], '198.51.100.42');
    assert.equal(JSON.stringify(auditWrite.values).includes('owner@example.test'), false);
    assert.equal(JSON.stringify(auditWrite.values).includes('198.51.100.42'), false);
    const failureWritesBefore = writes.filter((write) => write.sql.includes('admin-login-failure')).length;
    const reportedFailure = await recordAdminAuthEvent(new NextRequest('https://nebnotes.pages.dev/api/admin/auth-events', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '198.51.100.42' },
      body: JSON.stringify({ event: 'reported_failure', email: 'owner@example.test' }),
    }));
    assert.equal(reportedFailure.status, 200);
    assert.equal(writes.filter((write) => write.sql.includes('admin-login-failure')).length, failureWritesBefore,
      'client-reported Firebase failures are audit telemetry and cannot create spoofable account lockouts');
    console.log('PASS: Admin login submissions and client-reported failures store hashed telemetry without spoofable account lockouts');
  } finally {
    globals.__MOCK_ANALYTICS_DB__ = previousDb;
    if (previousPepper === undefined) delete process.env.ANALYTICS_PSEUDONYM_PEPPER;
    else process.env.ANALYTICS_PSEUDONYM_PEPPER = previousPepper;
  }
}

void main().catch((error) => { console.error(error); process.exitCode = 1; });
