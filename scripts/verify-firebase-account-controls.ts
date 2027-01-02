import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { deriveStudentKey } from '../web/lib/analytics/pseudonym';
import {
  FirebaseStudentUidConflictError,
  getFirebaseStudentAccountControl,
  getFirebaseStudentAccountStatus,
  listFirebaseStudentAccounts,
  needsFirebaseStudentAccountControlWrite,
  setFirebaseStudentAccountStatus,
} from '../web/lib/firebaseAccountControls';

async function main() {
  const previousProject = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const previousPepper = process.env.ANALYTICS_PSEUDONYM_PEPPER;
  process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID = 'nebnotes-nepal';
  process.env.ANALYTICS_PSEUDONYM_PEPPER = 'isolated-firebase-account-controls-pepper';

  try {
    const uid = 'firebase-student-fixture-001';
    const idToken = 'header.payload.signature';
    const headers = new Headers();
    const requestUrl = 'https://nebnotes-preview.thisiskrishnashah.workers.dev/api/admin/students';

    const active = await getFirebaseStudentAccountStatus(uid, idToken, async () => Response.json({
      name: `projects/nebnotes-nepal/databases/(default)/documents/users/${uid}`,
      fields: { accountStatus: { stringValue: 'active' } },
    }) as Response);
    assert.equal(active, 'active');

    const suspended = await getFirebaseStudentAccountStatus(uid, idToken, async () => Response.json({
      name: `projects/nebnotes-nepal/databases/(default)/documents/users/${uid}`,
      fields: { accountStatus: { stringValue: 'suspended' } },
    }) as Response);
    assert.equal(suspended, 'suspended');

    const uninitialized = await getFirebaseStudentAccountStatus(uid, idToken, async () => new Response(null, { status: 404 }));
    assert.equal(uninitialized, 'uninitialized', 'missing Firestore profile is not treated as active');

    const missingField = await getFirebaseStudentAccountStatus(uid, idToken, async () => Response.json({
      name: `projects/nebnotes-nepal/databases/(default)/documents/users/${uid}`,
      fields: { displayName: { stringValue: 'Legacy student' } },
    }) as Response);
    assert.equal(missingField, 'uninitialized', 'legacy profiles without status require owner reconciliation');

    await assert.rejects(
      getFirebaseStudentAccountStatus(uid, idToken, async () => Response.json({
        name: `projects/nebnotes-nepal/databases/(default)/documents/users/${uid}`,
        fields: { accountStatus: { stringValue: 'unknown-status' } },
      }) as Response),
      /malformed/
    );

    for (const status of [401, 403, 429, 500]) {
      await assert.rejects(
        getFirebaseStudentAccountStatus(uid, idToken, async () => new Response(null, { status })),
        new RegExp(`HTTP ${status}`),
        `Firestore GET failures must preserve HTTP ${status}`
      );
      await assert.rejects(
        setFirebaseStudentAccountStatus(uid, 'deactivated', idToken, '2026-12-27T00:00:00.000Z', async () => new Response(null, { status })),
        new RegExp(`HTTP ${status}`),
        `Firestore PATCH failures must preserve HTTP ${status}`
      );
    }
    await assert.rejects(
      getFirebaseStudentAccountStatus(uid, idToken, async () => { throw new Error('offline'); }),
      /could not reach Firestore/
    );
    await assert.rejects(
      setFirebaseStudentAccountStatus(uid, 'deactivated', idToken, '2026-12-27T00:00:00.000Z', async () => { throw new Error('offline'); }),
      /could not reach Firestore/
    );

    const captured: { url?: URL; body?: Record<string, unknown> } = {};
    const patchResponse = await setFirebaseStudentAccountStatus(uid, 'deactivated', idToken, '2026-12-27T00:00:00.000Z', async (input, init) => {
      captured.url = new URL(String(input));
      assert.equal(init?.method, 'PATCH');
      assert.equal(new Headers(init?.headers).get('authorization'), `Bearer ${idToken}`);
      captured.body = JSON.parse(String(init?.body || '{}')) as Record<string, unknown>;
      return Response.json({ name: `projects/nebnotes-nepal/databases/(default)/documents/users/${uid}` });
    });
    assert.equal(patchResponse, undefined);
    assert.ok(captured.url);
    assert.deepEqual(captured.url?.searchParams.getAll('updateMask.fieldPaths'), ['uid', 'accountStatus', 'accountStatusUpdatedAt']);
    assert.deepEqual(captured.body, {
      fields: {
        uid: { stringValue: uid },
        accountStatus: { stringValue: 'deactivated' },
        accountStatusUpdatedAt: { stringValue: '2026-12-27T00:00:00.000Z' },
      },
    });

    const otherUid = 'firebase-student-fixture-002';

    const legacyAccount = await getFirebaseStudentAccountControl(uid,idToken,async () => Response.json({
      name: `projects/nebnotes-nepal/databases/(default)/documents/users/${uid}`,
      fields: { accountStatus: { stringValue: 'deactivated' } },
    }) as Response);
    assert.equal(legacyAccount.status,'deactivated');
    assert.equal(legacyAccount.uidBackfillRequired,true,'only an absent UID field is eligible for backfill');

    const matchingUidAccount = await getFirebaseStudentAccountControl(uid,idToken,async () => Response.json({
      name: `projects/nebnotes-nepal/databases/(default)/documents/users/${uid}`,
      fields: { uid: { stringValue: uid }, accountStatus: { stringValue: 'active' } },
    }) as Response);
    assert.equal(matchingUidAccount.uidBackfillRequired,false);

    await assert.rejects(
      getFirebaseStudentAccountControl(uid,idToken,async () => Response.json({
        name: `projects/nebnotes-nepal/databases/(default)/documents/users/${uid}`,
        fields: { uid: { stringValue: otherUid }, accountStatus: { stringValue: 'active' } },
      }) as Response),
      (error: unknown) => error instanceof FirebaseStudentUidConflictError,
      'A single-profile read must reject a stored UID that conflicts with the document path'
    );

    await assert.rejects(
      getFirebaseStudentAccountControl(uid,idToken,async () => Response.json({
        name: `projects/nebnotes-nepal/databases/(default)/documents/users/${uid}`,
        fields: { uid: { stringValue: '' }, accountStatus: { stringValue: 'active' } },
      }) as Response),
      /UID field is malformed/,
      'An empty stored UID is malformed, not missing'
    );

    const authContextSource = readFileSync(new URL('../web/lib/authContext.tsx', import.meta.url), 'utf8');
    const upsertStart = authContextSource.indexOf('const upsertProfileFields =');
    const upsertEnd = authContextSource.indexOf('\\n  useEffect(', upsertStart);
    assert.ok(upsertStart >= 0 && upsertEnd > upsertStart, 'Student profile upserts must remain inspectable by the account-control regression test.');
    const upsertSource = authContextSource.slice(upsertStart, upsertEnd);
    const bootstrapCheck = upsertSource.indexOf('await assertStudentProfileBootstrapAllowed(targetUser)');
    const profileCreate = upsertSource.indexOf('transaction.set(');
    assert.ok(bootstrapCheck >= 0 && profileCreate > bootstrapCheck, 'Every missing-profile creation path must pass the server-side D1 account-status gate first.');
    assert.ok(upsertSource.includes('accountStatus: _accountStatus') && upsertSource.includes('accountStatusUpdatedAt: _accountStatusUpdatedAt'), 'Client profile upserts must strip server-controlled account-status fields.');

    const firestoreRules = readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8');
    const ownerStart = firestoreRules.indexOf('function isPrimarySuperAdmin()');
    const ownerEnd = firestoreRules.indexOf('function isStudentAccountActive()', ownerStart);
    const accountStart = firestoreRules.indexOf('function isValidAccountStatusUpdate(userId)');
    const userStart = firestoreRules.indexOf('match /users/{userId}');
    assert.ok(ownerStart >= 0 && ownerEnd > ownerStart && accountStart >= 0 && userStart > accountStart);

    const ownerRule = firestoreRules.slice(ownerStart, ownerEnd);
    const accountRule = firestoreRules.slice(accountStart, userStart);
    const userRule = firestoreRules.slice(userStart, userStart + 1100);
    const rbacServerSource = readFileSync(new URL('../web/lib/rbacServer.ts', import.meta.url), 'utf8');
    const primaryOwnerUid = rbacServerSource.match(/export const PRIMARY_SUPER_ADMIN_UID = '([^']+)'/)?.[1];
    assert.ok(primaryOwnerUid, 'the primary-owner UID must remain defined in the server authorization module');
    assert.ok(ownerRule.includes(`request.auth.uid == '${primaryOwnerUid}'`));
    assert.ok(ownerRule.includes('request.auth.token.email_verified == true'));
    assert.ok(accountRule.includes("!('uid' in resource.data) || resource.data.uid == userId"));
    assert.ok(accountRule.includes('request.resource.data.uid == userId'));
    assert.match(accountRule, /changedKeys\.hasOnly\(\s*\[\s*'uid',\s*'accountStatus',\s*'accountStatusUpdatedAt'\s*\]\s*\)/);
    assert.ok(accountRule.includes("!('uid' in resource.data)"));
    assert.match(accountRule, /request\.resource\.data\.accountStatus in \['active',\s*'deactivated',\s*'suspended',\s*'deleted'\]/);
    assert.ok(accountRule.includes('isPrimarySuperAdmin()'));
    assert.ok(userRule.includes('allow list: if isPrimarySuperAdmin()'));
    assert.ok(userRule.includes('isValidUserUpdate(userId) || isValidAccountStatusUpdate(userId)'));
    assert.ok(userRule.includes('allow delete: if false'));
    assert.ok(!userRule.includes('allow write: if true'), 'no broad /users write permission is permitted');

    const listed = await listFirebaseStudentAccounts(idToken, headers, requestUrl, async (input) => {
      const url = new URL(String(input));
      assert.equal(url.pathname.endsWith('/documents/users'), true);
      assert.equal(url.searchParams.get('pageSize'), '100');
      return Response.json({
        documents: [
          {
            name: `projects/nebnotes-nepal/databases/(default)/documents/users/${uid}`,
            fields: {
              uid: { stringValue: uid },
              accountStatus: { stringValue: 'active' },
            },
          },
          {
            name: `projects/nebnotes-nepal/databases/(default)/documents/users/${otherUid}`,
            fields: { accountStatus: { stringValue: 'deleted' } },
          },
        ],
      });
    });
    const uidKey = await deriveStudentKey(uid, headers, requestUrl);
    const otherKey = await deriveStudentKey(otherUid, headers, requestUrl);
    assert.equal(listed.get(uidKey)?.uid, uid);
    assert.equal(listed.get(uidKey)?.status, 'active');
    assert.equal(listed.get(uidKey)?.uidBackfillRequired, false);
    assert.equal(
      needsFirebaseStudentAccountControlWrite(listed.get(uidKey)!, 'active'),
      false,
      'A matching status and an existing UID do not need a Firestore write'
    );
    assert.equal(listed.get(otherKey)?.uid, otherUid);
    assert.equal(listed.get(otherKey)?.status, 'deleted');
    assert.equal(listed.get(otherKey)?.uidBackfillRequired, true);
    assert.equal(
      needsFirebaseStudentAccountControlWrite(listed.get(otherKey)!, 'deleted'),
      true,
      'A legacy profile without a UID must be repaired even when its account status already matches D1'
    );
    assert.equal(
      needsFirebaseStudentAccountControlWrite(listed.get(uidKey)!, 'suspended'),
      true,
      'A real account-status change still requires an owner write'
    );

    await assert.rejects(
      listFirebaseStudentAccounts(idToken, headers, requestUrl, async () => Response.json({
        documents: [{
          name: `projects/nebnotes-nepal/databases/(default)/documents/users/${uid}`,
          fields: {
            uid: { stringValue: otherUid },
            accountStatus: { stringValue: 'active' },
          },
        }],
      })),
      /does not match its document path/,
      'An existing mismatched UID must stop reconciliation before any account-control writes'
    );

    await assert.rejects(
      listFirebaseStudentAccounts(idToken, headers, requestUrl, async () => Response.json({
        documents: [{
          name: `projects/nebnotes-nepal/databases/(default)/documents/users/${uid}`,
          fields: {
            uid: { stringValue: '' },
            accountStatus: { stringValue: 'active' },
          },
        }],
      })),
      /UID field is malformed/,
      'An empty but present stored UID must not be mistaken for a legacy missing UID'
    );

    console.log('PASS: Firebase account controls backfill only genuinely missing legacy UIDs, reject malformed or mismatched identities, and map D1 student keys consistently.');
  } finally {
    if (previousProject === undefined) delete process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
    else process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID = previousProject;
    if (previousPepper === undefined) delete process.env.ANALYTICS_PSEUDONYM_PEPPER;
    else process.env.ANALYTICS_PSEUDONYM_PEPPER = previousPepper;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
