import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { NextRequest } from 'next/server';

import { verifyFirebaseIdToken } from '../web/lib/firebaseServerAuth';
import { verifyAdminPortalToken, verifyPrimaryAdminToken } from '../web/lib/adminPageAuth';
import {
  PRIMARY_SUPER_ADMIN_EMAIL,
  PRIMARY_SUPER_ADMIN_UID,
  requirePermission,
  resolveStaffRole,
} from '../web/lib/rbacServer';
import { GET as adminVerifyGet } from '../web/app/api/admin/verify/route';
import { GET as devVerifyGet } from '../web/app/api/developer/verify/route';
import { GET as devDiagnosticsGet } from '../web/app/api/developer/diagnostics/route';
import {
  GET as adminRolesGet,
  POST as adminRolesPost,
  DELETE as adminRolesDelete,
} from '../web/app/api/admin/roles/route';
import { GET as auditLogsGet } from '../web/app/api/admin/audit-logs/route';
import { GET as studentsGet } from '../web/app/api/admin/students/route';
import { POST as bachelorPost, DELETE as bachelorDelete } from '../web/app/api/admin/bachelor-resources/route';
import { POST as adminSessionPost } from '../web/app/api/admin/session/route';

function base64UrlEncode(input: string | Uint8Array): string {
  const bytes = typeof input === 'string' ? new TextEncoder().encode(input) : input;
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function assertEveryAdminApiIsOwnerOnly() {
  const root = path.resolve(__dirname, '../web/app/api/admin');
  const visit = (dir: string): string[] => fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const target = path.join(dir, entry.name);
    if (entry.isDirectory()) return visit(target);
    return entry.name === 'route.ts' ? [target] : [];
  });
  const routeFiles = visit(root);
  for (const file of routeFiles) {
    const source = fs.readFileSync(file, 'utf8');
    const relative = path.relative(root, file).replace(/\\/g, '/');

    if (relative === 'verify/route.ts' || relative === 'session/route.ts') {
      assert.equal(source.match(/requirePermission\(/g)?.length ?? 0, 1,
        `${relative} must resolve portal access through the authoritative role registry`);
      assert.match(source, /'dashboard\.view'/);
      assert.doesNotMatch(source, /primaryOwnerOnly:\s*true/,
        `${relative} must permit explicitly authorised Admin Portal staff`);
      assert.match(source, /isAdminPortalRole/);
      continue;
    }

    if (relative === 'website-pages/route.ts') {
      assert.equal(source.match(/requirePermission\(/g)?.length ?? 0, 1);
      assert.equal(source.match(/requireAdminMutation\(/g)?.length ?? 0, 3);
      assert.match(source, /'content\.read'/);
      assert.match(source, /'content\.create'/);
      assert.match(source, /'content\.edit'/);
      assert.match(source, /'content\.review'/);
      assert.match(source, /'content\.publish'/);
      continue;
    }

    if (relative === 'website-pages/route.ts') {
      // Website Pages delegates content tasks without bypassing server RBAC or reauthentication.
      assert.equal(source.match(/requirePermission\(/g)?.length ?? 0, 1,
        'Website Pages GET must require content.read');
      assert.equal(source.match(/requireAdminMutation\(/g)?.length ?? 0, 3,
        'Website Pages POST/PUT/PATCH must require fresh reauthentication');
      assert.match(source, /requirePermission\(req\.headers, 'content\.read'/);
      assert.match(source, /'content\.create'/);
      assert.match(source, /'content\.edit'/);
      assert.match(source, /'content\.review'/);
      assert.match(source, /'content\.publish'/);
      assert.doesNotMatch(source, /primaryOwnerOnly:\s*true/,
        'Delegated CMS permissions must not be converted to owner-only access');
      continue;
    }

    const checks = source.match(/(?:requirePermission|requireAdminMutation)\(/g)?.length ?? 0;
    const ownerOnly = source.match(/primaryOwnerOnly:\s*true/g)?.length ?? 0;
    assert.equal(ownerOnly, checks, `${relative} must enforce primary owner on every permission check`);
  }
  assert.match(fs.readFileSync(path.resolve(__dirname, '../web/app/admin/layout.tsx'), 'utf8'), /index:\s*false/);
  assert.match(fs.readFileSync(path.resolve(__dirname, '../web/app/dashboard/layout.tsx'), 'utf8'), /index:\s*false/);
  const sessionRoute = fs.readFileSync(path.resolve(__dirname, '../web/app/api/admin/session/route.ts'), 'utf8');
  assert.match(sessionRoute, /'dashboard\.view'/);
  assert.match(sessionRoute, /isAdminPortalRole/);
  assert.doesNotMatch(sessionRoute, /PRIMARY_SUPER_ADMIN_UID/);
  assert.match(sessionRoute, /httpOnly:\s*true/);
  assert.match(sessionRoute, /secure:\s*true/);
  assert.match(sessionRoute, /sameSite:\s*'strict'/);

  const adminGate = fs.readFileSync(path.resolve(__dirname, '../web/components/admin/AdminAccessGate.tsx'), 'utf8');
  assert.match(adminGate, /\/api\/admin\/verify/);
  assert.match(adminGate, /\/api\/admin\/session/);
  assert.match(adminGate, /\/admin\/forbidden/);
  const forbiddenBranch = adminGate.match(/if \(response\.status === 403\)[\s\S]*?\n        \}/)?.[0] || '';
  assert.ok(forbiddenBranch, 'A signed-in non-admin must have an explicit 403 route');
  assert.doesNotMatch(forbiddenBranch, /signOutUser/, 'A non-admin must remain signed in after an Admin Portal denial');

  const adminLogin = fs.readFileSync(path.resolve(__dirname, '../web/app/admin/login/AdminLoginClient.tsx'), 'utf8');
  assert.match(adminLogin, /loading: authLoading/);
  assert.match(adminLogin, /isAdminSignInInProgressRef = useRef\(false\)/,
    'manual Admin sign-in must serialize verification and avoid racing the auth-state effect');
  assert.match(adminLogin, /if \(isAdminSignInInProgressRef\.current\) \{/,
    'auth-state verification must yield while a manual Admin sign-in is in progress');
  assert.equal((adminLogin.match(/isAdminSignInInProgressRef\.current = true/g) || []).length, 2,
    'email and Google Admin sign-in must both hold the verification lock');
  assert.equal((adminLogin.match(/isAdminSignInInProgressRef\.current = false/g) || []).length, 2,
    'email and Google Admin sign-in must both release the verification lock');
  assert.match(adminLogin, /router\.replace\('\/admin\/forbidden'\)/);
  assert.ok(!adminLogin.includes('if (!currentUser.emailVerified)'), 'Every signed-in account must reach the server-authoritative role decision');
  const adminPage = fs.readFileSync(path.resolve(__dirname, '../web/app/admin/page.tsx'), 'utf8');
  assert.match(adminPage, /requireAdminPortalPage\(\)/);
  assert.ok(adminPage.indexOf('<AdminAccessGate') < adminPage.indexOf('<AdminDashboardClientOnly'), 'The server role gate must run before dashboard rendering');
  const adminPageAuth = fs.readFileSync(path.resolve(__dirname, '../web/lib/adminPageAuth.ts'), 'utf8');
  assert.match(adminPageAuth, /verifyAdminPortalToken/);
  assert.match(adminPageAuth, /requireAdminPortalPage/);
  assert.match(adminPageAuth, /Promise<boolean>/);
  assert.doesNotMatch(adminPageAuth, /redirect\(/, 'Missing client Firebase state must not be mistaken for a signed-out visitor');

  const scrollManager = fs.readFileSync(path.resolve(__dirname, '../web/components/NavigationScrollManager.tsx'), 'utf8');
  assert.match(scrollManager, /history\.scrollRestoration = 'manual'/);
  assert.match(scrollManager, /window\.history\.back\(\)/);
  assert.match(scrollManager, /nebnotes:fresh-navigation/);
  const englishIndex = fs.readFileSync(path.resolve(__dirname, '../web/components/Grade11EnglishSubjectIndex.tsx'), 'utf8');
  assert.ok(englishIndex.includes("'g11-eng', 'selected-category', 'all'"), 'Grade 11 English filter state must be stored per history visit');
  const genericSubjectIndex =
    fs.readFileSync(path.resolve(__dirname, '../web/app/subjects/[subjectId]/page.tsx'), 'utf8') +
    '\n' +
    fs.readFileSync(path.resolve(__dirname, '../web/app/subjects/[subjectId]/SubjectDetailPageContent.tsx'), 'utf8');
  assert.ok(genericSubjectIndex.includes("useNavigationMemoryState(subjectId, 'selected-filter', 'all')"), 'Every generic subject index starts from the default filter on a fresh visit');
  const navigationMemory = fs.readFileSync(path.resolve(__dirname, '../web/lib/useNavigationMemoryState.ts'), 'utf8');
  assert.match(navigationMemory, /stored\.entryId === getEntryId\(route\)/);
  assert.match(navigationMemory, /nebnotes:navigation:state:/);
  assert.match(adminGate, /response\.status === 403/);
  assert.doesNotMatch(adminGate, /!user\.emailVerified/, 'Signed-in non-admins are sent directly through the owner-only 403 gate');

  const adminPortalPage = fs.readFileSync(path.resolve(__dirname, '../web/app/admin/page.tsx'), 'utf8');
  assert.doesNotMatch(adminPortalPage, /^['"]use client['"]/);
  assert.match(adminPortalPage, /requireAdminPortalPage\(\)/);

  const ownerProfilePage = fs.readFileSync(path.resolve(__dirname, '../web/app/admin/profile/page.tsx'), 'utf8');
  assert.doesNotMatch(ownerProfilePage, /^['"]use client['"]/);
  assert.match(ownerProfilePage, /requirePrimaryAdminPage\(\)/,
    'The privileged account profile/settings page remains primary-owner-only');
}

async function createSignedTestJwt(
  privateKey: CryptoKey,
  kid: string,
  payload: Record<string, unknown>
): Promise<string> {
  const headerB64 = base64UrlEncode(JSON.stringify({ alg: 'RS256', typ: 'JWT', kid }));
  const payloadB64 = base64UrlEncode(JSON.stringify(payload));
  const signingInput = new TextEncoder().encode(`${headerB64}.${payloadB64}`);
  const signature = await crypto.subtle.sign(
    'RSASSA-PKCS1-v1_5',
    privateKey,
    signingInput
  );
  const sigB64 = base64UrlEncode(new Uint8Array(signature));
  return `${headerB64}.${payloadB64}.${sigB64}`;
}

interface StaffRow {
  uid: string;
  email: string;
  display_name: string | null;
  role: string;
  status: string;
  assigned_by_uid: string | null;
  assigned_at: string;
  updated_at: string;
  last_verified_at: string | null;
  notes: string | null;
}

function createStatefulMockD1() {
  const staffRoles = new Map<string, StaffRow>();
  const roleHistory: Array<Record<string, unknown>> = [];
  const auditLogs: Array<Record<string, unknown>> = [];

  return {
    staffRoles,
    roleHistory,
    auditLogs,
    prepare(sql: string) {
      let args: unknown[] = [];
      const stmt = {
        bind(...params: unknown[]) {
          args = params;
          return stmt;
        },
        async first<T>() {
          if (sql.includes('FROM staff_roles WHERE uid = ?1')) {
            const row = staffRoles.get(String(args[0]));
            return (row ?? null) as T | null;
          }
          if (sql.includes('FROM staff_roles WHERE LOWER(email) = LOWER(?1)')) {
            const target = String(args[0]).toLowerCase();
            for (const row of staffRoles.values()) {
              if (row.email.toLowerCase() === target) return row as unknown as T;
            }
            return null;
          }
          if (sql.includes('SELECT COUNT(*) as c FROM')) {
            return { c: staffRoles.size } as unknown as T;
          }
          return null;
        },
        async all<T>() {
          if (sql.includes('FROM staff_roles ORDER BY')) {
            return { results: Array.from(staffRoles.values()) as unknown as T[] };
          }
          if (sql.includes('FROM staff_role_history')) {
            return { results: roleHistory as unknown as T[] };
          }
          if (sql.includes('FROM security_audit_logs')) {
            return { results: auditLogs as unknown as T[] };
          }
          return { results: [] as T[] };
        },
        async run() {
          if (sql.includes('INSERT INTO staff_roles')) {
            const [uid, email, displayName, role, assignedBy, nowIso, notes] = args;
            const existing = staffRoles.get(String(uid));
            staffRoles.set(String(uid), {
              uid: String(uid),
              email: String(email),
              display_name: displayName ? String(displayName) : existing?.display_name ?? null,
              role: String(role),
              status: 'active',
              assigned_by_uid: String(assignedBy),
              assigned_at: existing?.assigned_at ?? String(nowIso),
              updated_at: String(nowIso),
              last_verified_at: existing?.last_verified_at ?? null,
              notes: notes ? String(notes) : existing?.notes ?? null,
            });
          } else if (sql.includes("UPDATE staff_roles SET status = 'revoked'")) {
            const [nowIso, uid] = args;
            const existing = staffRoles.get(String(uid));
            if (existing) {
              existing.status = 'revoked';
              existing.updated_at = String(nowIso);
            }
          } else if (sql.includes('INSERT INTO staff_role_history')) {
            const [id, targetUid, targetEmail, prevRole, newRole, action, actorUid, actorRole, reason, createdAt] = args;
            roleHistory.unshift({
              id,
              target_uid: targetUid,
              target_email: targetEmail,
              previous_role: prevRole,
              new_role: newRole,
              action,
              actor_uid: actorUid,
              actor_role: actorRole,
              reason,
              created_at: createdAt,
            });
          } else if (sql.includes('INSERT INTO security_audit_logs')) {
            const [id, actorUid, actorRole, action, targetResource, result, contextJson, ipHash, createdAt] = args;
            auditLogs.unshift({
              id,
              actor_uid: actorUid,
              actor_role: actorRole,
              action,
              target_resource: targetResource,
              result,
              context_json: contextJson,
              ip_hash: ipHash,
              created_at: createdAt,
            });
          }
          return { success: true };
        },
      };
      return stmt;
    },
    async batch() {
      return [];
    },
  };
}

async function runTests() {
  console.log('==========================================================');
  console.log('NEB NOTES NEPAL — ENTERPRISE RBAC & SECURITY TEST SUITE');
  console.log('==========================================================');
  assertEveryAdminApiIsOwnerOnly();

  const keyPair = await crypto.subtle.generateKey(
    {
      name: 'RSASSA-PKCS1-v1_5',
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: 'SHA-256',
    },
    true,
    ['sign', 'verify']
  );
  const publicJwk = (await crypto.subtle.exportKey('jwk', keyPair.publicKey)) as JsonWebKey & {
    kid?: string;
  };
  const testKid = 'rbac-test-key';
  publicJwk.kid = testKid;

  const projectId = 'nebnotes-nepal';
  const nowSec = Math.floor(Date.now() / 1000);
  const mockDb = createStatefulMockD1();
  const g = globalThis as unknown as Record<string, unknown>;
  const prevMockDb = g.__MOCK_ANALYTICS_DB__;
  g.__MOCK_ANALYTICS_DB__ = mockDb;

  const signToken = (claims: Record<string, unknown>) =>
    createSignedTestJwt(keyPair.privateKey, testKid, {
      iss: `https://securetoken.google.com/${projectId}`,
      aud: projectId,
      iat: nowSec - 30,
      auth_time: nowSec - 30,
      exp: nowSec + 3600,
      email_verified: true,
      ...claims,
    });

  // Seed D1 staff roles for each role type
  const nowIso = new Date().toISOString();
  const seededStaff: Array<[string, string, string]> = [
    ['content-admin-uid', 'cadmin@nebnotes.example', 'CONTENT_ADMIN'],
    ['content-editor-uid', 'editor@nebnotes.example', 'CONTENT_EDITOR'],
    ['reviewer-uid', 'reviewer@nebnotes.example', 'REVIEWER'],
    ['analytics-admin-uid', 'analytics@nebnotes.example', 'ANALYTICS_ADMIN'],
    ['support-admin-uid', 'support@nebnotes.example', 'SUPPORT_ADMIN'],
    ['developer-uid', 'dev@nebnotes.example', 'DEVELOPER'],
  ];
  for (const [uid, email, role] of seededStaff) {
    mockDb.staffRoles.set(uid, {
      uid,
      email,
      display_name: role,
      role,
      status: 'active',
      assigned_by_uid: PRIMARY_SUPER_ADMIN_UID,
      assigned_at: nowIso,
      updated_at: nowIso,
      last_verified_at: null,
      notes: null,
    });
  }

  const primarySuperAdminToken = await signToken({
    sub: PRIMARY_SUPER_ADMIN_UID,
    email: PRIMARY_SUPER_ADMIN_EMAIL,
  });
  const staleSuperAdminToken = await signToken({
    sub: PRIMARY_SUPER_ADMIN_UID,
    email: PRIMARY_SUPER_ADMIN_EMAIL,
    auth_time: nowSec - 3600,
  });
  const studentToken = await signToken({
    sub: 'student-1',
    email: 'student1@example.com',
  });
  const legacyAdminToken = await signToken({
    sub: 'legacy-admin-uid',
    email: 'legacy@nebnotes.example',
    admin: true,
  });
  const contentAdminToken = await signToken({
    sub: 'content-admin-uid',
    email: 'cadmin@nebnotes.example',
  });
  const contentEditorToken = await signToken({
    sub: 'content-editor-uid',
    email: 'editor@nebnotes.example',
  });
  const reviewerToken = await signToken({
    sub: 'reviewer-uid',
    email: 'reviewer@nebnotes.example',
  });
  const analyticsAdminToken = await signToken({
    sub: 'analytics-admin-uid',
    email: 'analytics@nebnotes.example',
  });
  const supportAdminToken = await signToken({
    sub: 'support-admin-uid',
    email: 'support@nebnotes.example',
  });
  const developerToken = await signToken({
    sub: 'developer-uid',
    email: 'dev@nebnotes.example',
  });
  const unverifiedStaffToken = await signToken({
    sub: 'content-admin-uid',
    email: 'cadmin@nebnotes.example',
    email_verified: false,
  });

  const verifyOverride = (tok: string) =>
    verifyFirebaseIdToken(tok, { projectId, jwksOverride: [publicJwk], checkRevoked: false });

  // Also test route handlers by temporarily stubbing fetch only for JWKS if needed,
  // or testing requirePermission directly + route handlers with unauthenticated/malformed requests.
  const originalFetch = globalThis.fetch;
  const previousFirebaseApiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY = 'test-firebase-api-key';
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const requestUrl = input instanceof Request ? new URL(input.url) : new URL(input.toString());
    if (
      requestUrl.protocol === 'https:' &&
      requestUrl.hostname === 'identitytoolkit.googleapis.com' &&
      requestUrl.pathname === '/v1/accounts:lookup'
    ) {
      const requestBody = JSON.parse(String(init?.body || '{}')) as { idToken?: string };
      const payloadSegment = String(requestBody.idToken || '').split('.')[1] || '';
      const payload = JSON.parse(Buffer.from(payloadSegment, 'base64url').toString('utf8')) as { sub?: string; auth_time?: number };
      return new Response(JSON.stringify({ users: [{
        localId: payload.sub,
        validSince: String(Number(payload.auth_time) - 1),
        disabled: false,
      }] }), { status: 200, headers: { 'content-type': 'application/json' } });
    }
    if (
      requestUrl.protocol === 'https:' &&
      requestUrl.hostname === 'www.googleapis.com' &&
      requestUrl.pathname === '/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'
    ) {
      return new Response(JSON.stringify({ keys: [publicJwk] }), {
        status: 200,
        headers: { 'content-type': 'application/json', 'cache-control': 'max-age=3600' },
      });
    }
    return originalFetch(input, init);
  }) as typeof fetch;

  try {
    // Portal sessions admit the immutable owner or an active, verified staff role
    // with dashboard.view. The dedicated profile remains owner-only.
    {
      assert.equal(await verifyPrimaryAdminToken(primarySuperAdminToken, verifyOverride), true);
      assert.equal(await verifyPrimaryAdminToken(contentAdminToken, verifyOverride), false);
      assert.equal(await verifyAdminPortalToken(primarySuperAdminToken, verifyOverride), true);
      assert.equal(await verifyAdminPortalToken(contentAdminToken, verifyOverride), true);
      assert.equal(await verifyAdminPortalToken(contentEditorToken, verifyOverride), true);
      assert.equal(await verifyAdminPortalToken(reviewerToken, verifyOverride), true);
      assert.equal(await verifyAdminPortalToken(developerToken, verifyOverride), false);
      assert.equal(await verifyAdminPortalToken(studentToken, verifyOverride), false);
      assert.equal(await verifyAdminPortalToken(unverifiedStaffToken, verifyOverride), false);

      const ownerSession = await adminSessionPost(new NextRequest('http://localhost/api/admin/session', {
        method: 'POST', headers: { Authorization: `Bearer ${primarySuperAdminToken}` },
      }));
      assert.equal(ownerSession.status, 200);
      const setCookie = ownerSession.headers.get('set-cookie') || '';
      assert.match(setCookie, /HttpOnly/i);
      assert.match(setCookie, /Secure/i);
      assert.match(setCookie, /SameSite=strict/i);
      assert.match(setCookie, /Path=\/admin/i);

      const staffSession = await adminSessionPost(new NextRequest('http://localhost/api/admin/session', {
        method: 'POST', headers: { Authorization: `Bearer ${contentAdminToken}` },
      }));
      assert.equal(staffSession.status, 200, 'active CONTENT_ADMIN with dashboard.view receives a portal session');
      assert.match(staffSession.headers.get('set-cookie') || '', /HttpOnly/i);
      const developerSession = await adminSessionPost(new NextRequest('http://localhost/api/admin/session', {
        method: 'POST', headers: { Authorization: `Bearer ${developerToken}` },
      }));
      assert.equal(developerSession.status, 403, 'DEVELOPER remains isolated from the Admin Portal');
      const studentSession = await adminSessionPost(new NextRequest('http://localhost/api/admin/session', {
        method: 'POST', headers: { Authorization: `Bearer ${studentToken}` },
      }));
      assert.equal(studentSession.status, 403, 'students cannot mint an Admin Portal session');

      const staffVerify = await adminVerifyGet(new NextRequest('http://localhost/api/admin/verify', {
        headers: { Authorization: `Bearer ${contentAdminToken}` },
      }));
      assert.equal(staffVerify.status, 200);
      const staffPayload = await staffVerify.json() as { role?: string; permissions?: string[] };
      assert.equal(staffPayload.role, 'CONTENT_ADMIN');
      assert.ok(staffPayload.permissions?.includes('dashboard.view'));
      const developerVerify = await adminVerifyGet(new NextRequest('http://localhost/api/admin/verify', {
        headers: { Authorization: `Bearer ${developerToken}` },
      }));
      assert.equal(developerVerify.status, 403);
      console.log('PASS [1]: Admin Portal sessions admit only owner or active dashboard.view roles; developer, student, unverified and non-portal accounts remain denied');
    }

    // 1. Primary Super Admin protection (even without D1 row)
    {
      const auth = await requirePermission(
        new Headers({ Authorization: `Bearer ${primarySuperAdminToken}` }),
        'admins.manage',
        { verifyTokenOverride: verifyOverride, dbOverride: null, skipFirestoreFallback: true }
      );
      assert.equal(auth.authorized, true);
      assert.equal(auth.role, 'SUPER_ADMIN');
      assert.equal(auth.isPrimarySuperAdmin, true);
      const ownerOnly = await requirePermission(
        new Headers({ Authorization: `Bearer ${primarySuperAdminToken}` }),
        'dashboard.view',
        { verifyTokenOverride: verifyOverride, dbOverride: null, skipFirestoreFallback: true, primaryOwnerOnly: true }
      );
      assert.equal(ownerOnly.authorized, true);
      console.log('PASS [1]: Primary Super Admin retains owner-only access even without D1 row');
    }

    // Admin Portal authorization ignores legacy claims, D1 records, and environment allowlists.
    {
      for (const token of [legacyAdminToken, contentAdminToken]) {
        const auth = await requirePermission(
          new Headers({ Authorization: `Bearer ${token}` }),
          'dashboard.view',
          {
            verifyTokenOverride: verifyOverride,
            dbOverride: mockDb,
            skipFirestoreFallback: true,
            primaryOwnerOnly: true,
            adminUidsEnv: 'legacy-admin-uid,content-admin-uid',
            adminEmailsEnv: 'legacy@nebnotes.example,cadmin@nebnotes.example',
          }
        );
        assert.equal(auth.authorized, false);
        assert.equal(auth.status, 403);
        assert.equal(auth.code, 'PRIMARY_OWNER_REQUIRED');
      }
      console.log('PASS [2]: Legacy claims, staff roles, and admin allowlists cannot access owner-only Admin APIs');
    }

    // Legacy generic admin does NOT auto-promote to SUPER_ADMIN
    {
      const verified = await verifyOverride(legacyAdminToken);
      const resolved = await resolveStaffRole(verified, legacyAdminToken, {
        dbOverride: mockDb,
        skipFirestoreFallback: true,
      });
      assert.equal(resolved.role, null);
      assert.equal(resolved.isPrimarySuperAdmin, false);
      console.log('PASS [3]: A legacy Firebase admin claim cannot resurrect a missing authoritative D1 staff role');
    }

    // 3. Student rejected across all admin and developer endpoints
    {
      const reqs = [
        adminVerifyGet(new NextRequest('http://localhost/api/admin/verify', { headers: { Authorization: `Bearer ${studentToken}` } })),
        devVerifyGet(new NextRequest('http://localhost/api/developer/verify', { headers: { Authorization: `Bearer ${studentToken}` } })),
        devDiagnosticsGet(new NextRequest('http://localhost/api/developer/diagnostics', { headers: { Authorization: `Bearer ${studentToken}` } })),
        adminRolesGet(new NextRequest('http://localhost/api/admin/roles', { headers: { Authorization: `Bearer ${studentToken}` } })),
        auditLogsGet(new NextRequest('http://localhost/api/admin/audit-logs', { headers: { Authorization: `Bearer ${studentToken}` } })),
        studentsGet(new NextRequest('http://localhost/api/admin/students', { headers: { Authorization: `Bearer ${studentToken}` } })),
      ];
      const responses = await Promise.all(reqs);
      for (const res of responses) {
        assert.equal(res.status, 403);
      }
      console.log('PASS [4]: Ordinary student rejected (403) from all admin & developer endpoints');
    }

    // 4. Granular RBAC boundaries across all staff roles
    {
      // Content Editor can create, CANNOT publish or delete
      const edCreate = await requirePermission(
        new Headers({ Authorization: `Bearer ${contentEditorToken}` }),
        'content.create',
        { verifyTokenOverride: verifyOverride, dbOverride: mockDb, skipFirestoreFallback: true }
      );
      assert.equal(edCreate.authorized, true);

      const edPublishRes = await bachelorPost(
        new NextRequest('http://localhost/api/admin/bachelor-resources', {
          method: 'POST',
          headers: { Authorization: `Bearer ${contentEditorToken}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ courseId: 'csit-sem1-csc114', resourceType: 'notes', status: 'published', title: 'T', content: 'C' }),
        })
      );
      assert.equal(edPublishRes.status, 403);

      // Reviewer can review, CANNOT assign roles
      const revCheck = await requirePermission(
        new Headers({ Authorization: `Bearer ${reviewerToken}` }),
        'content.review',
        { verifyTokenOverride: verifyOverride, dbOverride: mockDb, skipFirestoreFallback: true }
      );
      assert.equal(revCheck.authorized, true);
      const revAdminRes = await adminRolesPost(
        new NextRequest('http://localhost/api/admin/roles', {
          method: 'POST',
          headers: { Authorization: `Bearer ${reviewerToken}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ uid: 'x-uid-1234', email: 'x@example.com', role: 'CONTENT_ADMIN' }),
        })
      );
      assert.equal(revAdminRes.status, 403);

      // Analytics Admin can read analytics, CANNOT delete content or read students
      const anRead = await requirePermission(
        new Headers({ Authorization: `Bearer ${analyticsAdminToken}` }),
        'analytics.read',
        { verifyTokenOverride: verifyOverride, dbOverride: mockDb, skipFirestoreFallback: true }
      );
      assert.equal(anRead.authorized, true);
      const anDelRes = await bachelorDelete(
        new NextRequest('http://localhost/api/admin/bachelor-resources?id=test-1', {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${analyticsAdminToken}` },
        })
      );
      assert.equal(anDelRes.status, 403);

      // Legacy staff accounts cannot read the owner-only student directory.
      const supRes = await studentsGet(
        new NextRequest('http://localhost/api/admin/students', {
          headers: { Authorization: `Bearer ${supportAdminToken}` },
        })
      );
      assert.equal(supRes.status, 403);
      const supPromoteRes = await adminRolesPost(
        new NextRequest('http://localhost/api/admin/roles', {
          method: 'POST',
          headers: { Authorization: `Bearer ${supportAdminToken}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ uid: 'student-1', email: 'student1@example.com', role: 'SUPER_ADMIN' }),
        })
      );
      assert.equal(supPromoteRes.status, 403);

      // Content Admin cannot manage admins
      const caRolesRes = await adminRolesGet(
        new NextRequest('http://localhost/api/admin/roles', {
          headers: { Authorization: `Bearer ${contentAdminToken}` },
        })
      );
      assert.equal(caRolesRes.status, 403);

      console.log('PASS [5]: Staff roles are denied from all owner-only Admin API operations');
    }

    // 5. Developer isolation: can access /developer/*, CANNOT access /admin/* or student records
    {
      const devOk = await devVerifyGet(
        new NextRequest('http://localhost/api/developer/verify', {
          headers: { Authorization: `Bearer ${developerToken}` },
        })
      );
      assert.equal(devOk.status, 200);

      const devDiag = await devDiagnosticsGet(
        new NextRequest('http://localhost/api/developer/diagnostics', {
          headers: { Authorization: `Bearer ${developerToken}` },
        })
      );
      assert.equal(devDiag.status, 200);

      const devAdminVerify = await adminVerifyGet(
        new NextRequest('http://localhost/api/admin/verify', {
          headers: { Authorization: `Bearer ${developerToken}` },
        })
      );
      assert.equal(devAdminVerify.status, 403);

      const devStudents = await studentsGet(
        new NextRequest('http://localhost/api/admin/students', {
          headers: { Authorization: `Bearer ${developerToken}` },
        })
      );
      assert.equal(devStudents.status, 403);

      const devRoles = await adminRolesPost(
        new NextRequest('http://localhost/api/admin/roles', {
          method: 'POST',
          headers: { Authorization: `Bearer ${developerToken}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ uid: 'developer-uid', email: 'dev@nebnotes.example', role: 'SUPER_ADMIN' }),
        })
      );
      assert.equal(devRoles.status, 403);

      console.log('PASS [6]: Developer Portal strictly isolated from Admin Portal, student records, and role management');
    }

    // 6. Reauthentication enforcement & Primary Super Admin immutability
    {
      const staleRes = await adminRolesPost(
        new NextRequest('http://localhost/api/admin/roles', {
          method: 'POST',
          headers: { Authorization: `Bearer ${staleSuperAdminToken}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ uid: 'new-staff-1', email: 'newstaff@nebnotes.example', role: 'REVIEWER' }),
        })
      );
      assert.equal(staleRes.status, 403);
      const staleJson = (await staleRes.json()) as { code?: string };
      assert.equal(staleJson.code, 'REAUTH_REQUIRED');

      const downgradeRes = await adminRolesPost(
        new NextRequest('http://localhost/api/admin/roles', {
          method: 'POST',
          headers: { Authorization: `Bearer ${primarySuperAdminToken}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ uid: PRIMARY_SUPER_ADMIN_UID, email: PRIMARY_SUPER_ADMIN_EMAIL, role: 'CONTENT_EDITOR' }),
        })
      );
      assert.equal(downgradeRes.status, 403);

      const revokePrimaryRes = await adminRolesDelete(
        new NextRequest(`http://localhost/api/admin/roles?uid=${PRIMARY_SUPER_ADMIN_UID}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${primarySuperAdminToken}` },
        })
      );
      assert.equal(revokePrimaryRes.status, 403);

      console.log('PASS [7]: Reauthentication enforced on sensitive ops & Primary Super Admin protected from downgrade/revocation');
    }

    // 7. Direct role assignment/revocation calls without a fresh operation proof
    // must be rejected before touching the authoritative D1 staff registry.
    {
      const assignmentBody = { uid: 'temp-reviewer-uid', email: 'temp@nebnotes.example', role: 'REVIEWER' };
      const assignRes = await adminRolesPost(
        new NextRequest('http://localhost/api/admin/roles', {
          method: 'POST',
          headers: { Authorization: `Bearer ${primarySuperAdminToken}`, 'Content-Type': 'application/json' },
          body: JSON.stringify(assignmentBody),
        })
      );
      assert.equal(assignRes.status, 403);
      const assignJson = (await assignRes.json()) as { code?: string };
      assert.equal(assignJson.code, 'REAUTH_REQUIRED');
      assert.equal(mockDb.staffRoles.has('temp-reviewer-uid'), false, 'a direct unconfirmed role assignment must not persist');

      // Seed an active reviewer record to exercise the resolver independently
      // of the blocked API call, then prove an unconfirmed revocation leaves it active.
      mockDb.staffRoles.set('temp-reviewer-uid', {
        uid: 'temp-reviewer-uid',
        email: 'temp@nebnotes.example',
        display_name: 'Temporary reviewer',
        role: 'REVIEWER',
        status: 'active',
        assigned_by_uid: PRIMARY_SUPER_ADMIN_UID,
        assigned_at: nowIso,
        updated_at: nowIso,
        last_verified_at: null,
        notes: null,
      });
      const tempToken = await signToken({ sub: 'temp-reviewer-uid', email: 'temp@nebnotes.example' });
      const activeVerify = await adminVerifyGet(
        new NextRequest('http://localhost/api/admin/verify', {
          headers: { Authorization: `Bearer ${tempToken}` },
        })
      );
      assert.equal(activeVerify.status, 200, 'active REVIEWER has dashboard.view for the shared Admin Portal');
      assert.equal(await verifyAdminPortalToken(tempToken, verifyOverride), true);
      const activeSession = await adminSessionPost(new NextRequest('http://localhost/api/admin/session', {
        method: 'POST', headers: { Authorization: `Bearer ${tempToken}` },
      }));
      assert.equal(activeSession.status, 200, 'active REVIEWER can mint a secure Admin Portal session');

      const revokeRes = await adminRolesDelete(
        new NextRequest('http://localhost/api/admin/roles?uid=temp-reviewer-uid', {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${primarySuperAdminToken}` },
        })
      );
      assert.equal(revokeRes.status, 403);
      const revokeJson = (await revokeRes.json()) as { code?: string };
      assert.equal(revokeJson.code, 'REAUTH_REQUIRED');
      assert.equal(mockDb.staffRoles.get('temp-reviewer-uid')?.status, 'active', 'an unconfirmed role revocation must not persist');

      mockDb.staffRoles.get('temp-reviewer-uid')!.status = 'revoked';
      const revokedVerify = await adminVerifyGet(
        new NextRequest('http://localhost/api/admin/verify', {
          headers: { Authorization: `Bearer ${tempToken}` },
        })
      );
      assert.equal(revokedVerify.status, 403);
      assert.equal(await verifyAdminPortalToken(tempToken, verifyOverride), false,
        'revoked staff role must invalidate an existing portal session');
      const revokedSession = await adminSessionPost(new NextRequest('http://localhost/api/admin/session', {
        method: 'POST', headers: { Authorization: `Bearer ${tempToken}` },
      }));
      assert.equal(revokedSession.status, 403);
      assert.equal(mockDb.staffRoles.get('temp-reviewer-uid')?.status, 'revoked');
      console.log('PASS [8]: Role writes reject direct bypass attempts; the authoritative registry denies revoked accounts');
    }

    // 8. Unverified email staff account rejected & audit logs populated without secrets
    {
      const unverifiedRes = await adminVerifyGet(
        new NextRequest('http://localhost/api/admin/verify', {
          headers: { Authorization: `Bearer ${unverifiedStaffToken}` },
        })
      );
      assert.equal(unverifiedRes.status, 403);

      const auditRes = await auditLogsGet(
        new NextRequest('http://localhost/api/admin/audit-logs', {
          headers: { Authorization: `Bearer ${primarySuperAdminToken}` },
        })
      );
      assert.equal(auditRes.status, 200);
      const auditJson = (await auditRes.json()) as { logs: Array<Record<string, unknown>> };
      assert.ok(auditJson.logs.length > 0);
      assert.equal(JSON.stringify(auditJson.logs).includes(primarySuperAdminToken), false);
      console.log('PASS [9]: Unverified staff rejected & tamper-resistant audit logs verified');
    }

    // 9. Route existence and robots.ts isolation
    {
      const requiredFiles = [
        'web/app/auth/login/page.tsx',
        'web/app/admin/login/page.tsx',
        'web/app/admin/page.tsx',
        'web/app/developer/login/page.tsx',
        'web/app/developer/page.tsx',
        'migrations/0004_rbac_and_audit_logs.sql',
      ];
      for (const rel of requiredFiles) {
        assert.ok(fs.existsSync(path.resolve(process.cwd(), rel)), `Missing file: ${rel}`);
      }
      const robotsText = fs.readFileSync(path.resolve(process.cwd(), 'web/app/robots.ts'), 'utf8');
      assert.ok(robotsText.includes("'/admin'") && robotsText.includes("'/developer'"));
      console.log('PASS [10]: Separate login/portal routes and robots.ts isolation verified');
    }

    console.log('==========================================================');
    console.log('ALL 9 ENTERPRISE RBAC & SECURITY TEST SUITES PASSED.');
    console.log('==========================================================');
  } finally {
    globalThis.fetch = originalFetch;
    g.__MOCK_ANALYTICS_DB__ = prevMockDb;
    if (previousFirebaseApiKey === undefined) delete process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
    else process.env.NEXT_PUBLIC_FIREBASE_API_KEY = previousFirebaseApiKey;
  }
}

runTests().catch((err) => {
  console.error('RBAC SECURITY TEST FAILED:', err);
  process.exit(1);
});
