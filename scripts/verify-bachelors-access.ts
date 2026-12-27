import assert from 'node:assert/strict';
import { Buffer } from 'node:buffer';
import { DatabaseSync, type SQLInputValue, type SQLOutputValue } from 'node:sqlite';
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { GET as getResources } from '../web/app/api/bachelors/resources/route';
import { CSC115_PRACTICAL_RESOURCES } from '../shared/data/bachelors/csitCsc115Practicals';
import { filterCourseWideResources } from '../shared/data/bachelors/resourceAccessPolicy';
import { PRIMARY_SUPER_ADMIN_EMAIL, PRIMARY_SUPER_ADMIN_UID } from '../web/lib/rbacServer';
import { verifyActiveStudentAccount } from '../web/lib/firebaseServerAuth';
import { deriveStudentKey } from '../web/lib/analytics/pseudonym';
import type { D1DatabaseLike, D1PreparedStatementLike } from '../web/lib/analytics/types';
import { deleteStudentAnalyticsData } from '../web/lib/analytics/service';

const enc = (value: Uint8Array | string) => Buffer.from(value).toString('base64url');
function toSqlInputValue(value: unknown): SQLInputValue {
  if (value === null || typeof value === 'string' || typeof value === 'number' || typeof value === 'bigint') return value;
  if (typeof value === 'boolean') return Number(value);
  if (ArrayBuffer.isView(value)) return value;
  throw new TypeError('Unsupported value in local D1 test binding.');
}

class LocalD1Statement implements D1PreparedStatementLike {
  private values: SQLInputValue[] = [];

  constructor(private readonly database: DatabaseSync, private readonly query: string) {}

  bind(...values: unknown[]): D1PreparedStatementLike {
    this.values = values.map(toSqlInputValue);
    return this;
  }

  async first<T = Record<string, unknown>>(colName?: string): Promise<T | null> {
    const row = this.database.prepare(this.query).get(...this.values);
    if (!row) return null;
    return (colName ? (row as Record<string, SQLOutputValue>)[colName] ?? null : row) as T | null;
  }

  async run<T = Record<string, unknown>>(): Promise<{ success: boolean; meta?: Record<string, unknown>; results?: T[] }> {
    const result = this.database.prepare(this.query).run(...this.values);
    return { success: true, meta: { changes: Number(result.changes), last_row_id: Number(result.lastInsertRowid) } };
  }

  async all<T = Record<string, unknown>>(): Promise<{ success: boolean; results: T[] }> {
    const results = this.database.prepare(this.query).all(...this.values) as Record<string, SQLOutputValue>[];
    return { success: true, results: results as T[] };
  }
}

class LocalD1TestBinding implements D1DatabaseLike {
  private readonly database = new DatabaseSync(':memory:');

  constructor() {
    const migrationsDirectory = resolve(__dirname, '../migrations');
    const migrations = readdirSync(migrationsDirectory).filter((file) => file.endsWith('.sql')).sort();
    for (const migration of migrations) {
      this.database.exec(readFileSync(join(migrationsDirectory, migration), 'utf8'));
    }

    this.database.prepare(`
      INSERT INTO managed_bachelor_content (
        id, programme_id, curriculum_profile_id, semester_number, course_id, course_code,
        unit_id, unit_number, resource_type, title, summary, content, questions_json,
        attachments_json, blocks_json, status, created_by_uid, updated_by_uid,
        updated_by_email, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      'test-managed-csc115-unit-2',
      'bsc-csit',
      'csit-2079',
      1,
      'csit-2079-csc115',
      'CSC115',
      'unit-2',
      2,
      'notes',
      'Isolated managed Unit 2 fixture',
      'Test-only D1 record',
      'Test-only content',
      '[]',
      '[]',
      '[]',
      'published',
      'test-admin-uid',
      'test-admin-uid',
      'test-admin@example.test',
      '2026-01-01T00:00:00.000Z',
      '2026-01-01T00:00:00.000Z',
    );
  }

  prepare(query: string): D1PreparedStatementLike {
    return new LocalD1Statement(this.database, query);
  }

  async batch<T = unknown>(statements: D1PreparedStatementLike[]): Promise<Array<{ success: boolean; results?: T[]; meta?: Record<string, unknown> }>> {
    const results: Array<{ success: boolean; results?: T[]; meta?: Record<string, unknown> }> = [];
    for (const statement of statements) results.push(await statement.run<T>());
    return results;
  }

  close(): void {
    this.database.close();
  }
}

async function token(privateKey: CryptoKey, kid: string, emailVerified: boolean) {
  const now = Math.floor(Date.now() / 1000);
  const head = enc(JSON.stringify({ alg: 'RS256', kid, typ: 'JWT' }));
  const payload = enc(JSON.stringify({ aud: 'nebnotes-nepal', iss: 'https://securetoken.google.com/nebnotes-nepal', sub: PRIMARY_SUPER_ADMIN_UID, email: PRIMARY_SUPER_ADMIN_EMAIL, email_verified: emailVerified, auth_time: now, iat: now, exp: now + 3600 }));
  const signed = `${head}.${payload}`;
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', privateKey, new TextEncoder().encode(signed));
  return `${signed}.${enc(new Uint8Array(sig))}`;
}
const request = (query: string, idToken?: string) => new Request(`https://nebnotes.local/api/bachelors/resources?${query}`, { headers: idToken ? { Authorization: `Bearer ${idToken}` } : {} }) as any;

async function run() {
  const practical = CSC115_PRACTICAL_RESOURCES.find((item) => item.id === 'csit-2079-csc115-practical-lab-reports');
  assert.ok(practical);
  assert.ok(!practical.attachments?.length, 'practical records do not link to a public file attachment');
  assert.ok(!/firebasestorage\.googleapis\.com|\.pages\.dev.*\.pdf/i.test(practical.content), 'practical material is not published as a direct public PDF URL');

  const keyPair = await crypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
  const kid = 'bachelors-access-integration-test';
  const jwk = await crypto.subtle.exportKey('jwk', keyPair.publicKey);
  const originalFetch = globalThis.fetch;
  const previousFirebaseApiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY = 'test-firebase-api-key';
  const globalState = globalThis as typeof globalThis & { __MOCK_ANALYTICS_DB__?: D1DatabaseLike };
  let localD1: LocalD1TestBinding | undefined;
  let firestoreAccountStatus: string | null = null;
  globalThis.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const requestUrl = input instanceof Request ? new URL(input.url) : new URL(input.toString());
    if (
      requestUrl.protocol === 'https:' &&
      requestUrl.hostname === 'identitytoolkit.googleapis.com' &&
      requestUrl.pathname === '/v1/accounts:lookup'
    ) {
      const requestBody = JSON.parse(String(init?.body || '{}')) as { idToken?: string };
      const payloadSegment = String(requestBody.idToken || '').split('.')[1] || '';
      const payload = JSON.parse(Buffer.from(payloadSegment, 'base64url').toString('utf8')) as { sub?: string; auth_time?: number };
      return Response.json({ users: [{
        localId: payload.sub,
        validSince: String(Number(payload.auth_time) - 1),
        disabled: false,
      }] });
    }
    if (
      requestUrl.protocol === 'https:' &&
      requestUrl.hostname === 'www.googleapis.com' &&
      requestUrl.pathname === '/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'
    ) return Response.json({ keys: [{ ...jwk, kid, alg: 'RS256', use: 'sig' }] }, { headers: { 'cache-control': 'max-age=3600' } });
    if (
      requestUrl.protocol === 'https:' &&
      requestUrl.hostname === 'firestore.googleapis.com' &&
      requestUrl.pathname.startsWith('/v1/projects/') &&
      requestUrl.pathname.includes('/documents/users/')
    ) {
      if (init?.method === 'PATCH') {
        const body = JSON.parse(String(init.body || '{}')) as {
          fields?: { accountStatus?: { stringValue?: string } };
        };
        firestoreAccountStatus = body.fields?.accountStatus?.stringValue || null;
        return Response.json({ name: requestUrl.pathname });
      }
      if (!firestoreAccountStatus) return new Response(null, { status: 404 });
      return Response.json({ name: `projects/nebnotes-nepal/databases/(default)/documents/users/${requestUrl.pathname.split('/').pop()}`, fields: { accountStatus: { stringValue: firestoreAccountStatus } } });
    }
    if (
      requestUrl.protocol === 'https:' &&
      requestUrl.hostname === 'firestore.googleapis.com' &&
      requestUrl.pathname.startsWith('/v1/projects/') &&
      requestUrl.pathname.endsWith('/documents/users')
    ) return Response.json({ documents: [] });
    throw new Error(`Unexpected request: ${requestUrl.toString()}`);
  };
  const verified = await token(keyPair.privateKey, kid, true);
  const unverified = await token(keyPair.privateKey, kid, false);
  const courseId = 'csit-2079-csc115';

  delete globalState.__MOCK_ANALYTICS_DB__;
  const unavailablePublic = await getResources(request(`courseId=${courseId}`));
  assert.equal(unavailablePublic.status, 503, 'missing D1 configuration fails closed for public course reads');
  assert.equal(unavailablePublic.headers.get('cache-control'), 'no-store, no-cache, must-revalidate, private');
  const unavailableProtected = await getResources(request(`courseId=${courseId}&unitNumber=2`, verified));
  assert.equal(unavailableProtected.status, 503, 'missing D1 configuration fails closed for verified protected reads');

  localD1 = new LocalD1TestBinding();
  globalState.__MOCK_ANALYTICS_DB__ = localD1;

  // Admin suspension is enforced by the same server-side pseudonymous key
  // used by student requests. New accounts default to active; deactivated and
  // deleted accounts fail closed on protected content.
  const verifiedHeaders = new Headers({ Authorization: `Bearer ${verified}` });
  const studentStatusUrl = `https://nebnotes.local/api/bachelors/resources?courseId=${courseId}&unitNumber=2`;
  const studentKey = await deriveStudentKey(PRIMARY_SUPER_ADMIN_UID, verifiedHeaders, studentStatusUrl);
  const nowIso = new Date().toISOString();
  await localD1.prepare(
    `INSERT INTO analytics_users(student_key, account_status, created_at, updated_at)
     VALUES(?1, 'active', ?2, ?2)`
  ).bind(studentKey, nowIso).run();

  firestoreAccountStatus = 'active';
  const activeAccess = await verifyActiveStudentAccount(PRIMARY_SUPER_ADMIN_UID, verifiedHeaders, studentStatusUrl);
  assert.equal(activeAccess.authorized, true, 'active student can access protected APIs');

  // The Firebase mirror blocks direct Firestore/Storage access even when the
  // D1 API row remains active. Malformed mirror values fail closed.
  firestoreAccountStatus = 'deactivated';
  const firebaseSuspendedAccess = await verifyActiveStudentAccount(PRIMARY_SUPER_ADMIN_UID, verifiedHeaders, studentStatusUrl);
  assert.equal(firebaseSuspendedAccess.authorized, false, 'Firestore suspension also blocks authenticated API requests');
  assert.equal(firebaseSuspendedAccess.status, 403);
  firestoreAccountStatus = 'invalid_status';
  const malformedFirebaseAccess = await verifyActiveStudentAccount(PRIMARY_SUPER_ADMIN_UID, verifiedHeaders, studentStatusUrl);
  assert.equal(malformedFirebaseAccess.authorized, false, 'malformed Firestore account status fails closed');
  assert.equal(malformedFirebaseAccess.status, 503);
  firestoreAccountStatus = null;
  const uninitializedFirebaseAccess = await verifyActiveStudentAccount(PRIMARY_SUPER_ADMIN_UID, verifiedHeaders, studentStatusUrl);
  assert.equal(
    uninitializedFirebaseAccess.authorized,
    true,
    'legacy Firestore profiles without accountStatus remain accessible when D1 confirms active status'
  );
  assert.equal(uninitializedFirebaseAccess.status, 200);

  // A restrictive D1 state must still deny a legacy Firestore profile with no
  // accountStatus field. The missing Firestore mirror never overrides D1.
  await localD1.prepare(
    `UPDATE analytics_users SET account_status='deactivated', updated_at=?1 WHERE student_key=?2`
  ).bind(nowIso, studentKey).run();
  const suspendedLegacyProfileAccess = await verifyActiveStudentAccount(
    PRIMARY_SUPER_ADMIN_UID,
    verifiedHeaders,
    studentStatusUrl
  );
  assert.equal(suspendedLegacyProfileAccess.authorized, false);
  assert.equal(suspendedLegacyProfileAccess.status, 403);
  await localD1.prepare(
    `UPDATE analytics_users SET account_status='active', updated_at=?1 WHERE student_key=?2`
  ).bind(nowIso, studentKey).run();
  firestoreAccountStatus = 'active';

  await localD1.prepare(
    `UPDATE analytics_users SET account_status='deactivated', updated_at=?1 WHERE student_key=?2`
  ).bind(nowIso, studentKey).run();
  const activityDeleted = await deleteStudentAnalyticsData(studentKey, localD1);
  assert.equal(activityDeleted, true, 'learning activity deletion succeeds for the suspended account');
  const retainedSuspendedAccount = await localD1.prepare(
    'SELECT account_status FROM analytics_users WHERE student_key=?1'
  ).bind(studentKey).first<{ account_status: string }>();
  assert.equal(retainedSuspendedAccount?.account_status, 'deactivated', 'learning activity deletion must never clear the suspension record');
  const suspendedAccess = await verifyActiveStudentAccount(PRIMARY_SUPER_ADMIN_UID, verifiedHeaders, studentStatusUrl);
  assert.equal(suspendedAccess.authorized, false, 'deactivated student is blocked at the central account gate');
  assert.equal(suspendedAccess.status, 403);
  const suspendedUnit2 = await getResources(request(`courseId=${courseId}&unitNumber=2`, verified));
  assert.equal(suspendedUnit2.status, 403, 'deactivated student cannot fetch protected Unit 2');
  await localD1.prepare(
    `UPDATE analytics_users SET account_status='deleted', updated_at=?1 WHERE student_key=?2`
  ).bind(nowIso, studentKey).run();
  const deletedAccess = await verifyActiveStudentAccount(PRIMARY_SUPER_ADMIN_UID, verifiedHeaders, studentStatusUrl);
  assert.equal(deletedAccess.authorized, false, 'retired account is blocked at the central account gate');
  await localD1.prepare(
    `UPDATE analytics_users SET account_status='unknown_status', deleted_at=NULL, updated_at=?1 WHERE student_key=?2`
  ).bind(nowIso, studentKey).run();
  const malformedAccess = await verifyActiveStudentAccount(PRIMARY_SUPER_ADMIN_UID, verifiedHeaders, studentStatusUrl);
  assert.equal(malformedAccess.authorized, false, 'unrecognized account status must fail closed');
  assert.equal(malformedAccess.status, 503);
  await localD1.prepare(
    `UPDATE analytics_users SET account_status='active', deleted_at=NULL, updated_at=?1 WHERE student_key=?2`
  ).bind(nowIso, studentKey).run();
  const restoredAccess = await verifyActiveStudentAccount(PRIMARY_SUPER_ADMIN_UID, verifiedHeaders, studentStatusUrl);
  assert.equal(restoredAccess.authorized, true, 'explicitly restored student accounts may access protected resources');
  await localD1.prepare(
    `UPDATE analytics_users SET account_status='active', deleted_at=?1, updated_at=?2 WHERE student_key=?3`
  ).bind(nowIso, nowIso, studentKey).run();
  const legacyRetiredAccess = await verifyActiveStudentAccount(PRIMARY_SUPER_ADMIN_UID, verifiedHeaders, studentStatusUrl);
  assert.equal(legacyRetiredAccess.authorized, false, 'legacy soft-deleted rows remain blocked even if account_status defaults to active');
  assert.equal(legacyRetiredAccess.status, 403);
  await localD1.prepare(
    `UPDATE analytics_users SET deleted_at=NULL, updated_at=?1 WHERE student_key=?2`
  ).bind(nowIso, studentKey).run();

  const publicCourse = await getResources(request(`courseId=${courseId}`));
  assert.equal(publicCourse.status, 200);
  const publicItems = (await publicCourse.json() as any).resources;
  assert.ok(publicItems.length > 0, 'Unit 1 resources remain public');
  assert.ok(publicItems.every((item: any) => item.unitNumber === 1));
  assert.ok(!publicItems.some((item: any) => item.id === 'test-managed-csc115-unit-2'), 'anonymous course-wide reads exclude managed Unit 2 content');
  assert.ok(!publicItems.some((item: any) => item.id === practical.id), 'visitor cannot get CSC115 practical report identifiers or content');

  const visitorUnit1 = await getResources(request(`courseId=${courseId}&unitNumber=1`));
  assert.equal(visitorUnit1.status, 200);
  assert.ok(((await visitorUnit1.json() as any).resources).length > 0);
  const visitorUnit2 = await getResources(request(`courseId=${courseId}&unitNumber=2`));
  assert.equal(visitorUnit2.status, 401, 'visitor is denied Unit 2');

  const unverifiedCourse = await getResources(request(`courseId=${courseId}`, unverified));
  const unverifiedItems = (await unverifiedCourse.json() as any).resources;
  assert.ok(unverifiedItems.every((item: any) => item.unitNumber === 1));
  assert.ok(!unverifiedItems.some((item: any) => item.id === practical.id));
  const unverifiedUnit2 = await getResources(request(`courseId=${courseId}&unitNumber=2`, unverified));
  assert.equal(unverifiedUnit2.status, 403, 'unverified account is denied protected content');

  const verifiedCourse = await getResources(request(`courseId=${courseId}`, verified));
  const verifiedItems = (await verifiedCourse.json() as any).resources;
  assert.ok(verifiedItems.some((item: any) => item.id === practical.id), 'verified user receives the practical resource');
  assert.ok(verifiedItems.some((item: any) => item.id === 'test-managed-csc115-unit-2'), 'verified user receives managed protected content from the isolated D1 fixture');
  const verifiedUnit2 = await getResources(request(`courseId=${courseId}&unitNumber=2`, verified));
  assert.equal(verifiedUnit2.status, 200);
  assert.ok(((await verifiedUnit2.json() as any).resources).some((item: any) => item.id === 'test-managed-csc115-unit-2'));

  const anotherProtectedCourse = await getResources(request('courseId=csit-2079-mth117'));
  assert.ok(((await anotherProtectedCourse.json() as any).resources).every((item: any) => item.unitNumber === 1), 'other protected course stays protected');

  const storageRules = readFileSync(resolve(__dirname, '../storage.rules'), 'utf8');
  assert.match(storageRules, /match \/bachelors\/protected\/\{allPaths=\*\*\}[\s\S]*?allow read: if \(isEmailVerified\(\) && isStudentAccountActive\(\)\) \|\| isAdmin\(\);/);
  assert.match(storageRules, /firestore\.exists\(userPath\)[\s\S]*?firestore\.get\(userPath\)\.data\.accountStatus == 'active'/);
  assert.match(storageRules, /match \/profile-pictures\/{userId}\/{fileName}[\s\S]*?isStudentAccountActive\(\)/);
  assert.match(storageRules, /match \/\{allPaths=\*\*\}[\s\S]*?allow read, write: if false;/);
  const firestoreRules = readFileSync(resolve(__dirname, '../firestore.rules'), 'utf8');
  assert.match(firestoreRules, /exists\(userPath\)[\s\S]*?get\(userPath\)\.data\.accountStatus == 'active'/);
  assert.match(firestoreRules, /isEmailVerified\(\) && isStudentAccountActive\(\) && resource\.data\.unitNumber is int && resource\.data\.unitNumber >= 2/);
  assert.match(firestoreRules, /allow update: if isValidUserUpdate\(userId\) \|\| isValidAccountStatusUpdate\(userId\);/);
  assert.match(firestoreRules, /request\.resource\.data\.accountStatus == 'active'/, 'new profiles must receive an explicit active status at creation');
  assert.doesNotMatch(firestoreRules, /isValidStudentAccountInitialization/, 'students cannot initialize a legacy account status to active');
  assert.match(firestoreRules, /allow delete: if false;/, 'students cannot delete the profile document that holds their account status');
  const authContext = readFileSync(resolve(__dirname, '../web/lib/authContext.tsx'), 'utf8');
  assert.match(authContext, /accountStatus: 'active'/, 'new student profile creation explicitly initializes access status');
  assert.doesNotMatch(authContext, /Legacy student account status could not be initialized/, 'legacy status initialization is not client-controlled');
  const serverRegistry = readFileSync(resolve(__dirname, '../shared/data/bachelors/serverProtectedResources.ts'), 'utf8');
  assert.match(serverRegistry, /Server-only protected/);

  const courseWide = filterCourseWideResources([{ unitNumber: 1 }, { unitNumber: 2 }, { unitNumber: undefined }], false);
  assert.deepEqual(courseWide, [{ unitNumber: 1 }]);
  globalThis.fetch = originalFetch;
  if (previousFirebaseApiKey === undefined) delete process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  else process.env.NEXT_PUBLIC_FIREBASE_API_KEY = previousFirebaseApiKey;
  delete globalState.__MOCK_ANALYTICS_DB__;
  localD1.close();
  console.log('CSIT public/protected API integration checks passed. Storage/Firestore rule regressions passed.');
}
run().catch((error) => { console.error(error); process.exitCode = 1; });
