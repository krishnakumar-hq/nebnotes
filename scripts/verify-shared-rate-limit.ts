import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import type { D1DatabaseLike, D1PreparedStatementLike } from '../web/lib/analytics/types';
import { checkSharedRateLimit, getSharedRateLimitStatus, clearSharedRateLimitBucket } from '../web/lib/sharedRateLimit';

function createD1Adapter(sqlite: DatabaseSync): D1DatabaseLike {
  const makeStatement = (query: string, values: unknown[] = []): D1PreparedStatementLike => ({
    bind(...boundValues: unknown[]) {
      return makeStatement(query, boundValues);
    },
    async first<T = Record<string, unknown>>(columnName?: string): Promise<T | null> {
      const row = sqlite.prepare(query).get(...(values as any[])) as Record<string, unknown> | undefined;
      if (!row) return null;
      return (columnName ? row[columnName] : row) as T;
    },
    async run() {
      const result = sqlite.prepare(query).run(...(values as any[]));
      return { success: true, meta: { changes: Number(result.changes) } };
    },
    async all<T = Record<string, unknown>>() {
      const rows = sqlite.prepare(query).all(...(values as any[])) as T[];
      return { success: true, results: rows, meta: {} };
    },
  });

  return {
    prepare(query: string) {
      return makeStatement(query);
    },
    async batch(statements: D1PreparedStatementLike[]) {
      const results = [];
      for (const statement of statements) {
        results.push(await statement.run());
      }
      return results;
    },
  };
}

async function runTests() {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'neb-rate-limit-'));
  const firstSqlite = new DatabaseSync(path.join(tempDir, 'analytics.sqlite'));
  const secondSqlite = new DatabaseSync(path.join(tempDir, 'analytics.sqlite'));
  const unmigratedSqlite = new DatabaseSync(path.join(tempDir, 'unmigrated.sqlite'));
  const migration = fs.readFileSync(path.resolve('migrations/0003_shared_rate_limits.sql'), 'utf8');
  firstSqlite.exec(migration);

  const firstDb = createD1Adapter(firstSqlite);
  const secondDb = createD1Adapter(secondSqlite);
  const unmigratedDb = createD1Adapter(unmigratedSqlite);
  const globalState = globalThis as unknown as Record<string, unknown>;

  try {
    const requests = Array.from({ length: 8 }, (_, index) => {
      globalState.__MOCK_ANALYTICS_DB__ = index % 2 === 0 ? firstDb : secondDb;
      return checkSharedRateLimit({
        scope: 'solver-test',
        identity: '203.0.113.8',
        limit: 5,
        windowMs: 60_000,
        now: 1_000,
      });
    });
    const decisions = await Promise.all(requests);

    assert.equal(decisions.filter((decision) => decision.allowed).length, 5);
    assert.equal(decisions.filter((decision) => !decision.allowed).length, 3);
    assert.equal(decisions.find((decision) => !decision.allowed)?.retryAfterSeconds, 59);

    globalState.__MOCK_ANALYTICS_DB__ = firstDb;
    const nextWindow = await checkSharedRateLimit({
      scope: 'solver-test',
      identity: '203.0.113.8',
      limit: 5,
      windowMs: 60_000,
      now: 60_000,
    });
    const separateScope = await checkSharedRateLimit({
      scope: 'contact-test',
      identity: '203.0.113.8',
      limit: 5,
      windowMs: 60_000,
      now: 1_000,
    });
    assert.equal(nextWindow.allowed, true);
    assert.equal(separateScope.allowed, true);

    // Authentication failure counters are read without incrementing and can
    // be cleared after successful Firebase reauthentication.
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const failure = await checkSharedRateLimit({
        scope: 'reauth-failure-test',
        identity: 'primary-admin:203.0.113.25',
        limit: 5,
        windowMs: 15 * 60_000,
        now: 1_000,
      });
      assert.equal(failure.allowed, true, 'the first five failed attempts should be counted');
    }
    const blockedStatus = await getSharedRateLimitStatus({
      scope: 'reauth-failure-test',
      identity: 'primary-admin:203.0.113.25',
      limit: 5,
      windowMs: 15 * 60_000,
      now: 1_001,
    });
    assert.equal(blockedStatus.allowed, false, 'the sixth attempt must be blocked after five failures');
    assert.equal(blockedStatus.requestCount, 5);
    await clearSharedRateLimitBucket('reauth-failure-test', 'primary-admin:203.0.113.25');
    const resetStatus = await getSharedRateLimitStatus({
      scope: 'reauth-failure-test',
      identity: 'primary-admin:203.0.113.25',
      limit: 5,
      windowMs: 15 * 60_000,
      now: 1_002,
    });
    assert.equal(resetStatus.allowed, true, 'successful reauthentication should clear the failure bucket');
    assert.equal(resetStatus.requestCount, 0);

    const storedKeys = firstSqlite
      .prepare('SELECT bucket_key FROM api_rate_limit_windows')
      .all() as Array<{ bucket_key: string }>;
    assert.ok(storedKeys.every(({ bucket_key }) => /^[a-f0-9]{64}$/.test(bucket_key)));

    firstSqlite
      .prepare(
        'INSERT INTO api_rate_limit_windows (bucket_key, window_start_ms, request_count, expires_at_ms) VALUES (?1, 0, 1, 0)'
      )
      .run('expired-test-row');
    for (let index = 0; index < 600; index += 1) {
      await checkSharedRateLimit({
        scope: 'cleanup-test',
        identity: '203.0.113.9',
        limit: 1_000,
        windowMs: 60_000,
        now: 120_000,
      });
    }
    const expiredRow = firstSqlite
      .prepare('SELECT bucket_key FROM api_rate_limit_windows WHERE bucket_key = ?1')
      .get('expired-test-row');
    assert.equal(expiredRow, undefined);

    delete globalState.__MOCK_ANALYTICS_DB__;
    await assert.rejects(
      () =>
        checkSharedRateLimit({
          scope: 'missing-db-test',
          identity: '203.0.113.10',
          limit: 1,
          windowMs: 60_000,
        }),
      /ANALYTICS_DB binding is unavailable/
    );

    globalState.__MOCK_ANALYTICS_DB__ = unmigratedDb;
    await assert.rejects(
      () =>
        checkSharedRateLimit({
          scope: 'missing-migration-test',
          identity: '203.0.113.10',
          limit: 1,
          windowMs: 60_000,
        }),
      /no such table: api_rate_limit_windows/
    );

    console.log('PASS: shared rate limits use isolated SQLite, reject concurrent over-limit requests, reset windows, clean expired records, and fail closed without D1 or migration 0003.');
  } finally {
    delete globalState.__MOCK_ANALYTICS_DB__;
    firstSqlite.close();
    secondSqlite.close();
    unmigratedSqlite.close();
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

runTests().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
