import assert from 'node:assert/strict';
import { Buffer } from 'node:buffer';
import type { D1DatabaseLike, D1PreparedStatementLike } from '../web/lib/analytics/types';
import { GET as getManaged, POST as saveManaged } from '../web/app/api/admin/site-content/route';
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
    if (this.sql.includes('last_successful_at')) return null;
    return null;
  }
  async all<T>(): Promise<{ success: boolean; results: T[] }> {
    if (this.db.legacySchema && this.sql.includes('blocks_json AS blocksJson')) throw new Error('no such column: managed_site_content.blocks_json');
    if (this.sql.includes('managed_site_content_history')) return { success: true, results: this.db.history.filter((row) => row.content_id === this.values[0]).sort((a,b) => b.version-a.version).map((row) => row as T) };
    if (this.sql.includes('managed_site_content')) return { success: true, results: [...this.db.items.values()].filter((row) => row.status === 'published' && row.destination_type === this.values[0] && row.destination_id === this.values[1]).map((row) => ({ id: row.id, contentType: row.content_type, destinationType: row.destination_type, destinationId: row.destination_id, title: row.title, summary: row.summary, body: row.body, status: row.status, version: row.version, updatedAt: row.updated_at, publishedAt: row.published_at }) as T) };
    return { success: true, results: [] };
  }
  async run<T>(): Promise<{ success: boolean; meta?: Record<string, unknown>; results?: T[] }> { return { success: true, meta: { changes: 1 } }; }
}
class MockDatabase implements D1DatabaseLike {
  legacySchema = false;
  items = new Map<string, Row>();
  history: Row[] = [];
  prepare(sql: string) { return new Statement(sql, this); }
  async batch(statements: D1PreparedStatementLike[]) {
    const results: Array<{ success: boolean; meta?: Record<string, unknown> }> = [];
    for (const statement of statements as Statement[]) {
      if (statement.sql.startsWith('INSERT INTO managed_site_content(')) {
        const [id, type, destinationType, destinationId, title, summary, body, status, actorUid, actorEmail, now, publishedAt, subtype, metadataJson, attachmentsJson, blocksJson] = statement.values as any[];
        if (this.items.has(id)) return [{ success: false }, { success: false }];
        this.items.set(id, { id, content_type: type, destination_type: destinationType, destination_id: destinationId, title, summary, body, status, version: 1, created_by_uid: actorUid, created_by_email: actorEmail, updated_by_uid: actorUid, updated_by_email: actorEmail, created_at: now, updated_at: now, published_at: publishedAt, subtype: subtype || '', metadata_json: metadataJson || '{}', attachments_json: attachmentsJson || '[]', blocks_json: blocksJson || '[]' });
        results.push({ success: true, meta: { changes: 1 } });
      } else if (statement.sql.startsWith('UPDATE managed_site_content SET')) {
        const [uType, uDestType, uDestId, uTitle, uSummary, uBody, uStatus, uUid, uEmail, uNow, uPublishedAt, uSubtype, uMetadataJson, uAttachmentsJson, uBlocksJson, uId, expectedVersion] = statement.values as any[];
        const existing = this.items.get(uId);
        if (!existing || existing.version !== expectedVersion) { results.push({ success: true, meta: { changes: 0 } }); continue; }
        Object.assign(existing, { content_type: uType, destination_type: uDestType, destination_id: uDestId, title: uTitle, summary: uSummary, body: uBody, status: uStatus, version: expectedVersion + 1, updated_by_uid: uUid, updated_by_email: uEmail, updated_at: uNow, published_at: uPublishedAt, subtype: uSubtype || '', metadata_json: uMetadataJson || '{}', attachments_json: uAttachmentsJson || '[]', blocks_json: uBlocksJson || '[]' });
        results.push({ success: true, meta: { changes: 1 } });
      } else if (statement.sql.startsWith('INSERT INTO managed_site_content_history')) {
        if (statement.sql.includes('SELECT ?1,?2')) {
          const [contentId, histVersion, action, snapshot, uid, email, createdAt] = statement.values as any[];
          if (this.items.get(contentId)?.version === histVersion) this.history.push({ content_id: contentId, version: histVersion, action, snapshot_json: snapshot, actor_uid: uid, actor_email: email, created_at: createdAt });
        } else {
          const [contentId, action, snapshot, uid, email, createdAt] = statement.values as any[];
          this.history.push({ content_id: contentId, version: 1, action, snapshot_json: snapshot, actor_uid: uid, actor_email: email, created_at: createdAt });
        }
        results.push({ success: true, meta: { changes: 1 } });
      }
    }
    return results;
  }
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

  const create = await saveManaged(request('/api/admin/site-content', adminToken, { method: 'POST', body: JSON.stringify({ contentType: 'note', destinationType: 'subject', destinationId: 'g12-sci-physics', title: 'Managed note test', summary: 'Test summary', body: 'Published body persists.', status: 'draft' }) }));
  const createResult = await create.json() as any;
  assert.equal(create.status, 200, `authorized admin can save a draft: ${JSON.stringify(createResult)}`);
  const draftItem = createResult.item;
  assert.equal(db.items.get(draftItem.id)?.status, 'draft');

  const publish = await saveManaged(request('/api/admin/site-content', adminToken, { method: 'POST', body: JSON.stringify({ id: draftItem.id, version: 1, contentType: 'note', destinationType: 'subject', destinationId: 'g12-sci-physics', title: 'Managed note test', summary: 'Test summary', body: 'Published body persists.', status: 'published' }) }));
  assert.equal(publish.status, 200, 'recently reauthenticated admin can publish');
  db.legacySchema = true;
  const publicRead = await getPublic(request('/api/public-content?destinationType=subject&destinationId=g12-sci-physics'));
  const publicItems = (await publicRead.json() as any).items;
  assert.equal(publicItems.length, 1);
  assert.equal(publicItems[0].body, 'Published body persists.');
  db.legacySchema = false;

  const unpublish = await saveManaged(request('/api/admin/site-content', adminToken, { method: 'POST', body: JSON.stringify({ id: draftItem.id, version: 2, contentType: 'note', destinationType: 'subject', destinationId: 'g12-sci-physics', title: 'Managed note test', summary: 'Test summary', body: 'Published body persists.', status: 'unpublished' }) }));
  assert.equal(unpublish.status, 200);
  const hiddenRead = await getPublic(request('/api/public-content?destinationType=subject&destinationId=g12-sci-physics'));
  assert.deepEqual((await hiddenRead.json() as any).items, [], 'unpublished content must not be public');

  const history = await getManaged(request(`/api/admin/site-content?historyFor=${draftItem.id}`, adminToken));
  assert.equal(((await history.json() as any).history).length, 3, 'create, publish, and unpublish changes are versioned');
  const invalidPublish = await saveManaged(request('/api/admin/site-content', unverifiedToken, { method: 'POST', body: JSON.stringify({ contentType: 'note', destinationType: 'subject', destinationId: 'fake-subject', title: 'Bad', summary: '', body: 'Bad', status: 'draft' }) }));
  assert.equal(invalidPublish.status, 400, 'invalid destination is rejected before storage');

  console.log('Persistent school-content API integration checks passed.');
}

run().catch((error) => { console.error(error); process.exitCode = 1; });
