import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  createReauthChallenge,
  exchangeReauthChallengeForProof,
  consumeReauthProof,
  hasEmailPasswordIdentity,
} from '../web/lib/adminReauth';
import {
  PRIMARY_SUPER_ADMIN_UID,
  PRIMARY_SUPER_ADMIN_EMAIL,
  requirePermission,
} from '../web/lib/rbacServer';
import { hasPermission } from '../web/lib/rbac';
import type { D1DatabaseLike } from '../web/lib/analytics/types';
import type { VerifiedFirebaseToken } from '../web/lib/firebaseServerAuth';

type Row = Record<string, unknown>;

function createInMemoryReauthDb(): D1DatabaseLike {
  const rows = new Map<string, Row>();
  return {
    prepare(sql: string) {
      let args: unknown[] = [];
      const stmt = {
        bind(...values: unknown[]) {
          args = values;
          return stmt;
        },
        async first<T = Row>() {
          if (sql.includes('WHERE id = ?1')) {
            return (rows.get(String(args[0])) as T) ?? null;
          }
          if (sql.includes('WHERE proof_token_hash = ?1')) {
            for (const row of rows.values()) {
              if (row.proof_token_hash === args[0]) return row as T;
            }
            return null;
          }
          return null;
        },
        async run() {
          if (sql.startsWith('DELETE FROM admin_reauth_challenges')) {
            const cutoff = Number(args[0]);
            for (const [id, r] of rows.entries()) {
              if (Number(r.challenge_expires_at) < cutoff) rows.delete(id);
            }
            return { success: true, meta: { changes: 1 } };
          }
          if (sql.startsWith('INSERT INTO admin_reauth_challenges')) {
            const [id, uid, action, resourceType, resourceId, payloadHash, baselineAuthTime, issuedAtSec, challengeExpiresAt, createdAt] = args;
            rows.set(String(id), {
              id,
              uid,
              action,
              resource_type: resourceType,
              resource_id: resourceId,
              payload_hash: payloadHash,
              baseline_auth_time: baselineAuthTime,
              issued_at_sec: issuedAtSec,
              challenge_expires_at: challengeExpiresAt,
              used_at: null,
              proof_token_hash: null,
              proof_expires_at: null,
              consumed_at: null,
              created_at: createdAt,
            });
            return { success: true, meta: { changes: 1 } };
          }
          if (sql.includes('SET used_at = ?1')) {
            const [usedAt, proofHash, proofExp, id] = args;
            const row = rows.get(String(id));
            if (!row || row.used_at !== null) return { success: true, meta: { changes: 0 } };
            row.used_at = usedAt;
            row.proof_token_hash = proofHash;
            row.proof_expires_at = proofExp;
            return { success: true, meta: { changes: 1 } };
          }
          if (sql.includes('SET consumed_at = ?1')) {
            const [consumedAt, id] = args;
            const row = rows.get(String(id));
            if (!row || row.consumed_at !== null) return { success: true, meta: { changes: 0 } };
            row.consumed_at = consumedAt;
            return { success: true, meta: { changes: 1 } };
          }
          return { success: true, meta: { changes: 0 } };
        },
        async all<T = Row>() {
          return { results: Array.from(rows.values()) as T[], success: true };
        },
      };
      return stmt;
    },
    async batch(statements) {
      const out = [];
      for (const s of statements) out.push(await s.run());
      return out;
    },
  };
}

function makeVerifiedToken(overrides?: Partial<VerifiedFirebaseToken> & { authTime?: number; signInProvider?: string; hasEmailIdentity?: boolean }): VerifiedFirebaseToken {
  const nowSec = Math.floor(Date.now() / 1000);
  const authTime = overrides?.authTime ?? nowSec;
  const signInProvider = overrides?.signInProvider ?? 'password';
  const hasEmailId = overrides?.hasEmailIdentity ?? true;
  return {
    uid: overrides?.uid ?? PRIMARY_SUPER_ADMIN_UID,
    email: overrides?.email ?? PRIMARY_SUPER_ADMIN_EMAIL,
    emailVerified: overrides?.emailVerified ?? true,
    adminClaim: false,
    claims: {
      auth_time: authTime,
      firebase: {
        sign_in_provider: signInProvider,
        identities: hasEmailId ? { email: [overrides?.email ?? PRIMARY_SUPER_ADMIN_EMAIL] } : { 'google.com': ['12345'] },
      },
    },
  };
}

async function run() {
  const db = createInMemoryReauthDb();
  const nowSec = Math.floor(Date.now() / 1000);

  // 1. Challenge -> Proof -> Single-Use Consume succeeds
  const ch1 = await createReauthChallenge({
    db,
    uid: PRIMARY_SUPER_ADMIN_UID,
    action: 'site_content_publish',
    resourceType: 'school_content',
    resourceId: 'doc_1',
    payloadHash: 'hash_abc',
    baselineAuthTime: nowSec - 300,
    nowSeconds: nowSec,
  });
  const verifiedFresh = makeVerifiedToken({ authTime: nowSec + 1 });
  const ex1 = await exchangeReauthChallengeForProof({
    db,
    verified: verifiedFresh,
    challengeId: ch1.challengeId,
    action: 'site_content_publish',
    resourceType: 'school_content',
    resourceId: 'doc_1',
    payloadHash: 'hash_abc',
    nowSeconds: nowSec + 2,
  });
  assert.equal(ex1.ok, true, 'Fresh password reauth should yield proof');
  if (!ex1.ok) throw new Error('unreachable');

  // 2. Proof cannot be used for a different operation
  const wrongOp = await consumeReauthProof({
    db,
    uid: PRIMARY_SUPER_ADMIN_UID,
    proofToken: ex1.proofToken,
    action: 'roles_assign',
    resourceType: 'school_content',
    resourceId: 'doc_1',
    nowSeconds: nowSec + 3,
  });
  assert.equal(wrongOp.ok, false);
  assert.equal(wrongOp.code, 'REAUTH_PROOF_ACTION_MISMATCH');

  // 3. Proof succeeds for exact bound operation
  const goodConsume = await consumeReauthProof({
    db,
    uid: PRIMARY_SUPER_ADMIN_UID,
    proofToken: ex1.proofToken,
    action: 'site_content_publish',
    resourceType: 'school_content',
    resourceId: 'doc_1',
    nowSeconds: nowSec + 3,
  });
  assert.equal(goodConsume.ok, true);

  // 4. Replay of proof is rejected
  const replayConsume = await consumeReauthProof({
    db,
    uid: PRIMARY_SUPER_ADMIN_UID,
    proofToken: ex1.proofToken,
    action: 'site_content_publish',
    resourceType: 'school_content',
    resourceId: 'doc_1',
    nowSeconds: nowSec + 4,
  });
  assert.equal(replayConsume.ok, false);
  assert.equal(replayConsume.code, 'REAUTH_PROOF_REPLAYED');

  // 4b. Modified mutation intent (payloadHash mismatch) is rejected
  const chIntent = await createReauthChallenge({
    db,
    uid: PRIMARY_SUPER_ADMIN_UID,
    action: 'content_visibility_update',
    resourceType: 'chapter_visibility',
    resourceId: 'ch1',
    payloadHash: 'intent_enable_xyz',
    nowSeconds: nowSec,
  });
  const exIntent = await exchangeReauthChallengeForProof({
    db,
    verified: makeVerifiedToken({ authTime: nowSec + 1 }),
    challengeId: chIntent.challengeId,
    action: 'content_visibility_update',
    resourceType: 'chapter_visibility',
    resourceId: 'ch1',
    payloadHash: 'intent_enable_xyz',
    nowSeconds: nowSec + 2,
  });
  assert.equal(exIntent.ok, true);
  if (exIntent.ok) {
    const wrongIntent = await consumeReauthProof({
      db,
      uid: PRIMARY_SUPER_ADMIN_UID,
      proofToken: exIntent.proofToken,
      action: 'content_visibility_update',
      resourceType: 'chapter_visibility',
      resourceId: 'ch1',
      payloadHash: 'intent_disable_abcd',
      nowSeconds: nowSec + 3,
    });
    assert.equal(wrongIntent.ok, false);
    assert.equal(wrongIntent.code, 'REAUTH_PROOF_INTENT_MISMATCH');

    // Wrong UID is rejected
    const wrongUid = await consumeReauthProof({
      db,
      uid: 'other_admin_uid',
      proofToken: exIntent.proofToken,
      action: 'content_visibility_update',
      resourceType: 'chapter_visibility',
      resourceId: 'ch1',
      payloadHash: 'intent_enable_xyz',
      nowSeconds: nowSec + 3,
    });
    assert.equal(wrongUid.ok, false);
    assert.equal(wrongUid.code, 'REAUTH_PROOF_UID_MISMATCH');

    // Concurrent replay attempts: only ONE may succeed
    const [c1, c2] = await Promise.all([
      consumeReauthProof({
        db,
        uid: PRIMARY_SUPER_ADMIN_UID,
        proofToken: exIntent.proofToken,
        action: 'content_visibility_update',
        resourceType: 'chapter_visibility',
        resourceId: 'ch1',
        payloadHash: 'intent_enable_xyz',
        nowSeconds: nowSec + 3,
      }),
      consumeReauthProof({
        db,
        uid: PRIMARY_SUPER_ADMIN_UID,
        proofToken: exIntent.proofToken,
        action: 'content_visibility_update',
        resourceType: 'chapter_visibility',
        resourceId: 'ch1',
        payloadHash: 'intent_enable_xyz',
        nowSeconds: nowSec + 3,
      }),
    ]);
    const successCount = [c1, c2].filter((r) => r.ok).length;
    assert.equal(successCount, 1, 'Concurrent replay must allow at most 1 consumption');
  }

  // 5. Stale auth_time (session from 5 min ago) does NOT bypass password challenge
  const ch2 = await createReauthChallenge({
    db,
    uid: PRIMARY_SUPER_ADMIN_UID,
    action: 'content_visibility_update',
    resourceType: 'chapter_visibility',
    resourceId: 'ch1',
    nowSeconds: nowSec,
  });
  const staleEx = await exchangeReauthChallengeForProof({
    db,
    verified: makeVerifiedToken({ authTime: nowSec - 120 }),
    challengeId: ch2.challengeId,
    action: 'content_visibility_update',
    resourceType: 'chapter_visibility',
    resourceId: 'ch1',
    nowSeconds: nowSec + 1,
  });
  assert.equal(staleEx.ok, false);
  assert.equal(staleEx.code, 'REAUTH_STALE_AUTH_TIME');

  // 6. Google-only account without password identity is rejected
  const googleOnlyToken = makeVerifiedToken({ signInProvider: 'google.com', hasEmailIdentity: false, authTime: nowSec + 1 });
  assert.equal(hasEmailPasswordIdentity(googleOnlyToken), false);
  const googleEx = await exchangeReauthChallengeForProof({
    db,
    verified: googleOnlyToken,
    challengeId: ch2.challengeId,
    action: 'content_visibility_update',
    resourceType: 'chapter_visibility',
    resourceId: 'ch1',
    nowSeconds: nowSec + 1,
  });
  assert.equal(googleEx.ok, false);
  assert.equal(googleEx.code, 'PASSWORD_CREDENTIAL_REQUIRED');

  // 7. Expired proof is rejected
  const ch3 = await createReauthChallenge({
    db,
    uid: PRIMARY_SUPER_ADMIN_UID,
    action: 'settings_update',
    resourceType: 'platform_settings',
    nowSeconds: nowSec,
  });
  const ex3 = await exchangeReauthChallengeForProof({
    db,
    verified: makeVerifiedToken({ authTime: nowSec + 1 }),
    challengeId: ch3.challengeId,
    action: 'settings_update',
    resourceType: 'platform_settings',
    nowSeconds: nowSec + 2,
  });
  assert.equal(ex3.ok, true);
  if (ex3.ok) {
    const expiredConsume = await consumeReauthProof({
      db,
      uid: PRIMARY_SUPER_ADMIN_UID,
      proofToken: ex3.proofToken,
      action: 'settings_update',
      resourceType: 'platform_settings',
      nowSeconds: nowSec + 500,
    });
    assert.equal(expiredConsume.ok, false);
    assert.equal(expiredConsume.code, 'REAUTH_PROOF_EXPIRED');
  }

  // 8. requirePermission with requireReauthProof rejects missing proof even if auth_time is recent
  const headersNoProof = new Headers({ Authorization: 'Bearer a.b.c' });
  const noProofRes = await requirePermission(headersNoProof, 'content.publish', {
    primaryOwnerOnly: true,
    requireReauthProof: true,
    dbOverride: db,
    verifyTokenOverride: async () => makeVerifiedToken({ authTime: nowSec }),
    nowSeconds: nowSec,
  });
  assert.equal(noProofRes.authorized, false);
  assert.equal(noProofRes.code, 'REAUTH_REQUIRED');

  // 8b. A still-open pre-deployment Support Centre tab may submit one of the
  // old label-derived actions. Only the explicit support alias is accepted.
  const legacySupportChallenge = await createReauthChallenge({
    db,
    uid: PRIMARY_SUPER_ADMIN_UID,
    action: 'send_student_support_reply',
    resourceType: 'admin_portal',
    resourceId: '*',
    baselineAuthTime: nowSec - 10,
    nowSeconds: nowSec,
  });
  const legacySupportProof = await exchangeReauthChallengeForProof({
    db,
    verified: makeVerifiedToken({ authTime: nowSec + 1 }),
    challengeId: legacySupportChallenge.challengeId,
    action: 'send_student_support_reply',
    resourceType: 'admin_portal',
    resourceId: '*',
    nowSeconds: nowSec + 2,
  });
  assert.equal(legacySupportProof.ok, true, 'Legacy support client should be able to complete fresh password verification.');
  if (!legacySupportProof.ok) throw new Error('Legacy support proof was not issued.');
  const legacySupportAuth = await requirePermission(
    new Headers({
      Authorization: 'Bearer a.b.c',
      'X-Admin-Reauth-Proof': legacySupportProof.proofToken,
    }),
    'students.support',
    {
      primaryOwnerOnly: true,
      requireReauthProof: true,
      reauthBinding: {
        action: 'support_ticket_mutate',
        resourceType: 'student_support_ticket',
        resourceId: '*',
      },
      reauthBindingFallbacks: [
        { action: 'send_student_support_reply', resourceType: 'admin_portal', resourceId: '*' },
      ],
      dbOverride: db,
      verifyTokenOverride: async () => makeVerifiedToken({ authTime: nowSec + 1 }),
      nowSeconds: nowSec + 3,
    }
  );
  assert.equal(legacySupportAuth.authorized, true, 'A fresh proof from the exact legacy Support Centre reply action should be accepted.');

  // A missing migration/table for the one-use proof store must fail closed with
  // a clear 503 diagnostic instead of bubbling into a generic server error.
  const unavailableStorageChallenge = await createReauthChallenge({
    db,
    uid: PRIMARY_SUPER_ADMIN_UID,
    action: 'support_ticket_mutate',
    resourceType: 'student_support_ticket',
    resourceId: '*',
    baselineAuthTime: nowSec - 10,
    nowSeconds: nowSec + 4,
  });
  const unavailableStorageProof = await exchangeReauthChallengeForProof({
    db,
    verified: makeVerifiedToken({ authTime: nowSec + 5 }),
    challengeId: unavailableStorageChallenge.challengeId,
    action: 'support_ticket_mutate',
    resourceType: 'student_support_ticket',
    resourceId: '*',
    nowSeconds: nowSec + 6,
  });
  assert.equal(unavailableStorageProof.ok, true);
  if (!unavailableStorageProof.ok) throw new Error('Proof fixture for unavailable storage was not issued.');
  const unavailableProofDb: D1DatabaseLike = {
    prepare(sql) {
      if (sql.includes('SELECT * FROM admin_reauth_challenges')) {
        throw new Error('no such table: admin_reauth_challenges');
      }
      return db.prepare(sql);
    },
    batch: (statements) => db.batch(statements),
  };
  const unavailableStorageAuth = await requirePermission(
    new Headers({
      Authorization: 'Bearer a.b.c',
      'X-Admin-Reauth-Proof': unavailableStorageProof.proofToken,
    }),
    'students.support',
    {
      primaryOwnerOnly: true,
      requireReauthProof: true,
      reauthBinding: {
        action: 'support_ticket_mutate',
        resourceType: 'student_support_ticket',
        resourceId: '*',
      },
      dbOverride: unavailableProofDb,
      verifyTokenOverride: async () => makeVerifiedToken({ authTime: nowSec + 5 }),
      nowSeconds: nowSec + 7,
    }
  );
  assert.equal(unavailableStorageAuth.authorized, false, 'Mutations must fail closed when the one-use proof store is unavailable.');
  assert.equal(unavailableStorageAuth.status, 503);
  assert.equal(unavailableStorageAuth.diagnosticCode, 'REAUTH_STORAGE_UNAVAILABLE');

  const unrelatedSupportChallenge = await createReauthChallenge({
    db,
    uid: PRIMARY_SUPER_ADMIN_UID,
    action: 'old_unrelated_admin_action',
    resourceType: 'admin_portal',
    resourceId: '*',
    nowSeconds: nowSec,
  });
  const unrelatedSupportProof = await exchangeReauthChallengeForProof({
    db,
    verified: makeVerifiedToken({ authTime: nowSec + 1 }),
    challengeId: unrelatedSupportChallenge.challengeId,
    action: 'old_unrelated_admin_action',
    resourceType: 'admin_portal',
    resourceId: '*',
    nowSeconds: nowSec + 2,
  });
  assert.equal(unrelatedSupportProof.ok, true);
  if (unrelatedSupportProof.ok) {
    const unrelatedSupportAuth = await requirePermission(
      new Headers({
        Authorization: 'Bearer a.b.c',
        'X-Admin-Reauth-Proof': unrelatedSupportProof.proofToken,
      }),
      'students.support',
      {
        primaryOwnerOnly: true,
        requireReauthProof: true,
        reauthBinding: {
          action: 'support_ticket_mutate',
          resourceType: 'student_support_ticket',
          resourceId: '*',
        },
        reauthBindingFallbacks: [
          { action: 'send_student_support_reply', resourceType: 'admin_portal', resourceId: '*' },
        ],
        dbOverride: db,
        verifyTokenOverride: async () => makeVerifiedToken({ authTime: nowSec + 1 }),
        nowSeconds: nowSec + 3,
      }
    );
    assert.equal(unrelatedSupportAuth.authorized, false, 'Arbitrary admin_portal proofs must not pass the support allow-list.');
    assert.equal(unrelatedSupportAuth.diagnosticCode, 'REAUTH_PROOF_ACTION_MISMATCH', 'rejected proofs expose a safe diagnostic code without weakening authorization.');
  }

  // 9. Super Admin has all permissions including ACADEMIC_ADMIN coverage
  assert.equal(hasPermission('SUPER_ADMIN', 'settings.manage'), true);
  assert.equal(hasPermission('ACADEMIC_ADMIN', 'admins.manage'), false);
  assert.equal(hasPermission('STUDENT', 'dashboard.view'), false);

  // 10. Source checks: no Google popup reauth fallback in ReauthModal, SchoolContentManager, AdminCalendarManager
  const govPanels = fs.readFileSync(path.resolve('web/components/admin/AdminGovernancePanels.tsx'), 'utf8');
  const schoolMgr = fs.readFileSync(path.resolve('web/components/admin/SchoolContentManager.tsx'), 'utf8');
  const calMgr = fs.readFileSync(path.resolve('web/components/admin/AdminCalendarManager.tsx'), 'utf8');
  assert.equal(govPanels.includes('reauthenticateWithPopup'), false);
  assert.equal(schoolMgr.includes('reauthenticateWithPopup'), false);
  assert.equal(calMgr.includes('reauthenticateWithPopup'), false);

  console.log('PASS: Operation-bound password reauth proofs, replay/expiry/cross-op/Google-only blocks, RBAC, and UI checks passed.');
}

void run();
