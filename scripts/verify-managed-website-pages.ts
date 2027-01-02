import assert from 'node:assert/strict';
import { Buffer } from 'node:buffer';
import type { D1DatabaseLike, D1PreparedStatementLike } from '../web/lib/analytics/types';
import { GET, PATCH, POST, PUT } from '../web/app/api/admin/website-pages/route';
import { getPublishedManagedWebsitePage } from '../web/lib/managedWebsitePagesServer';
import { createReauthChallenge, exchangeReauthChallengeForProof } from '../web/lib/adminReauth';
import { createAdminMutationBinding } from '../web/lib/adminMutationBinding';
import { PRIMARY_SUPER_ADMIN_EMAIL, PRIMARY_SUPER_ADMIN_UID } from '../web/lib/rbacServer';
import {
  isSafeWebsitePageUrl,
  normalizeWebsitePageSlug,
  validateManagedWebsitePage,
  validateManagedWebsitePageBlocks,
} from '../shared/data/managedWebsitePages';

type Row = Record<string, any>;

class MockStatement implements D1PreparedStatementLike {
  values: unknown[] = [];
  constructor(public sql: string, private readonly db: MockWebsiteDatabase) {}
  bind(...values: unknown[]) { this.values = values; return this; }

  async first<T>(): Promise<T | null> {
    if (this.sql.includes('FROM staff_roles WHERE uid = ?1')) {
      return (this.db.staffRoles.get(String(this.values[0])) as T) || null;
    }
    if (this.sql.includes('FROM staff_permission_profiles WHERE uid = ?1')) return null;
    if (this.sql.includes('FROM admin_reauth_challenges WHERE id = ?1')) {
      return (this.db.reauth.get(String(this.values[0])) as T) || null;
    }
    if (this.sql.includes('FROM admin_reauth_challenges WHERE proof_token_hash = ?1')) {
      for (const row of this.db.reauth.values()) if (row.proof_token_hash === this.values[0]) return row as T;
      return null;
    }
    if (this.sql.includes('FROM managed_website_pages WHERE id = ?1')) {
      return (this.db.pages.get(String(this.values[0])) as T) || null;
    }
    if (this.sql.includes('FROM managed_website_pages WHERE slug = ?1')) {
      for (const row of this.db.pages.values()) if (row.slug === this.values[0]) return { id: row.id } as T;
      return null;
    }
    return null;
  }

  async all<T>(): Promise<{ success: boolean; results: T[] }> {
    if (this.sql.includes('FROM managed_website_page_history')) {
      const pageId = String(this.values[0]);
      const rows = this.db.history.filter((row) => row.page_id === pageId).sort((a, b) => b.version - a.version).slice(0, 100);
      return { success: true, results: rows as T[] };
    }
    if (this.sql.includes('FROM managed_website_pages')) {
      let rows = [...this.db.pages.values()];
      const where = this.sql.split('WHERE')[1]?.split('ORDER BY')[0] || '';
      let valueIndex = 0;
      if (where.includes('status = ?')) {
        const status = this.values[valueIndex++];
        rows = rows.filter((row) => row.status === status);
      }
      if (where.includes('category = ?')) {
        const category = this.values[valueIndex++];
        rows = rows.filter((row) => row.category === category);
      }
      if (where.includes('lower(title) LIKE ?')) {
        const first = String(this.values[valueIndex++] || '').replaceAll('%', '').toLowerCase();
        const second = String(this.values[valueIndex++] || '').replaceAll('%', '').toLowerCase();
        rows = rows.filter((row) => row.title.toLowerCase().includes(first) || row.slug.toLowerCase().includes(second));
      }
      rows.sort((a, b) => this.sql.includes('ORDER BY updated_at ASC')
        ? a.updated_at.localeCompare(b.updated_at)
        : b.updated_at.localeCompare(a.updated_at));
      const limitIndex = this.values.length - 2;
      const limit = Number(this.values[limitIndex]);
      const offset = Number(this.values[limitIndex + 1]);
      return { success: true, results: rows.slice(offset, offset + limit) as T[] };
    }
    return { success: true, results: [] };
  }

  async run<T>(): Promise<{ success: boolean; meta?: Record<string, unknown>; results?: T[] }> {
    if (this.sql.startsWith('INSERT INTO admin_reauth_challenges')) {
      const [id, uid, action, resourceType, resourceId, payloadHash, baselineAuthTime, issuedAtSec, challengeExpiresAt, createdAt] = this.values as any[];
      this.db.reauth.set(String(id), { id, uid, action, resource_type: resourceType, resource_id: resourceId, payload_hash: payloadHash, baseline_auth_time: baselineAuthTime, issued_at_sec: issuedAtSec, challenge_expires_at: challengeExpiresAt, used_at: null, proof_token_hash: null, proof_expires_at: null, consumed_at: null, created_at: createdAt });
      return { success: true, meta: { changes: 1 } };
    }
    if (this.sql.startsWith('DELETE FROM admin_reauth_challenges')) return { success: true, meta: { changes: 1 } };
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

class MockWebsiteDatabase implements D1DatabaseLike {
  pages = new Map<string, Row>();
  history: Row[] = [];
  reauth = new Map<string, Row>();
  staffRoles = new Map<string, Row>();

  prepare(sql: string) { return new MockStatement(sql, this); }

  async batch(statements: D1PreparedStatementLike[]) {
    const pages = new Map([...this.pages.entries()].map(([id, row]) => [id, { ...row }]));
    const history = this.history.map((row) => ({ ...row }));
    const results: Array<{ success: boolean; meta?: Record<string, unknown> }> = [];

    for (const raw of statements) {
      const statement = raw as MockStatement;
      if (statement.sql.startsWith('INSERT INTO managed_website_pages')) {
        const [id, slug, title, description, category, blocksJson, uid, email, now] = statement.values as any[];
        if ([...pages.values()].some((row) => row.slug === slug)) {
          results.push({ success: false, meta: { changes: 0 } });
          continue;
        }
        pages.set(String(id), {
          id, slug, title, description, category, blocks_json: blocksJson, status: 'draft', version: 1,
          created_by_uid: uid, created_by_email: email, updated_by_uid: uid, updated_by_email: email,
          created_at: now, updated_at: now, published_at: null,
        });
        results.push({ success: true, meta: { changes: 1 } });
      } else if (statement.sql.startsWith('UPDATE managed_website_pages SET slug=')) {
        const [slug, title, description, category, blocksJson, uid, email, now, id, expectedVersion] = statement.values as any[];
        const row = pages.get(String(id));
        const slugTaken = [...pages.values()].some((candidate) => candidate.id !== id && candidate.slug === slug);
        if (!row || row.version !== expectedVersion || slugTaken || !['draft','needs_review','unpublished'].includes(row.status)) {
          results.push({ success: true, meta: { changes: 0 } });
          continue;
        }
        Object.assign(row, {
          slug, title, description, category, blocks_json: blocksJson, status: 'draft',
          version: expectedVersion + 1, updated_by_uid: uid, updated_by_email: email,
          updated_at: now, published_at: null,
        });
        results.push({ success: true, meta: { changes: 1 } });
      } else if (statement.sql.startsWith('UPDATE managed_website_pages SET status=')) {
        const [status, uid, email, now, publishedAt, id, expectedVersion] = statement.values as any[];
        const row = pages.get(String(id));
        if (!row || row.version !== expectedVersion) {
          results.push({ success: true, meta: { changes: 0 } });
          continue;
        }
        Object.assign(row, { status, version: expectedVersion + 1, updated_by_uid: uid, updated_by_email: email, updated_at: now, published_at: publishedAt });
        results.push({ success: true, meta: { changes: 1 } });
      } else if (statement.sql.startsWith('INSERT INTO managed_website_page_history')) {
        const [pageId, version, action, snapshotJson, uid, email, now] = statement.values as any[];
        if (pages.get(String(pageId))?.version === version) {
          history.push({ page_id: pageId, version, action, snapshot_json: snapshotJson, actor_uid: uid, actor_email: email, created_at: now });
        }
        results.push({ success: true, meta: { changes: 1 } });
      } else if (statement.sql.startsWith('INSERT INTO admin_reauth_challenges')) {
        const [id, uid, action, resourceType, resourceId, payloadHash, baselineAuthTime, issuedAtSec, challengeExpiresAt, createdAt] = statement.values as any[];
        this.reauth.set(String(id), { id, uid, action, resource_type: resourceType, resource_id: resourceId, payload_hash: payloadHash, baseline_auth_time: baselineAuthTime, issued_at_sec: issuedAtSec, challenge_expires_at: challengeExpiresAt, used_at: null, proof_token_hash: null, proof_expires_at: null, consumed_at: null, created_at: createdAt });
        results.push({ success: true, meta: { changes: 1 } });
      } else {
        results.push({ success: true, meta: { changes: 1 } });
      }
    }

    this.pages = pages;
    this.history = history;
    return results;
  }
}

const encode = (value: Uint8Array | string) => Buffer.from(value).toString('base64url');

async function createAdminToken(
  privateKey: CryptoKey,
  keyId: string,
  verified = true,
  uid = PRIMARY_SUPER_ADMIN_UID,
  email = PRIMARY_SUPER_ADMIN_EMAIL,
) {
  const now = Math.floor(Date.now() / 1000);
  const header = encode(JSON.stringify({ alg: 'RS256', kid: keyId, typ: 'JWT' }));
  const payload = encode(JSON.stringify({
    aud: 'nebnotes-nepal',
    iss: 'https://securetoken.google.com/nebnotes-nepal',
    sub: uid,
    email,
    email_verified: verified,
    auth_time: now,
    iat: now,
    exp: now + 3600,
  }));
  const unsigned = header + '.' + payload;
  const signature = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', privateKey, new TextEncoder().encode(unsigned));
  return unsigned + '.' + encode(new Uint8Array(signature));
}

const makeRequest = (url: string, token?: string, init: RequestInit = {}) => new Request('https://nebnotes.local' + url, {
  ...init,
  headers: { ...(token ? { Authorization: 'Bearer ' + token } : {}), ...(init.headers || {}) },
}) as any;

async function addAdminReauthProof(
  db: MockWebsiteDatabase,
  original: Request,
  uid = PRIMARY_SUPER_ADMIN_UID,
  email = PRIMARY_SUPER_ADMIN_EMAIL,
): Promise<Request> {
  const binding = await createAdminMutationBinding(original);
  const now = Math.floor(Date.now() / 1000);
  const challenge = await createReauthChallenge({
    db,
    uid,
    ...binding,
    baselineAuthTime: now - 10,
    nowSeconds: now,
  });
  const exchanged = await exchangeReauthChallengeForProof({
    db,
    verified: {
      uid,
      email,
      emailVerified: true,
      adminClaim: false,
      claims: {
        auth_time: now + 1,
        firebase: { sign_in_provider: 'password', identities: { email: [email] } },
      },
    } as any,
    challengeId: challenge.challengeId,
    ...binding,
    nowSeconds: now + 2,
  });
  assert.equal(exchanged.ok, true, 'fresh credential verification must issue a single-use payload-bound proof');
  if (!exchanged.ok) throw new Error(exchanged.error);
  const headers = new Headers(original.headers);
  headers.set('X-Admin-Reauth-Proof', exchanged.proofToken);
  return new Request(original, { headers });
}

async function run() {
  assert.equal(normalizeWebsitePageSlug(' About-Us '), 'about-us');
  assert.equal(normalizeWebsitePageSlug('contact_2'), null);
  assert.equal(normalizeWebsitePageSlug('../admin'), null);
  assert.equal(normalizeWebsitePageSlug('two--hyphens'), null);
  assert.equal(normalizeWebsitePageSlug(''), null);

  for (const safe of ['/about', '/pages/help', 'https://nebnotes.pages.dev/contact', 'https://example.org/resource.pdf', 'mailto:nebnotes1@gmail.com', 'tel:+977123456789']) {
    assert.equal(isSafeWebsitePageUrl(safe), true, safe);
  }
  for (const unsafe of ['//evil.example/path', '/\\evil.example', 'javascript:alert(1)', 'data:text/html,hi', 'http://example.org', 'https://user:pass@example.org/path', 'file:///etc/passwd']) {
    assert.equal(isSafeWebsitePageUrl(unsafe), false, unsafe);
  }

  const valid = validateManagedWebsitePage({
    slug: 'help-centre', title: 'Help and Support', description: 'Useful support information.', category: 'help',
    blocks: [
      { id: 'intro', type: 'heading', level: 2, text: 'How can we help?' },
      { id: 'body', type: 'paragraph', text: 'Send an accurate report through the contact form.' },
      { id: 'faq', type: 'faq', items: [{ question: 'How do I submit?', answer: 'Use the contact page.' }] },
      { id: 'cta', type: 'button', text: 'Contact support', url: '/contact' },
      { id: 'separator', type: 'divider' },
    ],
  });
  assert.equal(valid.ok, true);
  if (valid.ok) assert.equal(valid.value.blocks.length, 5);

  assert.equal(validateManagedWebsitePageBlocks([
    { id: 'same', type: 'paragraph', text: 'First.' },
    { id: 'same', type: 'paragraph', text: 'Second.' },
  ]).ok, false);
  assert.equal(validateManagedWebsitePageBlocks([
    { id: 'xss', type: 'paragraph', text: '<script>alert(1)</script>' },
  ]).ok, true, 'text remains text and is not interpreted as HTML');
  assert.equal(validateManagedWebsitePageBlocks([
    { id: 'bad-link', type: 'button', text: 'Open', url: 'javascript:alert(1)' },
  ]).ok, false);
  assert.equal(validateManagedWebsitePageBlocks([
    { id: 'bad-image', type: 'image', url: 'https://example.org/photo.png', alt: '' },
  ]).ok, false);
  assert.equal(validateManagedWebsitePageBlocks([
    { id: 'bad-table', type: 'table', headers: ['A', 'B'], rows: [['only-one']] },
  ]).ok, false);
  const tooMany = Array.from({ length: 61 }, (_, index) => ({ id: 'paragraph-' + index, type: 'paragraph', text: 'Text' }));
  assert.equal(validateManagedWebsitePageBlocks(tooMany).ok, false);

  const keyPair = await crypto.subtle.generateKey(
    { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' },
    true,
    ['sign', 'verify'],
  );
  const keyId = 'website-pages-integration-test';
  const publicJwk = await crypto.subtle.exportKey('jwk', keyPair.publicKey);
  (globalThis as any).fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const requestUrl = input instanceof Request ? new URL(input.url) : new URL(input.toString());
    if (requestUrl.hostname === 'www.googleapis.com' &&
        requestUrl.pathname === '/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com') {
      return Response.json({ keys: [{ ...publicJwk, kid: keyId, alg: 'RS256', use: 'sig' }] }, { headers: { 'cache-control': 'max-age=3600' } });
    }
    if (requestUrl.hostname === 'identitytoolkit.googleapis.com' && requestUrl.pathname === '/v1/accounts:lookup') {
      const body = JSON.parse(String(init?.body || '{}')) as { idToken?: string };
      const tokenPayload = body.idToken ? JSON.parse(Buffer.from(body.idToken.split('.')[1], 'base64url').toString('utf8')) as { sub?: string; email?: string; email_verified?: boolean } : {};
      return Response.json({ users: [{ localId: tokenPayload.sub, email: tokenPayload.email, emailVerified: tokenPayload.email_verified === true, disabled: false }] });
    }
    if (requestUrl.hostname === 'firestore.googleapis.com' && requestUrl.pathname.startsWith('/v1/projects/')) return Response.json([]);
    throw new Error('Unexpected test network request: ' + requestUrl.toString());
  };
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY ||= 'website-pages-integration-test-api-key';
  const db = new MockWebsiteDatabase();
  (globalThis as any).__MOCK_ANALYTICS_DB__ = db;
  const adminToken = await createAdminToken(keyPair.privateKey, keyId);
  const unverifiedToken = await createAdminToken(keyPair.privateKey, keyId, false);
  const editorUid = 'website-page-editor-test-uid';
  const editorEmail = 'content-editor@example.test';
  const reviewerUid = 'website-page-reviewer-test-uid';
  const reviewerEmail = 'reviewer@example.test';
  db.staffRoles.set(editorUid, {
    uid: editorUid, email: editorEmail, display_name: 'Test Content Editor', role: 'CONTENT_EDITOR',
    status: 'active', assigned_by_uid: PRIMARY_SUPER_ADMIN_UID, assigned_at: new Date().toISOString(),
    updated_at: new Date().toISOString(), last_verified_at: null, notes: null,
  });
  db.staffRoles.set(reviewerUid, {
    uid: reviewerUid, email: reviewerEmail, display_name: 'Test Reviewer', role: 'REVIEWER',
    status: 'active', assigned_by_uid: PRIMARY_SUPER_ADMIN_UID, assigned_at: new Date().toISOString(),
    updated_at: new Date().toISOString(), last_verified_at: null, notes: null,
  });
  const editorToken = await createAdminToken(keyPair.privateKey, keyId, true, editorUid, editorEmail);
  const reviewerToken = await createAdminToken(keyPair.privateKey, keyId, true, reviewerUid, reviewerEmail);

  const oversized = await POST(makeRequest(API_PATH, undefined, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'cf-connecting-ip': '198.51.100.250' },
    body: ' '.repeat(256 * 1024 + 1),
  }));
  assert.equal(oversized.status, 413, 'oversized JSON bodies are rejected before parsing or authentication');

  const unauthenticated = await GET(makeRequest(API_PATH));
  assert.equal(unauthenticated.status, 401, 'website page listing requires an authenticated administrator');

  const emptyList = await GET(makeRequest(API_PATH, adminToken));
  assert.equal(emptyList.status, 200, 'owner can read the empty website-page list');
  assert.deepEqual((await emptyList.json() as any).pages, []);

  const payload = {
    slug: 'help-centre',
    title: 'Help and Support',
    description: 'How students can contact the team.',
    category: 'help',
    blocks: [{ id: 'intro', type: 'heading', level: 2, text: 'How can we help?' }, { id: 'body', type: 'paragraph', text: 'Contact the team through the feedback form.' }],
  };
  const createNoProof = await POST(makeRequest(API_PATH, adminToken, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
  }));
  assert.equal(createNoProof.status, 403, 'a valid session alone cannot create a page without fresh reauthentication');

  const createRequest = makeRequest(API_PATH, adminToken, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  const created = await POST(await addAdminReauthProof(db, createRequest));
  const createdJson = await created.json() as any;
  assert.equal(created.status, 201, 'a reauthenticated owner can create a draft page');
  assert.equal(createdJson.page.status, 'draft');
  assert.equal(createdJson.page.version, 1);
  assert.equal(db.pages.size, 1);
  assert.equal(db.history.length, 1);
  assert.equal(await getPublishedManagedWebsitePage('help-centre'), null, 'draft pages never appear publicly');

  const duplicateRequest = makeRequest(API_PATH, adminToken, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  const duplicate = await POST(await addAdminReauthProof(db, duplicateRequest));
  assert.equal(duplicate.status, 409, 'duplicate public slugs are rejected');

  const staleSaveRequest = makeRequest(API_PATH, adminToken, {
    method: 'PUT', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, id: createdJson.page.id, version: 99, title: 'Stale overwrite' }),
  });
  const staleSave = await PUT(await addAdminReauthProof(db, staleSaveRequest));
  assert.equal(staleSave.status, 409, 'optimistic concurrency rejects stale editor versions');

  const saveRequest = makeRequest(API_PATH, adminToken, {
    method: 'PUT', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, id: createdJson.page.id, version: 1, title: 'Help Centre' }),
  });
  const saved = await PUT(await addAdminReauthProof(db, saveRequest));
  const savedJson = await saved.json() as any;
  assert.equal(saved.status, 200, 'a fresh proof permits the current page version to be saved');
  assert.equal(savedJson.page.version, 2);
  assert.equal(savedJson.page.status, 'draft', 'editing invalidates review state and requires resubmission');

  const submitRequest = makeRequest(API_PATH, adminToken, {
    method: 'PATCH', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: createdJson.page.id, version: 2, status: 'needs_review' }),
  });
  const submitted = await PATCH(await addAdminReauthProof(db, submitRequest));
  const submittedJson = await submitted.json() as any;
  assert.equal(submitted.status, 200, 'draft can be submitted for editorial review');
  assert.equal(submittedJson.page.status, 'needs_review');
  assert.equal(submittedJson.page.version, 3);

  const editorApprovalAttempt = await PATCH(makeRequest(API_PATH, editorToken, {
    method: 'PATCH', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: createdJson.page.id, version: 3, status: 'approved' }),
  }));
  assert.equal(editorApprovalAttempt.status, 403, 'CONTENT_EDITOR cannot approve their own submission');

  const approveRequest = makeRequest(API_PATH, reviewerToken, {
    method: 'PATCH', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: createdJson.page.id, version: 3, status: 'approved' }),
  });
  const approved = await PATCH(await addAdminReauthProof(db, approveRequest, reviewerUid, reviewerEmail));
  const approvedJson = await approved.json() as any;
  assert.equal(approved.status, 200, 'a separately authorised REVIEWER can approve a submitted page');
  assert.equal(approvedJson.page.status, 'approved');

  const reviewerPublishAttempt = await PATCH(makeRequest(API_PATH, reviewerToken, {
    method: 'PATCH', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: createdJson.page.id, version: 4, status: 'published' }),
  }));
  assert.equal(reviewerPublishAttempt.status, 403, 'REVIEWER cannot publish without content.publish');

  const publishRequest = makeRequest(API_PATH, adminToken, {
    method: 'PATCH', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: createdJson.page.id, version: 4, status: 'published' }),
  });
  const published = await PATCH(await addAdminReauthProof(db, publishRequest));
  const publishedJson = await published.json() as any;
  assert.equal(published.status, 200, 'only an approved page can be published');
  assert.equal(publishedJson.page.status, 'published');
  const publicPage = await getPublishedManagedWebsitePage('help-centre');
  assert.equal(publicPage?.title, 'Help Centre');

  const unpublishRequest = makeRequest(API_PATH, adminToken, {
    method: 'PATCH', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: createdJson.page.id, version: 5, status: 'unpublished' }),
  });
  const unpublished = await PATCH(await addAdminReauthProof(db, unpublishRequest));
  assert.equal(unpublished.status, 200);
  assert.equal(await getPublishedManagedWebsitePage('help-centre'), null, 'unpublished content is hidden immediately');

  const archiveRequest = makeRequest(API_PATH, adminToken, {
    method: 'PATCH', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: createdJson.page.id, version: 6, status: 'archived', confirmArchive: true }),
  });
  const archived = await PATCH(await addAdminReauthProof(db, archiveRequest));
  assert.equal(archived.status, 200);
  assert.equal((await archived.json() as any).page.status, 'archived');

  const restoreRequest = makeRequest(API_PATH, adminToken, {
    method: 'PATCH', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: createdJson.page.id, version: 7, status: 'draft' }),
  });
  const restored = await PATCH(await addAdminReauthProof(db, restoreRequest));
  assert.equal(restored.status, 200);
  assert.equal((await restored.json() as any).page.status, 'draft');

  const replayPayload = { ...payload, id: createdJson.page.id, version: 8, title: 'One-time proof test' };
  const replayRequest = makeRequest(API_PATH, adminToken, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(replayPayload) });
  const proofBoundRequest = await addAdminReauthProof(db, replayRequest);
  const firstUse = await PUT(proofBoundRequest.clone());
  assert.equal(firstUse.status, 200);
  const replay = await PUT(proofBoundRequest.clone());
  assert.notEqual(replay.status, 200, 'single-use reauthentication proof cannot be replayed');
  assert.equal(db.pages.get(createdJson.page.id)?.version, 9, 'proof replay cannot cause an additional version');

  const historyResponse = await GET(makeRequest(API_PATH + '?historyFor=' + encodeURIComponent(createdJson.page.id), adminToken));
  const historyJson = await historyResponse.json() as any;
  assert.equal(historyResponse.status, 200);
  assert.equal(historyJson.history.length, 9, 'every create, save, review approval and lifecycle transition is versioned');

  const list = await GET(makeRequest(API_PATH + '?status=draft&q=help', adminToken));
  const listJson = await list.json() as any;
  assert.equal(list.status, 200);
  assert.equal(listJson.pages.length, 1, 'status and query filters are applied');

  const unverified = await GET(makeRequest(API_PATH, unverifiedToken));
  assert.notEqual(unverified.status, 200, 'unverified email accounts cannot manage website pages');

  console.log('Managed website pages integration passed: server auth, mandatory single-use reauth, slug uniqueness, optimistic concurrency, review/publish/unpublish/archive/restore, history, private drafts, public read filtering and safe structured blocks.');
}

const API_PATH = '/api/admin/website-pages';
run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
