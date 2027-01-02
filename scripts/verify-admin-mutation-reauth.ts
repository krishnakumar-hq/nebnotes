import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { createAdminMutationBinding } from '../web/lib/adminMutationBinding';
import { requireAdminMutation, PRIMARY_SUPER_ADMIN_UID } from '../web/lib/rbacServer';
import { createReauthChallenge, exchangeReauthChallengeForProof } from '../web/lib/adminReauth';
import type { D1DatabaseLike } from '../web/lib/analytics/types';
import type { VerifiedFirebaseToken } from '../web/lib/firebaseServerAuth';

type ChallengeRow = {
  id: string;
  uid: string;
  action: string;
  resource_type: string;
  resource_id: string;
  payload_hash: string;
  baseline_auth_time: number;
  issued_at_sec: number;
  challenge_expires_at: number;
  used_at: number | null;
  proof_token_hash: string | null;
  proof_expires_at: number | null;
  consumed_at: number | null;
  created_at: string;
};

function createProofD1(): D1DatabaseLike {
  const rows = new Map<string, ChallengeRow>();
  return {
    prepare(sql: string) {
      let args: unknown[] = [];
      const statement = {
        bind(...values: unknown[]) { args = values; return statement; },
        async first<T>() {
          if (sql.includes('FROM admin_reauth_challenges WHERE id =')) {
            return (rows.get(String(args[0])) ?? null) as T | null;
          }
          if (sql.includes('FROM admin_reauth_challenges WHERE proof_token_hash =')) {
            const row = Array.from(rows.values()).find((item) => item.proof_token_hash === String(args[0]));
            return (row ?? null) as T | null;
          }
          return null;
        },
        async run() {
          let changes = 0;
          if (sql.includes('INSERT INTO admin_reauth_challenges')) {
            const [id, uid, action, resourceType, resourceId, payloadHash, baseline, issued, expires, created] = args;
            rows.set(String(id), {
              id: String(id), uid: String(uid), action: String(action), resource_type: String(resourceType),
              resource_id: String(resourceId), payload_hash: String(payloadHash), baseline_auth_time: Number(baseline),
              issued_at_sec: Number(issued), challenge_expires_at: Number(expires), used_at: null,
              proof_token_hash: null, proof_expires_at: null, consumed_at: null, created_at: String(created),
            });
            changes = 1;
          } else if (sql.includes('SET used_at =')) {
            const [usedAt, proofHash, proofExpires, id] = args;
            const row = rows.get(String(id));
            if (row && row.used_at === null) {
              row.used_at = Number(usedAt);
              row.proof_token_hash = String(proofHash);
              row.proof_expires_at = Number(proofExpires);
              changes = 1;
            }
          } else if (sql.includes('SET consumed_at =')) {
            const [consumedAt, id] = args;
            const row = rows.get(String(id));
            if (row && row.consumed_at === null) {
              row.consumed_at = Number(consumedAt);
              changes = 1;
            }
          }
          return { meta: { changes } };
        },
      };
      return statement;
    },
    async batch() { return []; },
  } as unknown as D1DatabaseLike;
}

function verifiedOwner(authTime: number): VerifiedFirebaseToken {
  return {
    uid: PRIMARY_SUPER_ADMIN_UID,
    email: 'owner@nebnotes.example',
    emailVerified: true,
    adminClaim: false,
    claims: {
      auth_time: authTime,
      firebase: { sign_in_provider: 'password', identities: { email: ['owner@nebnotes.example'] } },
    },
  };
}

function verifiedGoogleOwner(authTime: number): VerifiedFirebaseToken {
  return {
    uid: PRIMARY_SUPER_ADMIN_UID,
    email: 'owner@nebnotes.example',
    emailVerified: true,
    adminClaim: false,
    claims: {
      auth_time: authTime,
      firebase: { sign_in_provider: 'google.com', identities: { 'google.com': ['google-subject'] } },
    },
  };
}

function walk(directory: string): string[] {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) return walk(target);
    return entry.name === 'route.ts' ? [target] : [];
  });
}

function verifyRouteCoverage() {
  const repoRoot = path.resolve(__dirname, '..');
  const apiRoot = path.join(repoRoot, 'web/app/api/admin');
  const protocolExceptions = new Set([
    'auth-events/route.ts',
    'reauth/challenge/route.ts',
    'reauth/failure/route.ts',
    'reauth/verify/route.ts',
    'session/route.ts',
    'verify-turnstile/route.ts',
    'verify/route.ts',
  ]);

  for (const file of walk(apiRoot)) {
    const source = fs.readFileSync(file, 'utf8');
    const relative = path.relative(apiRoot, file).split(path.sep).join('/');
    const permissionChecks = source.match(/\b(?:requirePermission|requireAdminMutation)\s*\(/g)?.length ?? 0;
    const ownerOnlyChecks = source.match(/primaryOwnerOnly:\s*true/g)?.length ?? 0;

    if (relative === 'session/route.ts' || relative === 'verify/route.ts') {
      assert.equal(permissionChecks, 1, `${relative}: portal bootstrap must have one server-side permission gate`);
      assert.equal(ownerOnlyChecks, 0, `${relative}: portal bootstrap must support dashboard.view delegated staff`);
      assert.match(source, /requirePermission\s*\(/);
      assert.match(source, /'dashboard\.view'/);
      assert.match(source, /isAdminPortalRole/);
      continue;
    }

    if (relative === 'website-pages/route.ts') {
      // Website Pages intentionally allows separate editor, reviewer and publisher roles.
      // Every mutation remains protected by the existing single-use payload-bound proof.
      assert.equal(permissionChecks, 4, 'Website Pages has one read guard and three mutation guards');
      assert.equal(ownerOnlyChecks, 0, 'Website Pages must use delegated roles rather than owner-only access');
      assert.equal(source.match(/requireAdminMutation\(/g)?.length ?? 0, 3,
        'every Website Pages mutation must pass through requireAdminMutation');
      assert.match(source, /'content\.create' as const/);
      assert.match(source, /'content\.edit'/);
      assert.match(source, /'content\.review' as const/);
      assert.match(source, /'content\.publish' as const/);
      continue;
    }

    assert.equal(ownerOnlyChecks, permissionChecks, `${relative}: every permission guard must bind to the server-authoritative primary owner`);
    if (source.includes('requireAdminMutation(reauthRequest')) {
      assert.match(source, /const\s+reauthRequest\s*=\s*req\.clone\(\)/,
        `${relative}: proof binding must clone the untouched Request before parsing its body`);
    }

    const hasMutationMethod = /export\s+async\s+function\s+(?:POST|PUT|PATCH|DELETE)\s*\(/.test(source);
    if (hasMutationMethod && !protocolExceptions.has(relative)) {
      assert.ok(
        source.includes('requireAdminMutation(') || source.includes('requireReauthProof: true'),
        `${relative}: every state-changing Admin API must require a server-verified, single-use password proof`
      );
    }
    if (source.includes('requireReauthProof: true')) {
      assert.ok(source.includes('reauthBinding:'), `${relative}: proof-gated routes must define a resource binding`);
      assert.ok(source.includes('payloadHash'), `${relative}: proof-gated routes must bind the exact payload`);
      assert.ok(!source.includes("payloadHash: '*'"), `${relative}: wildcard payload proofs are forbidden`);
    }
  }

  const appRoot = path.join(repoRoot, 'web/app/admin');
  for (const relative of ['page.tsx', 'profile/page.tsx', '[...slug]/page.tsx', 'python-studio/page.tsx']) {
    const source = fs.readFileSync(path.join(appRoot, relative), 'utf8');
    if (relative === 'page.tsx' || relative === '[...slug]/page.tsx') {
      assert.match(source, /requireAdminPortalPage\s*\(/,
        `${relative}: shared Admin Portal route must verify an active portal role server-side`);
    } else {
      assert.match(source, /requirePrimaryAdminPage\s*\(/,
        `${relative}: privileged owner-only page must verify the primary administrator server-side`);
    }
  }

  const rbac = fs.readFileSync(path.join(repoRoot, 'web/lib/rbacServer.ts'), 'utf8');
  assert.match(rbac, /export\s+async\s+function\s+requireAdminMutation/);
  assert.match(rbac, /createAdminMutationBinding\(request\)/);
  assert.match(rbac, /Fresh provider reauthentication is required/);
  assert.doesNotMatch(rbac, /Recent reauthentication is required for this sensitive operation/);

  const firestoreRules = fs.readFileSync(path.join(repoRoot, 'firestore.rules'), 'utf8');
  assert.match(firestoreRules, /match \/bachelor_content\/\{contentId\}[\s\S]*?allow create, update, delete: if false;/);
  assert.match(firestoreRules, /function isAdmin\(\) \{\s*return isPrimarySuperAdmin\(\);/);
  const storageRules = fs.readFileSync(path.join(repoRoot, 'storage.rules'), 'utf8');
  assert.match(storageRules, /request\.auth\.uid == 'EOEsG9lRroa5NjqAnGLSOU8VWi93'/);
  assert.equal((storageRules.match(/allow write: if false;/g) || []).length, 2, 'legacy public and protected admin upload paths must both be closed');

  const supportUi = fs.readFileSync(path.join(repoRoot, 'web/components/admin/StudentSupportCentre.tsx'), 'utf8');
  const supportApi = fs.readFileSync(path.join(repoRoot, 'web/app/api/admin/support-tickets/route.ts'), 'utf8');
  assert.match(supportUi, /createAdminMutationBinding/);
  assert.match(supportUi, /reauthBinding=\{pendingAction\?\.reauthBinding\}/);
  assert.equal(supportUi.includes("resourceId: '*'"), false, 'Support proof must not use a wildcard resource binding.');
  assert.match(supportApi, /requireAdminMutation\(reauthRequest/);
  assert.doesNotMatch(supportApi, /reauthBindingFallbacks/);

  const studioSession = fs.readFileSync(path.join(repoRoot, 'web/app/admin/python-studio/api/session/route.ts'), 'utf8');
  assert.match(studioSession, /requireReauthProof:\s*true/);
  assert.match(studioSession, /python_studio_unlock/);

  const turnstile = fs.readFileSync(path.join(repoRoot, 'web/app/api/admin/verify-turnstile/route.ts'), 'utf8');
  const authEvents = fs.readFileSync(path.join(repoRoot, 'web/app/api/admin/auth-events/route.ts'), 'utf8');
  assert.match(turnstile, /admin-login-start-identity-ip/);
  assert.match(turnstile, /admin-login-start-ip/);
  assert.doesNotMatch(authEvents, /admin-login-failure-identity-ip/, 'unauthenticated client-reported failures must not lock out accounts');

  const provider = fs.readFileSync(path.join(repoRoot, 'web/components/admin/AdminMutationReauthProvider.tsx'), 'utf8');
  assert.match(provider, /Confirm it.s you/);
  assert.match(provider, /obtainOperationReauthProof/);
  assert.match(provider, /setPassword\(''\)/);
  assert.match(provider, /REAUTH_REQUIRED/);
  assert.match(provider, /userHasGoogleCredential/);
  const reauthClient = fs.readFileSync(path.join(repoRoot, 'web/lib/adminReauthClient.ts'), 'utf8');
  const reauthServer = fs.readFileSync(path.join(repoRoot, 'web/lib/adminReauth.ts'), 'utf8');
  assert.match(reauthClient, /reauthenticateWithPopup/);
  assert.match(reauthServer, /hasSupportedReauthIdentity/);
  assert.ok(!reauthServer.includes("row.resource_id !== '*'"), 'resource bindings must be exact, not wildcard matches');
  assert.ok(!reauthServer.includes("row.payload_hash !== '*'"), 'payload bindings must be exact, not wildcard matches');
}

async function verifyOperationBindingAndServerEnforcement() {
  const now = Math.floor(Date.now() / 1000);
  const db = createProofD1();
  const baseHeaders = {
    Authorization: 'Bearer test.header.signature',
    'Content-Type': 'application/json',
  };
  const url = 'https://nebnotes.example/api/admin/site-content?mode=publish&target=chapter';
  const payload = { id: 'chapter_42', status: 'published', title: 'Chapter 42' };
  const request = new Request(url, { method: 'POST', headers: baseHeaders, body: JSON.stringify(payload) });
  const binding = await createAdminMutationBinding(request);

  const changedPayload = await createAdminMutationBinding(new Request(url, {
    method: 'POST', headers: baseHeaders, body: JSON.stringify({ ...payload, status: 'draft' }),
  }));
  const changedMethod = await createAdminMutationBinding(new Request(url, {
    method: 'DELETE', headers: baseHeaders, body: JSON.stringify(payload),
  }));
  const changedResource = await createAdminMutationBinding(new Request('https://nebnotes.example/api/admin/roles?mode=publish&target=chapter', {
    method: 'POST', headers: baseHeaders, body: JSON.stringify(payload),
  }));
  const mediaInit = await createAdminMutationBinding(new Request('https://nebnotes.example/api/admin/media', {
    method: 'POST', headers: { ...baseHeaders, 'x-media-action': 'init', 'x-file-name': 'notes.pdf' },
    body: JSON.stringify({ size: 4096, fileName: 'notes.pdf' }),
  }));
  const mediaActionChanged = await createAdminMutationBinding(new Request('https://nebnotes.example/api/admin/media', {
    method: 'POST', headers: { ...baseHeaders, 'x-media-action': 'abort', 'x-file-name': 'notes.pdf' },
    body: JSON.stringify({ size: 4096, fileName: 'notes.pdf' }),
  }));
  assert.notEqual(binding.payloadHash, changedPayload.payloadHash, 'any body-byte change must invalidate the intent hash');
  assert.notEqual(mediaInit.payloadHash, mediaActionChanged.payloadHash, 'changing a semantic action header must invalidate the proof');
  assert.notEqual(binding.action, changedMethod.action, 'changing the HTTP method must invalidate the proof binding');
  assert.notEqual(binding.resourceType, changedResource.resourceType, 'changing the endpoint must invalidate the proof binding');
  assert.equal(binding.resourceId, 'chapter_42');

  const authOptions = {
    primaryOwnerOnly: true,
    dbOverride: db,
    verifyTokenOverride: async () => verifiedOwner(now),
    nowSeconds: now,
  } as const;

  // The actual server authorization function rejects a direct API call even
  // with a fresh auth_time and a forged frontend state, because no proof exists.
  const directBypass = await requireAdminMutation(request, 'content.publish', authOptions);
  assert.equal(directBypass.authorized, false);
  assert.equal(directBypass.status, 403);
  assert.equal(directBypass.code, 'REAUTH_REQUIRED');

  const challenge = await createReauthChallenge({
    db,
    uid: PRIMARY_SUPER_ADMIN_UID,
    ...binding,
    baselineAuthTime: now - 10,
    nowSeconds: now,
  });
  const exchange = await exchangeReauthChallengeForProof({
    db,
    verified: verifiedOwner(now + 1),
    challengeId: challenge.challengeId,
    ...binding,
    nowSeconds: now + 2,
  });
  assert.equal(exchange.ok, true);
  if (!exchange.ok) throw new Error(exchange.error);

  const proofHeaders = { ...baseHeaders, 'X-Admin-Reauth-Proof': exchange.proofToken };
  const tamperedRequest = new Request(url, {
    method: 'POST',
    headers: proofHeaders,
    body: JSON.stringify({ ...payload, title: 'Changed after password verification' }),
  });
  const tampered = await requireAdminMutation(tamperedRequest, 'content.publish', {
    ...authOptions,
    verifyTokenOverride: async () => verifiedOwner(now + 1),
    nowSeconds: now + 3,
  });
  assert.equal(tampered.authorized, false);
  assert.equal(tampered.code, 'REAUTH_REQUIRED');
  assert.equal(tampered.diagnosticCode, 'REAUTH_PROOF_INTENT_MISMATCH');

  const confirmedRequest = new Request(url, { method: 'POST', headers: proofHeaders, body: JSON.stringify(payload) });
  const confirmed = await requireAdminMutation(confirmedRequest, 'content.publish', {
    ...authOptions,
    verifyTokenOverride: async () => verifiedOwner(now + 1),
    nowSeconds: now + 3,
  });
  assert.equal(confirmed.authorized, true, 'a proof tied to the exact request should authorize one mutation');

  const replay = await requireAdminMutation(new Request(url, {
    method: 'POST', headers: proofHeaders, body: JSON.stringify(payload),
  }), 'content.publish', {
    ...authOptions,
    verifyTokenOverride: async () => verifiedOwner(now + 1),
    nowSeconds: now + 4,
  });
  assert.equal(replay.authorized, false);
  assert.equal(replay.code, 'REAUTH_REQUIRED');
  assert.equal(replay.diagnosticCode, 'REAUTH_PROOF_REPLAYED');

  // Provider-native Google reauthentication produces the same strictly
  // bound, short-lived proof as Email/Password reauthentication.
  const googleDb = createProofD1();
  const googleChallenge = await createReauthChallenge({
    db: googleDb,
    uid: PRIMARY_SUPER_ADMIN_UID,
    ...binding,
    baselineAuthTime: now - 10,
    nowSeconds: now,
  });
  const googleExchange = await exchangeReauthChallengeForProof({
    db: googleDb,
    verified: verifiedGoogleOwner(now + 1),
    challengeId: googleChallenge.challengeId,
    ...binding,
    nowSeconds: now + 2,
  });
  assert.equal(googleExchange.ok, true, 'Fresh linked Google authentication must authorize one operation proof.');
  if (!googleExchange.ok) throw new Error(googleExchange.error);

  const expiredChallenge = await createReauthChallenge({
    db,
    uid: PRIMARY_SUPER_ADMIN_UID,
    ...binding,
    baselineAuthTime: now - 250,
    nowSeconds: now - 200,
  });
  const expired = await exchangeReauthChallengeForProof({
    db,
    verified: verifiedOwner(now + 1),
    challengeId: expiredChallenge.challengeId,
    ...binding,
    nowSeconds: now,
  });
  assert.equal(expired.ok, false);
  if (!expired.ok) assert.equal(expired.code, 'REAUTH_CHALLENGE_EXPIRED');
}

async function main() {
  verifyRouteCoverage();
  await verifyOperationBindingAndServerEnforcement();
  console.log('PASS: Admin API write coverage, direct-bypass rejection, payload binding, one-time proof and expiry checks');
}

void main().catch((error) => {
  console.error('FAIL: Admin mutation reauthentication security tests');
  console.error(error);
  process.exitCode = 1;
});
