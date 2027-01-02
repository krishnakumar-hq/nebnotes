import assert from 'node:assert/strict';
import { Buffer } from 'node:buffer';
import type { D1DatabaseLike, D1PreparedStatementLike } from '../web/lib/analytics/types';
import { GET as getManaged, POST as saveManaged } from '../web/app/api/admin/site-content/route';
import { GET as readAcademicPackages, POST as stageAcademicPackage } from '../web/app/api/admin/academic-packages/route';
import { POST as reviewAcademicContent } from '../web/app/api/admin/content-reviews/route';
import { createReauthChallenge, exchangeReauthChallengeForProof } from '../web/lib/adminReauth';
import { createAdminMutationBinding } from '../web/lib/adminMutationBinding';
import { GET as getPublic } from '../web/app/api/public-content/route';
import { isManagedDestination } from '../shared/data/managedSiteContent';
import { PRIMARY_SUPER_ADMIN_EMAIL, PRIMARY_SUPER_ADMIN_UID } from '../web/lib/rbacServer';

type Row = Record<string, any>;
class Statement implements D1PreparedStatementLike {
  values: unknown[] = [];
  constructor(public sql: string, private readonly db: MockDatabase) {}
  bind(...values: unknown[]) { this.values = values; return this; }
  async first<T>(): Promise<T | null> {
    if (this.sql.includes('FROM managed_site_content WHERE id')) return (this.db.items.get(String(this.values[0])) as T) || null;
    if (this.sql.includes('FROM admin_reauth_challenges WHERE id = ?1')) return (this.db.reauth.get(String(this.values[0])) as T) || null;
    if (this.sql.includes('FROM academic_package_imports WHERE id = ?1')) {
      return (this.db.imports.get(String(this.values[0])) as T) || null;
    }
    if (this.sql.includes('FROM academic_package_imports WHERE package_sha256')) {
      for (const row of this.db.imports.values()) {
        if (row.package_sha256 === this.values[0] && ['staged', 'restored'].includes(row.status)) return row as T;
      }
      return null;
    }
    if (this.sql.includes('FROM admin_reauth_challenges WHERE proof_token_hash = ?1')) {
      for (const value of this.db.reauth.values()) {
        if (value.proof_token_hash === this.values[0]) return value as T;
      }
      return null;
    }
    if (this.sql.includes('last_successful_at')) return null;
    return null;
  }
  async all<T>(): Promise<{ success: boolean; results: T[] }> {
    if (this.db.legacySchema && this.sql.includes('blocks_json AS blocksJson')) throw new Error('no such column: managed_site_content.blocks_json');
    if (this.sql.includes('FROM academic_package_imports')) {
      const rows = [...this.db.imports.values()].sort((a, b) => String(b.created_at).localeCompare(String(a.created_at))).slice(0, 25);
      return { success: true, results: rows as T[] };
    }
    if (this.sql.includes('FROM managed_site_content WHERE id IN')) {
      const ids = new Set(this.values.map(String));
      return { success: true, results: [...this.db.items.values()].filter((row) => ids.has(String(row.id))).map((row) => row as T) };
    }
    if (this.sql.includes('managed_site_content_history')) return { success: true, results: this.db.history.filter((row) => row.content_id === this.values[0]).sort((a,b) => b.version-a.version).map((row) => row as T) };
    if (this.sql.includes('managed_site_content')) return { success: true, results: [...this.db.items.values()].filter((row) => row.status === 'published' && row.destination_type === this.values[0] && row.destination_id === this.values[1]).map((row) => ({ id: row.id, contentType: row.content_type, destinationType: row.destination_type, destinationId: row.destination_id, title: row.title, summary: row.summary, body: row.body, status: row.status, version: row.version, updatedAt: row.updated_at, publishedAt: row.published_at }) as T) };
    return { success: true, results: [] };
  }
  async run<T>(): Promise<{ success: boolean; meta?: Record<string, unknown>; results?: T[] }> {
    if (this.sql.startsWith('INSERT INTO admin_reauth_challenges')) {
      const [id, uid, action, resourceType, resourceId, payloadHash, baselineAuthTime, issuedAtSec, challengeExpiresAt, createdAt] = this.values as any[];
      this.db.reauth.set(String(id), { id, uid, action, resource_type: resourceType, resource_id: resourceId, payload_hash: payloadHash, baseline_auth_time: baselineAuthTime, issued_at_sec: issuedAtSec, challenge_expires_at: challengeExpiresAt, used_at: null, proof_token_hash: null, proof_expires_at: null, consumed_at: null, created_at: createdAt });
      return { success: true, meta: { changes: 1 } };
    }
    if (this.sql.startsWith('DELETE FROM admin_reauth_challenges')) {
      const cutoff = Number(this.values[0]);
      for (const [id, row] of this.db.reauth.entries()) {
        if (Number(row.challenge_expires_at) < cutoff && (!row.proof_expires_at || Number(row.proof_expires_at) < cutoff)) this.db.reauth.delete(id);
      }
      return { success: true, meta: { changes: 1 } };
    }
    if (this.sql.includes('SET used_at = ?1')) {
      const [usedAt, proofHash, proofExp, id] = this.values as any[];
      const row = this.db.reauth.get(String(id));
      if (!row || row.used_at !== null) return { success: true, meta: { changes: 0 } };
      Object.assign(row, { used_at: usedAt, proof_token_hash: proofHash, proof_expires_at: proofExp });
      return { success: true, meta: { changes: 1 } };
    }
    if (this.sql.includes('SET consumed_at = ?1')) {
      const [consumedAt, id] = this.values as any[];
      const row = this.db.reauth.get(String(id));
      if (!row || row.consumed_at !== null) return { success: true, meta: { changes: 0 } };
      row.consumed_at = consumedAt;
      return { success: true, meta: { changes: 1 } };
    }
    return { success: true, meta: { changes: 1 } };
  }
}
class MockDatabase implements D1DatabaseLike {
  legacySchema = false;
  items = new Map<string, Row>();
  history: Row[] = [];
  imports = new Map<string, Row>();
  reauth = new Map<string, Row>();
  failBatchAt: number | null = null;
  prepare(sql: string) { return new Statement(sql, this); }
  async batch(statements: D1PreparedStatementLike[]) {
    const stagedItems = new Map([...this.items.entries()].map(([id, row]) => [id, { ...row }]));
    const stagedHistory = this.history.map((row) => ({ ...row }));
    const stagedImports = new Map([...this.imports.entries()].map(([id, row]) => [id, { ...row }]));
    const results: Array<{ success: boolean; meta?: Record<string, unknown> }> = [];

    for (let index = 0; index < statements.length; index++) {
      if (this.failBatchAt === index) {
        this.failBatchAt = null;
        return [
          ...results,
          { success: false, meta: { changes: 0 } },
          ...statements.slice(index + 1).map(() => ({ success: false, meta: { changes: 0 } })),
        ];
      }
      const statement = statements[index] as Statement;
      if (statement.sql.startsWith('INSERT INTO academic_package_imports')) {
        const [id, sha, schemaVersion, recordCount, assetCount, manifest, actorUid, createdAt] = statement.values as any[];
        const status = 'staged';
        const duplicate = [...stagedImports.values()].some((row) => row.package_sha256 === sha && ['staged', 'restored'].includes(row.status));
        if (duplicate) {
          results.push({ success: true, meta: { changes: 0 } });
        } else {
          stagedImports.set(String(id), { id, package_sha256: sha, schema_version: schemaVersion, record_count: recordCount, asset_count: assetCount, status, manifest_json: manifest, actor_uid: actorUid, created_at: createdAt, updated_at: createdAt });
          results.push({ success: true, meta: { changes: 1 } });
        }
      } else if (statement.sql.startsWith('INSERT INTO managed_site_content(') || statement.sql.startsWith('INSERT INTO managed_site_content (')) {
        if (statement.sql.includes('CASE WHEN EXISTS (SELECT 1 FROM academic_package_imports')) {
          const [id, type, destinationType, destinationId, title, summary, body, actorUid, actorEmail, now, subtype, metadataJson, attachmentsJson, blocksJson, packageId, packageSha] = statement.values as any[];
          const packageRow = stagedImports.get(String(packageId));
          if (!packageRow || packageRow.package_sha256 !== packageSha || stagedItems.has(String(id))) {
            results.push({ success: true, meta: { changes: 0 } });
            continue;
          }
          stagedItems.set(String(id), { id, content_type: type, destination_type: destinationType, destination_id: destinationId, title, summary, body, status: 'draft', version: 1, created_by_uid: actorUid, created_by_email: actorEmail, updated_by_uid: actorUid, updated_by_email: actorEmail, created_at: now, updated_at: now, published_at: null, subtype: subtype || '', metadata_json: metadataJson || '{}', attachments_json: attachmentsJson || '[]', blocks_json: blocksJson || '[]' });
          results.push({ success: true, meta: { changes: 1 } });
        } else {
          const [id, type, destinationType, destinationId, title, summary, body, status, actorUid, actorEmail, now, publishedAt, subtype, metadataJson, attachmentsJson, blocksJson] = statement.values as any[];
          if (stagedItems.has(String(id))) return [{ success: false, meta: { changes: 0 } }];
          stagedItems.set(String(id), { id, content_type: type, destination_type: destinationType, destination_id: destinationId, title, summary, body, status, version: 1, created_by_uid: actorUid, created_by_email: actorEmail, updated_by_uid: actorUid, updated_by_email: actorEmail, created_at: now, updated_at: now, published_at: publishedAt, subtype: subtype || '', metadata_json: metadataJson || '{}', attachments_json: attachmentsJson || '[]', blocks_json: blocksJson || '[]' });
          results.push({ success: true, meta: { changes: 1 } });
        }
      } else if (statement.sql.includes('SET status = ?1, version = version + 1') && statement.sql.includes("status = 'needs_review'")) {
        const [uStatus, uUid, uEmail, uNow, uPublishedAt, uMetadataJson, uId, expectedVersion] = statement.values as any[];
        const existing = stagedItems.get(String(uId));
        if (!existing || existing.version !== expectedVersion || existing.status !== 'needs_review') {
          results.push({ success: true, meta: { changes: 0 } });
          continue;
        }
        Object.assign(existing, {
          status: uStatus, version: expectedVersion + 1, updated_by_uid: uUid,
          updated_by_email: uEmail, updated_at: uNow, published_at: uPublishedAt,
          metadata_json: uMetadataJson,
        });
        results.push({ success: true, meta: { changes: 1 } });
      } else if (statement.sql.startsWith('UPDATE managed_site_content SET')) {
        const [uType, uDestType, uDestId, uTitle, uSummary, uBody, uStatus, uUid, uEmail, uNow, uPublishedAt, uSubtype, uMetadataJson, uAttachmentsJson, uBlocksJson, uId, expectedVersion] = statement.values as any[];
        const existing = stagedItems.get(uId);
        if (!existing || existing.version !== expectedVersion) { results.push({ success: true, meta: { changes: 0 } }); continue; }
        Object.assign(existing, { content_type: uType, destination_type: uDestType, destination_id: uDestId, title: uTitle, summary: uSummary, body: uBody, status: uStatus, version: expectedVersion + 1, updated_by_uid: uUid, updated_by_email: uEmail, updated_at: uNow, published_at: uPublishedAt, subtype: uSubtype || '', metadata_json: uMetadataJson || '{}', attachments_json: uAttachmentsJson || '[]', blocks_json: uBlocksJson || '[]' });
        results.push({ success: true, meta: { changes: 1 } });
      } else if (statement.sql.startsWith('INSERT INTO managed_site_content_history')) {
        if (statement.sql.includes('academic_package_imports')) {
          const [contentId, histVersion, action, snapshot, uid, email, createdAt, packageId, packageSha] = statement.values as any[];
          if (stagedItems.get(String(contentId))?.version === histVersion && stagedImports.get(String(packageId))?.package_sha256 === packageSha) {
            stagedHistory.push({ content_id: contentId, version: histVersion, action, snapshot_json: snapshot, actor_uid: uid, actor_email: email, created_at: createdAt });
            results.push({ success: true, meta: { changes: 1 } });
          } else results.push({ success: true, meta: { changes: 0 } });
        } else if (statement.sql.includes('SELECT ?1,?2')) {
          const [contentId, histVersion, action, snapshot, uid, email, createdAt] = statement.values as any[];
          if (stagedItems.get(String(contentId))?.version === histVersion) stagedHistory.push({ content_id: contentId, version: histVersion, action, snapshot_json: snapshot, actor_uid: uid, actor_email: email, created_at: createdAt });
          results.push({ success: true, meta: { changes: 1 } });
        } else {
          const [contentId, action, snapshot, uid, email, createdAt] = statement.values as any[];
          stagedHistory.push({ content_id: contentId, version: 1, action, snapshot_json: snapshot, actor_uid: uid, actor_email: email, created_at: createdAt });
          results.push({ success: true, meta: { changes: 1 } });
        }
      } else {
        results.push({ success: true, meta: { changes: 1 } });
      }
    }

    this.items = stagedItems;
    this.history = stagedHistory;
    this.imports = stagedImports;
    return results;
  }
}

async function issueImportProof(db: MockDatabase, packageJson: string): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(packageJson));
  const payloadHash = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
  const binding = {
    action: 'academic_package_import_stage',
    resourceType: 'academic_package',
    resourceId: '*',
    payloadHash,
  };
  const challenge = await createReauthChallenge({
    db,
    uid: PRIMARY_SUPER_ADMIN_UID,
    ...binding,
    baselineAuthTime: now - 10,
    nowSeconds: now,
  });
  const exchanged = await exchangeReauthChallengeForProof({
    db,
    verified: {
      uid: PRIMARY_SUPER_ADMIN_UID,
      email: PRIMARY_SUPER_ADMIN_EMAIL,
      emailVerified: true,
      adminClaim: false,
      claims: {
        auth_time: now + 1,
        firebase: {
          sign_in_provider: 'password',
          identities: { email: [PRIMARY_SUPER_ADMIN_EMAIL] },
        },
      },
    } as any,
    challengeId: challenge.challengeId,
    ...binding,
    nowSeconds: now + 2,
  });
  assert.equal(exchanged.ok, true, 'current-password verification should issue a single-use import proof');
  if (!exchanged.ok) throw new Error(exchanged.error);
  return exchanged.proofToken;
}

const enc = (value: Uint8Array | string) => Buffer.from(value).toString('base64url');
async function createToken(privateKey: CryptoKey, keyId: string, verified: boolean) {
  const now = Math.floor(Date.now() / 1000);
  const head = enc(JSON.stringify({ alg: 'RS256', kid: keyId, typ: 'JWT' }));
  const payload = enc(JSON.stringify({ aud: 'nebnotes-nepal', iss: 'https://securetoken.google.com/nebnotes-nepal', sub: PRIMARY_SUPER_ADMIN_UID, email: PRIMARY_SUPER_ADMIN_EMAIL, email_verified: verified, auth_time: now, iat: now, exp: now + 3600 }));
  const data = `${head}.${payload}`;
  const signature = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', privateKey, new TextEncoder().encode(data));
  return `${data}.${enc(new Uint8Array(signature))}`;
}
const request = (url: string, token?: string, init: RequestInit = {}) => new Request(`https://nebnotes.local${url}`, {
  ...init, headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(init.headers || {}) },
}) as any;

async function withAdminMutationProof(db: MockDatabase, original: Request): Promise<Request> {
  const binding = await createAdminMutationBinding(original);
  const now = Math.floor(Date.now() / 1000);
  const challenge = await createReauthChallenge({
    db,
    uid: PRIMARY_SUPER_ADMIN_UID,
    ...binding,
    baselineAuthTime: now - 10,
    nowSeconds: now,
  });
  const exchanged = await exchangeReauthChallengeForProof({
    db,
    verified: {
      uid: PRIMARY_SUPER_ADMIN_UID,
      email: PRIMARY_SUPER_ADMIN_EMAIL,
      emailVerified: true,
      adminClaim: false,
      claims: {
        auth_time: now + 1,
        firebase: {
          sign_in_provider: 'password',
          identities: { email: [PRIMARY_SUPER_ADMIN_EMAIL] },
        },
      },
    } as any,
    challengeId: challenge.challengeId,
    ...binding,
    nowSeconds: now + 2,
  });
  assert.equal(exchanged.ok, true, 'fresh provider authentication issues a single-use proof for the exact managed-content request');
  if (!exchanged.ok) throw new Error(exchanged.error);
  const headers = new Headers(original.headers);
  headers.set('X-Admin-Reauth-Proof', exchanged.proofToken);
  return new Request(original, { headers });
}

async function run() {
  assert.equal(isManagedDestination('note', 'subject', 'g12-sci-physics'), true);
  assert.equal(isManagedDestination('note', 'subject', 'not-a-curriculum-id'), false);
  assert.equal(isManagedDestination('notice', 'subject', 'g12-sci-physics'), false);
  assert.equal(isManagedDestination('notice', 'notices', 'notice-board'), true);

  const keyPair = await crypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
  const keyId = 'site-content-integration-test';
  const jwk = await crypto.subtle.exportKey('jwk', keyPair.publicKey);
  (globalThis as any).fetch = async (input: RequestInfo | URL) => {
    const requestUrl = input instanceof Request ? new URL(input.url) : new URL(input.toString());
    if (
      requestUrl.protocol === 'https:' &&
      requestUrl.hostname === 'www.googleapis.com' &&
      requestUrl.pathname === '/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'
    ) return Response.json({ keys: [{ ...jwk, kid: keyId, alg: 'RS256', use: 'sig' }] }, { headers: { 'cache-control': 'max-age=3600' } });
    if (
      requestUrl.protocol === 'https:' &&
      requestUrl.hostname === 'identitytoolkit.googleapis.com' &&
      requestUrl.pathname === '/v1/accounts:lookup'
    ) return Response.json({
      users: [{ localId: PRIMARY_SUPER_ADMIN_UID, disabled: false }],
    });
    if (
      requestUrl.protocol === 'https:' &&
      requestUrl.hostname === 'firestore.googleapis.com' &&
      requestUrl.pathname.startsWith('/v1/projects/')
    ) return Response.json([]);
    throw new Error(`Unexpected network request: ${requestUrl.toString()}`);
  };
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY ||= 'site-content-integration-test-api-key';
  const db = new MockDatabase();
  (globalThis as any).__MOCK_ANALYTICS_DB__ = db;
  const adminToken = await createToken(keyPair.privateKey, keyId, true);
  const unverifiedToken = await createToken(keyPair.privateKey, keyId, false);

  const unauthenticatedList = await getManaged(request('/api/admin/site-content'));
  assert.equal(unauthenticatedList.status, 401, 'administrator content library must require authentication');
  const visitorDrafts = await getPublic(request('/api/public-content?destinationType=subject&destinationId=g12-sci-physics'));
  assert.deepEqual((await visitorDrafts.json() as any).items, [], 'draft content must remain private');

  const createPayload = { contentType: 'note', destinationType: 'subject', destinationId: 'g12-sci-physics', title: 'Managed note test', summary: 'Test summary', body: 'Published body persists.', status: 'draft' };
  const createWithoutProof = await saveManaged(request('/api/admin/site-content', adminToken, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(createPayload),
  }));
  assert.equal(createWithoutProof.status, 403, 'a valid owner session alone cannot save even a private draft');
  const createRequest = request('/api/admin/site-content', adminToken, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(createPayload),
  });
  const create = await saveManaged(await withAdminMutationProof(db, createRequest));
  const createResult = await create.json() as any;
  assert.equal(create.status, 200, `authorized admin can save a draft: ${JSON.stringify(createResult)}`);
  const draftItem = createResult.item;
  assert.equal(db.items.get(draftItem.id)?.status, 'draft');

  const publishRequest = request('/api/admin/site-content', adminToken, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: draftItem.id, version: 1, contentType: 'note', destinationType: 'subject', destinationId: 'g12-sci-physics', title: 'Managed note test', summary: 'Test summary', body: 'Published body persists.', status: 'published' }),
  });
  const publish = await saveManaged(await withAdminMutationProof(db, publishRequest));
  assert.equal(publish.status, 200, 'fresh proof bound to the exact content and publish transition authorizes publication');
  db.legacySchema = true;
  const publicRead = await getPublic(request('/api/public-content?destinationType=subject&destinationId=g12-sci-physics'));
  const publicItems = (await publicRead.json() as any).items;
  assert.equal(publicItems.length, 1);
  assert.equal(publicItems[0].body, 'Published body persists.');
  db.legacySchema = false;

  const unpublishRequest = request('/api/admin/site-content', adminToken, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: draftItem.id, version: 2, contentType: 'note', destinationType: 'subject', destinationId: 'g12-sci-physics', title: 'Managed note test', summary: 'Test summary', body: 'Published body persists.', status: 'unpublished' }),
  });
  const unpublish = await saveManaged(await withAdminMutationProof(db, unpublishRequest));
  assert.equal(unpublish.status, 200, 'fresh proof bound to the exact content and unpublish transition authorizes it');
  const hiddenRead = await getPublic(request('/api/public-content?destinationType=subject&destinationId=g12-sci-physics'));
  assert.deepEqual((await hiddenRead.json() as any).items, [], 'unpublished content must not be public');

  const history = await getManaged(request(`/api/admin/site-content?historyFor=${draftItem.id}`, adminToken));
  assert.equal(((await history.json() as any).history).length, 3, 'create, publish, and unpublish changes are versioned');
  const invalidPublish = await saveManaged(request('/api/admin/site-content', unverifiedToken, { method: 'POST', body: JSON.stringify({ contentType: 'note', destinationType: 'subject', destinationId: 'fake-subject', title: 'Bad', summary: '', body: 'Bad', status: 'draft' }) }));
  assert.equal(invalidPublish.status, 400, 'invalid destination is rejected before storage');


  // P2: complete academic-package staging is owner-only, proof-bound, atomic and draft-only.
  const v2Package = JSON.stringify({
    schema: 'nebnotes-admin-panel-import',
    schemaVersion: 2,
    endpoint: '/api/admin/site-content',
    warnings: [],
    payload: {
      contentType: 'note',
      destinationType: 'subject',
      destinationId: 'g12-sci-physics',
      title: 'Python Studio v2 imported draft',
      summary: 'Package audit test',
      body: 'This imported content must remain private.',
      status: 'published',
    },
  });
  const packageEnvelope = JSON.stringify({ packageJson: v2Package });
  const unauthPackage = await stageAcademicPackage(request('/api/admin/academic-packages', undefined, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'cf-connecting-ip': '198.51.100.1' }, body: packageEnvelope,
  }));
  assert.equal(unauthPackage.status, 401, 'package staging rejects unauthenticated administrators');

  const missingProof = await stageAcademicPackage(request('/api/admin/academic-packages', adminToken, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'cf-connecting-ip': '198.51.100.2' }, body: packageEnvelope,
  }));
  assert.equal(missingProof.status, 403, 'package staging rejects a missing one-time reauthentication proof');

  const invalidPackage = JSON.stringify({ contentType: 'note', destinationType: 'subject', destinationId: 'fake-subject', title: 'Invalid', body: 'No write' });
  const invalidResult = await stageAcademicPackage(request('/api/admin/academic-packages', adminToken, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'cf-connecting-ip': '198.51.100.3' }, body: JSON.stringify({ packageJson: invalidPackage }),
  }));
  assert.equal(invalidResult.status, 400, 'the complete package is validated before any write');
  assert.equal(db.items.size, 1, 'invalid package validation does not create any content records');
  assert.equal(db.imports.size, 0, 'invalid package validation does not create an audit entry');

  const csitPackage = JSON.stringify({
    contentType: 'note',
    destinationType: 'subject',
    destinationId: 'csc114',
    title: 'CSIT must stay in its established store',
    body: 'This should not enter managed school content.',
    metadata: { programme: 'csit' },
  });
  const rejectedCsit = await stageAcademicPackage(request('/api/admin/academic-packages', adminToken, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'cf-connecting-ip': '198.51.100.4' },
    body: JSON.stringify({ packageJson: csitPackage }),
  }));
  assert.equal(rejectedCsit.status, 400, 'CSIT packages are directed to the existing CSIT authoring workflow');
  assert.equal(db.items.size, 1, 'CSIT rejection does not alter existing school or CSIT records');
  assert.equal(db.imports.size, 0, 'CSIT rejection creates no package audit row');

  const importProof = await issueImportProof(db, v2Package);
  const staged = await stageAcademicPackage(request('/api/admin/academic-packages', adminToken, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'cf-connecting-ip': '198.51.100.5', 'X-Admin-Reauth-Proof': importProof },
    body: packageEnvelope,
  }));
  const stagedResult = await staged.json() as any;
  assert.equal(staged.status, 200, 'a verified package can be staged');
  assert.equal(stagedResult.import.schemaVersion, 2, 'Python Studio admin import is recognized as schema v2');
  assert.equal(stagedResult.import.recordCount, 1);
  assert.equal(stagedResult.import.status, 'staged');
  assert.equal(stagedResult.items[0].status, 'draft');
  assert.equal(db.items.get(stagedResult.items[0].id)?.status, 'draft', 'package-provided publication status cannot publish imported content');
  assert.equal(db.imports.get(stagedResult.import.id)?.status, 'staged', 'the existing P2 package audit table records the import');
  assert.equal(db.history.filter((entry) => entry.content_id === stagedResult.items[0].id && entry.action === 'created').length, 1, 'each imported record receives a version-one history snapshot');
  const unauthenticatedPackages = await readAcademicPackages(request('/api/admin/academic-packages'));
  assert.equal(unauthenticatedPackages.status, 401, 'private package listings require verified administrator identity');
  const unauthenticatedPackageDetail = await readAcademicPackages(request('/api/admin/academic-packages?id=' + stagedResult.import.id));
  assert.equal(unauthenticatedPackageDetail.status, 401, 'private package details require verified administrator identity');

  const packageList = await readAcademicPackages(request('/api/admin/academic-packages', adminToken));
  const packageListResult = await packageList.json() as any;
  assert.equal(packageList.status, 200, 'authorized primary owner can list staged academic packages');
  assert.equal(packageListResult.items.length, 1);
  assert.equal(packageListResult.items[0].id, stagedResult.import.id, 'package index uses the existing package audit ID');
  assert.equal(packageListResult.items[0].recordCount, 1);
  assert.equal(packageListResult.items[0].progress.draft, 1, 'package progress is derived from its private managed-content records');
  assert.equal(packageListResult.items[0].workflowLabel, 'Staged · private drafts');

  const packageDetail = await readAcademicPackages(request('/api/admin/academic-packages?id=' + stagedResult.import.id, adminToken));
  const packageDetailResult = await packageDetail.json() as any;
  assert.equal(packageDetail.status, 200, 'authorized primary owner can inspect one staged package');
  assert.equal(packageDetailResult.item.records.length, 1);
  assert.equal(packageDetailResult.item.records[0].id, stagedResult.items[0].id, 'manifest record IDs resolve to the imported managed-content record');
  assert.equal(packageDetailResult.item.records[0].title, 'Python Studio v2 imported draft');
  assert.equal(packageDetailResult.item.records[0].destinationId, 'g12-sci-physics');
  assert.equal(packageDetailResult.item.records[0].editorialState, 'draft');
  assert.equal(packageDetailResult.item.stagedAs, 'private-drafts');

  const invalidPackageId = await readAcademicPackages(request('/api/admin/academic-packages?id=bad%2Fid', adminToken));
  assert.equal(invalidPackageId.status, 400, 'package detail lookup validates untrusted package IDs');

  const importedRecord = db.items.get(stagedResult.items[0].id)!;
  const submitImportedRequest = request('/api/admin/site-content', adminToken, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      id: importedRecord.id,
      version: importedRecord.version,
      contentType: importedRecord.content_type,
      destinationType: importedRecord.destination_type,
      destinationId: importedRecord.destination_id,
      title: importedRecord.title,
      summary: importedRecord.summary,
      body: importedRecord.body,
      status: 'needs_review',
      subtype: importedRecord.subtype,
      metadata: JSON.parse(importedRecord.metadata_json),
      attachments: JSON.parse(importedRecord.attachments_json),
      blocks: JSON.parse(importedRecord.blocks_json),
    }),
  });
  const submitImported = await saveManaged(await withAdminMutationProof(db, submitImportedRequest));
  assert.equal(submitImported.status, 200, 'an imported draft can be submitted through the established School Content editor API with exact fresh proof');
  assert.equal(db.items.get(importedRecord.id)?.status, 'needs_review');

  const publishBeforeApprovalRequest = request('/api/admin/content-reviews', adminToken, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'review', source: 'school', id: importedRecord.id, version: 2, status: 'published' }),
  });
  const publishBeforeApproval = await reviewAcademicContent(await withAdminMutationProof(db, publishBeforeApprovalRequest));
  assert.equal(publishBeforeApproval.status, 409, 'the existing editorial API rejects publication before approval');

  const approveImportedRequest = request('/api/admin/content-reviews', adminToken, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'review', source: 'school', id: importedRecord.id, version: 2, status: 'approved', comment: 'Package integration review test' }),
  });
  const approveImported = await reviewAcademicContent(await withAdminMutationProof(db, approveImportedRequest));
  assert.equal(approveImported.status, 200, 'an imported record can be approved individually in the existing editorial review workflow');

  const approvedPackage = await readAcademicPackages(request('/api/admin/academic-packages?id=' + stagedResult.import.id, adminToken));
  const approvedPackageItem = (await approvedPackage.json() as any).item;
  assert.equal(approvedPackageItem.progress.approved, 1, 'package progress recognizes the established server-owned approval marker');
  assert.equal(approvedPackageItem.records[0].editorialState, 'approved', 'approved records remain awaiting separate publication');
  const privateAfterApproval = await getPublic(request('/api/public-content?destinationType=subject&destinationId=g12-sci-physics'));
  assert.deepEqual((await privateAfterApproval.json() as any).items, [], 'approval alone does not make an imported record public');

  const publishImportedRequest = request('/api/admin/content-reviews', adminToken, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'review', source: 'school', id: importedRecord.id, version: 3, status: 'published', comment: 'Explicit package record publication test' }),
  });
  const publishImported = await reviewAcademicContent(await withAdminMutationProof(db, publishImportedRequest));
  assert.equal(publishImported.status, 200, 'explicit publication succeeds only after approval');

  const publishedPackage = await readAcademicPackages(request('/api/admin/academic-packages?id=' + stagedResult.import.id, adminToken));
  const publishedPackageItem = (await publishedPackage.json() as any).item;
  assert.equal(publishedPackageItem.progress.published, 1, 'package progress reflects the single published record');
  assert.equal(publishedPackageItem.records[0].status, 'published');
  const packagePublicRead = await getPublic(request('/api/public-content?destinationType=subject&destinationId=g12-sci-physics'));
  const packagePublicItems = (await packagePublicRead.json() as any).items;
  assert.equal(packagePublicItems.length, 1, 'publishing one package record exposes only that managed record');
  assert.equal(packagePublicItems[0].id, importedRecord.id, 'public content is the one explicitly published package record');

  const duplicateProof = await issueImportProof(db, v2Package);
  const duplicateImport = await stageAcademicPackage(request('/api/admin/academic-packages', adminToken, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'cf-connecting-ip': '198.51.100.5', 'X-Admin-Reauth-Proof': duplicateProof },
    body: packageEnvelope,
  }));
  assert.equal(duplicateImport.status, 409, 'the same normalized package cannot be staged twice');
  assert.equal(db.items.size, 2, 'duplicate package staging creates no duplicate content records');
  assert.equal(db.imports.size, 1, 'duplicate package staging creates no extra import audit rows');

  const rollbackPackage = JSON.stringify([
    { contentType: 'note', destinationType: 'subject', destinationId: 'g12-sci-physics', title: 'Atomic record one', body: 'First record' },
    { contentType: 'note', destinationType: 'subject', destinationId: 'g12-sci-physics', title: 'Atomic record two', body: 'Second record' },
  ]);
  const rollbackProof = await issueImportProof(db, rollbackPackage);
  const itemsBeforeFailure = db.items.size;
  const importsBeforeFailure = db.imports.size;
  db.failBatchAt = 2;
  const failedBatch = await stageAcademicPackage(request('/api/admin/academic-packages', adminToken, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'cf-connecting-ip': '198.51.100.6', 'X-Admin-Reauth-Proof': rollbackProof },
    body: JSON.stringify({ packageJson: rollbackPackage }),
  }));
  assert.equal(failedBatch.status, 503, 'a D1 batch failure is reported as a failed package stage');
  assert.equal(db.items.size, itemsBeforeFailure, 'a failed batch leaves no partial content records');
  assert.equal(db.imports.size, importsBeforeFailure, 'a failed batch leaves no package audit row');

  const unsafePackage = '{"contentType":"note","destinationType":"subject","destinationId":"g12-sci-physics","title":"Unsafe","body":"No write","__proto__":{"polluted":true}}';
  const unsafeResult = await stageAcademicPackage(request('/api/admin/academic-packages', adminToken, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'cf-connecting-ip': '198.51.100.7' }, body: JSON.stringify({ packageJson: unsafePackage }),
  }));
  assert.equal(unsafeResult.status, 400, 'prototype-polluting package keys are rejected');

  console.log('PASS: P2 academic-package imports require server-side content.create authorization and a single-use payload-bound reauthentication proof');
  console.log('PASS: Python Studio v2 imports are audited and atomically staged as private drafts');
  console.log('PASS: duplicate package hashes and failed D1 batches create no duplicate or partial drafts');

  console.log('Persistent school-content API integration checks passed.');
}

run().catch((error) => { console.error(error); process.exitCode = 1; });
