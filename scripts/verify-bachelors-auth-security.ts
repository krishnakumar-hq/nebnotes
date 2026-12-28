import { BACHELOR_RESOURCES } from '../shared/data/bachelors/csitResources';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { NextRequest } from 'next/server';
import { verifyVerifiedStudentRequest } from '../web/lib/firebaseServerAuth';
import { GET as bachelorResourcesGet } from '../web/app/api/bachelors/resources/route';
import { GET as profileBootstrapGet } from '../web/app/api/auth/profile-bootstrap/route';
import { GET as publishedMcqsGet } from '../web/app/api/published-mcqs/route';
import {
  validateFullName,
  validateEmailAddress,
  validateAndNormalizePhoneNumber,
  validateCurrentCollege,
  validateSelectedSemester,
  deriveAcademicYearFromSemester,
  validateProfileImageFile,
  MAX_PROFILE_IMAGE_BYTES,
} from '../web/lib/bachelorAuthValidation';
import {
  DISPOSABLE_EMAIL_ERROR,
  getRegistrationEmailError,
  getPasswordPolicyError,
  getRegistrationPasswordError,
  isDisposableEmailAddress,
  MIN_NEW_ACCOUNT_PASSWORD_LENGTH,
} from '../web/lib/registrationSecurity';

function toBase64Url(input: Buffer | Uint8Array | string): string {
  const buf = typeof input === 'string' ? Buffer.from(input, 'utf8') : Buffer.from(input);
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

async function createSignedTestJwt(
  privateKey: CryptoKey,
  kid: string,
  payload: Record<string, unknown>
): Promise<string> {
  const header = { alg: 'RS256', typ: 'JWT', kid };
  const headerB64 = toBase64Url(JSON.stringify(header));
  const payloadB64 = toBase64Url(JSON.stringify(payload));
  const data = new TextEncoder().encode(`${headerB64}.${payloadB64}`);
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', privateKey, data);
  return `${headerB64}.${payloadB64}.${toBase64Url(new Uint8Array(sig))}`;
}

async function runTests() {
  console.log('==========================================================');
  console.log("NEB NOTES NEPAL — BACHELOR'S AUTH & ACCESS CONTROL TESTS");
  console.log('==========================================================');

  const rootDir = path.resolve(__dirname, '..');

  // 1. Cryptographic token verification & email_verified gating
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
  const testKid = 'test-bachelor-kid';
  publicJwk.kid = testKid;

  const nowSec = Math.floor(Date.now() / 1000);
  const projectId = 'nebnotes-nepal';

  const unverifiedToken = await createSignedTestJwt(keyPair.privateKey, testKid, {
    iss: `https://securetoken.google.com/${projectId}`,
    aud: projectId,
    sub: 'unverified-student-uid',
    email: 'unverified@example.com',
    email_verified: false,
    iat: nowSec - 60,
    auth_time: nowSec - 60,
    exp: nowSec + 3600,
  });

  const verifiedToken = await createSignedTestJwt(keyPair.privateKey, testKid, {
    iss: `https://securetoken.google.com/${projectId}`,
    aud: projectId,
    sub: 'verified-student-uid',
    email: 'verified@example.com',
    email_verified: true,
    iat: nowSec - 60,
    auth_time: nowSec - 60,
    exp: nowSec + 3600,
  });

  const unauthRes = await verifyVerifiedStudentRequest(new Headers());
  assert.equal(unauthRes.authorized, false);
  assert.equal(unauthRes.status, 401);

  // Mock global fetch for Google JWKS during verifyVerifiedStudentRequest
  const originalFetch = globalThis.fetch;
  const previousFirebaseApiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  const previousAnalyticsPepper = process.env.ANALYTICS_PSEUDONYM_PEPPER;
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY = 'test-firebase-api-key';
  // The centralized account-status gate now derives the same stable key used
  // by production. Supply a test-only secret so the active-account fixture
  // exercises that gate in CI without relying on development-only fallbacks.
  process.env.ANALYTICS_PSEUDONYM_PEPPER = 'isolated-bachelors-auth-test-pepper-2026';
  const mockGlobals = globalThis as unknown as Record<string, unknown>;
  const originalMockDb = mockGlobals.__MOCK_ANALYTICS_DB__;
  let mockFirebaseAccountStatus: string | null = 'active';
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
      }] }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (
      requestUrl.protocol === 'https:' &&
      requestUrl.hostname === 'www.googleapis.com' &&
      requestUrl.pathname === '/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'
    ) {
      return new Response(JSON.stringify({ keys: [publicJwk] }), {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'max-age=3600' },
      });
    }
    if (
      requestUrl.protocol === 'https:' &&
      requestUrl.hostname === 'firestore.googleapis.com' &&
      requestUrl.pathname.startsWith('/v1/projects/') &&
      requestUrl.pathname.includes('/documents/users/')
    ) {
      const uid = requestUrl.pathname.split('/').pop() || '';
      return Response.json({
        name: `projects/nebnotes-nepal/databases/(default)/documents/users/${uid}`,
        fields: mockFirebaseAccountStatus === null
          ? {}
          : { accountStatus: { stringValue: mockFirebaseAccountStatus } },
      });
    }
    if (
      requestUrl.protocol === 'https:' &&
      requestUrl.hostname === 'firestore.googleapis.com' &&
      requestUrl.pathname.startsWith('/v1/projects/') &&
      requestUrl.pathname.endsWith('/documents/users')
    ) {
      return Response.json({ documents: [] });
    }
    return originalFetch(input, init);
  }) as typeof fetch;

  try {
    const unverifiedCheck = await verifyVerifiedStudentRequest(
      new Headers({ Authorization: `Bearer ${unverifiedToken}` })
    );
    assert.equal(unverifiedCheck.authorized, false);
    assert.equal(unverifiedCheck.status, 403);
    assert.equal(unverifiedCheck.code, 'EMAIL_NOT_VERIFIED');

    mockGlobals.__MOCK_ANALYTICS_DB__ = {
      prepare: () => ({
        bind() { return this; },
        first: async () => null,
        run: async () => ({ success: true, meta: { changes: 1 } }),
        all: async () => ({ success: true, results: [] }),
      }),
      batch: async () => [],
    };
    const verifiedCheck = await verifyVerifiedStudentRequest(
      new Headers({ Authorization: `Bearer ${verifiedToken}` })
    );
    assert.equal(verifiedCheck.authorized, true);
    assert.equal(verifiedCheck.status, 200);
    assert.equal(verifiedCheck.uid, 'verified-student-uid');

    // Legacy Firestore profiles without accountStatus follow the documented
    // active-by-default policy when no D1 account-control row exists.
    mockFirebaseAccountStatus = null;
    mockGlobals.__MOCK_ANALYTICS_DB__ = {
      prepare: () => ({
        bind() { return this; },
        first: async () => null,
        run: async () => ({ success: true, meta: { changes: 1 } }),
        all: async () => ({ success: true, results: [] }),
      }),
      batch: async () => [],
    };
    const legacyProfileWithoutD1 = await verifyVerifiedStudentRequest(
      new Headers({ Authorization: `Bearer ${verifiedToken}` })
    );
    assert.equal(legacyProfileWithoutD1.authorized, true);
    assert.equal(legacyProfileWithoutD1.status, 200);

    // An explicit active D1 row also permits a verified legacy profile.
    mockGlobals.__MOCK_ANALYTICS_DB__ = {
      prepare: () => ({
        bind() { return this; },
        first: async () => ({ account_status: 'active', deleted_at: null }),
        run: async () => ({ success: true, meta: { changes: 1 } }),
        all: async () => ({ success: true, results: [] }),
      }),
      batch: async () => [],
    };
    const legacyProfileActive = await verifyVerifiedStudentRequest(
      new Headers({ Authorization: `Bearer ${verifiedToken}` })
    );
    assert.equal(legacyProfileActive.authorized, true);
    assert.equal(legacyProfileActive.status, 200);

    // D1 restrictions always win even when the Firestore profile is legacy/uninitialized.
    mockGlobals.__MOCK_ANALYTICS_DB__ = {
      prepare: () => ({
        bind() { return this; },
        first: async () => ({ account_status: 'suspended', deleted_at: null }),
        run: async () => ({ success: true, meta: { changes: 1 } }),
        all: async () => ({ success: true, results: [] }),
      }),
      batch: async () => [],
    };
    const legacyProfileSuspended = await verifyVerifiedStudentRequest(
      new Headers({ Authorization: `Bearer ${verifiedToken}` })
    );
    assert.equal(legacyProfileSuspended.authorized, false);
    assert.equal(legacyProfileSuspended.status, 403);
    assert.equal(legacyProfileSuspended.code, 'STUDENT_ACCOUNT_SUSPENDED');

    // An explicit Firebase suspension also remains effective when D1 is active.
    mockFirebaseAccountStatus = 'suspended';
    mockGlobals.__MOCK_ANALYTICS_DB__ = {
      prepare: () => ({
        bind() { return this; },
        first: async () => ({ account_status: 'active', deleted_at: null }),
        run: async () => ({ success: true, meta: { changes: 1 } }),
        all: async () => ({ success: true, results: [] }),
      }),
      batch: async () => [],
    };
    const firebaseSuspended = await verifyVerifiedStudentRequest(
      new Headers({ Authorization: `Bearer ${verifiedToken}` })
    );
    assert.equal(firebaseSuspended.authorized, false);
    assert.equal(firebaseSuspended.status, 403);
    assert.equal(firebaseSuspended.code, 'STUDENT_ACCOUNT_SUSPENDED');
    mockFirebaseAccountStatus = 'active';

    const profileBootstrapUnauthenticated = await profileBootstrapGet(
      new NextRequest('https://nebnotes.pages.dev/api/auth/profile-bootstrap')
    );
    assert.equal(profileBootstrapUnauthenticated.status, 401);

    // A missing D1 row follows the existing new/untouched-account policy.
    const profileBootstrapNewAccount = await profileBootstrapGet(
      new NextRequest('https://nebnotes.pages.dev/api/auth/profile-bootstrap', {
        headers: { Authorization: `Bearer ${verifiedToken}` },
      })
    );
    assert.equal(profileBootstrapNewAccount.status, 200);

    // Existing restrictive D1 account states must block baseline creation.
    mockGlobals.__MOCK_ANALYTICS_DB__ = {
      prepare: () => ({
        bind() { return this; },
        first: async () => ({ account_status: 'suspended', deleted_at: null }),
        run: async () => ({ success: true, meta: { changes: 1 } }),
        all: async () => ({ success: true, results: [] }),
      }),
      batch: async () => [],
    };
    const suspendedProfileBootstrap = await profileBootstrapGet(
      new NextRequest('https://nebnotes.pages.dev/api/auth/profile-bootstrap', {
        headers: { Authorization: `Bearer ${verifiedToken}` },
      })
    );
    assert.equal(suspendedProfileBootstrap.status, 403);

    mockGlobals.__MOCK_ANALYTICS_DB__ = {
      prepare: () => ({
        bind() { return this; },
        first: async () => ({ account_status: 'active', deleted_at: '2026-12-27T00:00:00.000Z' }),
        run: async () => ({ success: true, meta: { changes: 1 } }),
        all: async () => ({ success: true, results: [] }),
      }),
      batch: async () => [],
    };
    const deletedProfileBootstrap = await profileBootstrapGet(
      new NextRequest('https://nebnotes.pages.dev/api/auth/profile-bootstrap', {
        headers: { Authorization: `Bearer ${verifiedToken}` },
      })
    );
    assert.equal(deletedProfileBootstrap.status, 403);

    mockGlobals.__MOCK_ANALYTICS_DB__ = {
      prepare: () => ({
        bind() { return this; },
        first: async () => null,
        run: async () => ({ success: true, meta: { changes: 1 } }),
        all: async () => ({ success: true, results: [] }),
      }),
      batch: async () => [],
    };
    console.log('PASS [1b]: Missing-profile bootstrap permits active/new accounts but blocks suspended/deleted D1 accounts');
    console.log('PASS [1]: Verified student token enforcement rejects unauthenticated (401) & unverified (403)');

    // 2. /api/bachelors/resources access policy tests
    // Missing D1 must fail closed rather than falling back to a legacy Firestore copy.
    mockGlobals.__MOCK_ANALYTICS_DB__ = undefined;
    const noD1Unit1 = await bachelorResourcesGet(
      new NextRequest('https://nebnotes.pages.dev/api/bachelors/resources?courseId=csit-2079-csc115&unitNumber=1')
    );
    assert.equal(noD1Unit1.status, 503);
    console.log('PASS [2]: Missing managed-content D1 returns 503 instead of merging legacy resources');

    // With an available empty D1, static Unit 1 and verified protected resources retain their supported behavior.
    mockGlobals.__MOCK_ANALYTICS_DB__ = {
      prepare: () => ({ bind() { return this; }, all: async () => ({ success: true, results: [] }), first: async () => null, run: async () => ({ success: true }) }),
      batch: async () => [],
    };
    // Sem 1 Unit 1 (visitor) -> 200
    const sem1u1 = await bachelorResourcesGet(
      new NextRequest('https://nebnotes.pages.dev/api/bachelors/resources?courseId=csit-2079-csc115&unitNumber=1')
    );
    assert.equal(sem1u1.status, 200);

    // Sem 8 Unit 1 (visitor) -> 200
    const sem8u1 = await bachelorResourcesGet(
      new NextRequest('https://nebnotes.pages.dev/api/bachelors/resources?courseId=csit-2079-csc478&unitNumber=1')
    );
    assert.equal(sem8u1.status, 200);

    // Visitor Unit 2 -> 401
    const visitorU2 = await bachelorResourcesGet(
      new NextRequest('https://nebnotes.pages.dev/api/bachelors/resources?courseId=csit-2079-csc115&unitNumber=2')
    );
    assert.equal(visitorU2.status, 401);

    // Visitor Unit 5 -> 401
    const visitorU5 = await bachelorResourcesGet(
      new NextRequest('https://nebnotes.pages.dev/api/bachelors/resources?courseId=csit-2079-csc115&unitNumber=5')
    );
    assert.equal(visitorU5.status, 401);

    // Unverified user Unit 5 -> 403
    const unverifiedU5 = await bachelorResourcesGet(
      new NextRequest('https://nebnotes.pages.dev/api/bachelors/resources?courseId=csit-2079-csc115&unitNumber=5', {
        headers: { Authorization: `Bearer ${unverifiedToken}` },
      })
    );
    assert.equal(unverifiedU5.status, 403);
    const unverifiedBody = (await unverifiedU5.json()) as { code?: string };
    assert.equal(unverifiedBody.code, 'EMAIL_NOT_VERIFIED');

    // Course-wide fetch without auth -> Unit 1 only, restrictedUnitsLocked: true
    const courseWideVisitor = await bachelorResourcesGet(
      new NextRequest('https://nebnotes.pages.dev/api/bachelors/resources?courseId=csit-2079-csc115')
    );
    assert.equal(courseWideVisitor.status, 200);
    const cwBody = (await courseWideVisitor.json()) as {
      resources: Array<{ unitNumber?: number }>;
      restrictedUnitsLocked: boolean;
    };
    assert.equal(cwBody.restrictedUnitsLocked, true);
    assert.ok(cwBody.resources.some((r) => r.unitNumber === 1));
    assert.ok(
      cwBody.resources.every(
        (r) => r.unitNumber === 1 || r.id === 'csit-2079-csc115-practical-lab-reports'
      )
    );

    // Verified student Unit 5 -> 200 with Unit 5 content
    const verifiedU5 = await bachelorResourcesGet(
      new NextRequest('https://nebnotes.pages.dev/api/bachelors/resources?courseId=csit-2079-csc115&unitNumber=5', {
        headers: { Authorization: `Bearer ${verifiedToken}` },
      })
    );
    assert.equal(verifiedU5.status, 200);
    const verifiedBody = (await verifiedU5.json()) as {
      resources: Array<{ unitNumber?: number; id: string }>;
      restrictedUnitsLocked: boolean;
    };
    assert.equal(verifiedBody.restrictedUnitsLocked, false);
    assert.ok(verifiedBody.resources.length > 0);
    assert.ok(verifiedBody.resources.every((r) => r.unitNumber === 5));
    console.log('PASS [2]: /api/bachelors/resources allows Unit 1 publicly and gates Unit 2+ to verified students');

    // 3. Published CSIT MCQ reads must follow the same Unit 1 public / Unit 2+ verified policy.
    const csitMcqUnit1 = await publishedMcqsGet(
      new NextRequest('https://nebnotes.pages.dev/api/published-mcqs?programme=csit&courseId=csit-2079-csc115&unitId=csit-2079-csc115-u1')
    );
    assert.equal(csitMcqUnit1.status, 200);

    const csitMcqUnit2Visitor = await publishedMcqsGet(
      new NextRequest('https://nebnotes.pages.dev/api/published-mcqs?programme=csit&courseId=csit-2079-csc115&unitId=csit-2079-csc115-u2')
    );
    assert.equal(csitMcqUnit2Visitor.status, 401);

    const csitMcqUnit2Unverified = await publishedMcqsGet(
      new NextRequest('https://nebnotes.pages.dev/api/published-mcqs?programme=csit&courseId=csit-2079-csc115&unitId=csit-2079-csc115-u2', {
        headers: { Authorization: `Bearer ${unverifiedToken}` },
      })
    );
    assert.equal(csitMcqUnit2Unverified.status, 403);
    const mcqUnverifiedBody = (await csitMcqUnit2Unverified.json()) as { code?: string };
    assert.equal(mcqUnverifiedBody.code, 'EMAIL_NOT_VERIFIED');

    const csitMcqUnit2Verified = await publishedMcqsGet(
      new NextRequest('https://nebnotes.pages.dev/api/published-mcqs?programme=csit&courseId=csit-2079-csc115&unitId=csit-2079-csc115-u2', {
        headers: { Authorization: `Bearer ${verifiedToken}` },
      })
    );
    assert.equal(csitMcqUnit2Verified.status, 200);
    assert.match(csitMcqUnit2Verified.headers.get('cache-control') || '', /no-store/);

    const publicSchoolMcqs = await publishedMcqsGet(
      new NextRequest('https://nebnotes.pages.dev/api/published-mcqs?programme=school&grade=12&stream=Science&subjectId=g12-sci-physics&chapterId=g12-phy-c01')
    );
    assert.equal(publicSchoolMcqs.status, 200);
    console.log('PASS [3]: Published MCQ API keeps school and CSIT Unit 1 public, blocks CSIT Unit 2+ without verified email');

    const verificationPageSource = fs.readFileSync(path.join(rootDir, 'web/app/auth/verify-email/page.tsx'), 'utf8');
    assert.match(
      verificationPageSource,
      /reloadUserRef\.current\(\)[\s\S]*?refreshed\.getIdToken\(true\)/,
      'Verification status refresh must force-refresh the Firebase ID token before protected requests continue'
    );
    assert.ok(
      verificationPageSource.includes('}, [verifiedParam, user?.uid, user?.emailVerified]);'),
      'Verification status polling must not depend on the unstable reloadUser callback'
    );
    console.log('PASS [4]: reloadUser refreshes ID token after verification changes');
  } finally {
    globalThis.fetch = originalFetch;
    mockGlobals.__MOCK_ANALYTICS_DB__ = originalMockDb;
    if (previousFirebaseApiKey === undefined) delete process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
    else process.env.NEXT_PUBLIC_FIREBASE_API_KEY = previousFirebaseApiKey;
    if (previousAnalyticsPepper === undefined) delete process.env.ANALYTICS_PSEUDONYM_PEPPER;
    else process.env.ANALYTICS_PSEUDONYM_PEPPER = previousAnalyticsPepper;
  }

  // 3. Static bundle & public asset hygiene
  assert.ok(
    BACHELOR_RESOURCES.every((r) => r.unitNumber === 1),
    'Public static BACHELOR_RESOURCES must never contain Unit 2+ items'
  );
  const bachelorsIndexSrc = fs.readFileSync(
    path.join(rootDir, 'shared/data/bachelors/index.ts'),
    'utf8'
  );
  assert.ok(!bachelorsIndexSrc.includes('csitCsc115Unit5'), 'index.ts must not export Unit 5');
  assert.ok(
    !bachelorsIndexSrc.includes('serverProtectedResources'),
    'index.ts must not import serverProtectedResources'
  );
  const publicCsc115Dir = path.join(rootDir, 'web/public/images/csit/csc115');
  if (fs.existsSync(publicCsc115Dir)) {
    const publicFiles = fs.readdirSync(publicCsc115Dir);
    assert.ok(
      publicFiles.every((f) => !f.startsWith('unit5-')),
      'Public images folder must not contain Unit 2+ assets'
    );
  }
  console.log('PASS [3]: Client bundle & public asset hygiene verified (zero Unit 2+ leaks)');

  // 4. Firestore & Storage rules verification
  const firebaseConfig = JSON.parse(fs.readFileSync(path.join(rootDir, 'firebase.json'), 'utf8')) as {
    firestore?: { rules?: string };
  };
  assert.equal(firebaseConfig.firestore?.rules, 'firestore.rules', 'Firebase CLI must deploy the reviewed repository Firestore rules file.');
  const firestoreRules = fs.readFileSync(path.join(rootDir, 'firestore.rules'), 'utf8');
  assert.ok(firestoreRules.includes('resource.data.unitNumber == 1'));
  assert.ok(
    firestoreRules.includes('isEmailVerified() && isStudentAccountActive() && resource.data.unitNumber is int && resource.data.unitNumber >= 2')
  );
  assert.ok(firestoreRules.includes('function isValidAccountStatusUpdate(userId)'), 'only primary-owner account-control updates are allowed');
  assert.ok(firestoreRules.includes("(!('uid' in resource.data) || resource.data.uid == userId)"), 'the primary owner may repair a legacy profile with no stored uid, but not overwrite a mismatched uid');
  assert.ok(firestoreRules.includes("changedKeys.hasOnly([\n          'uid',\n          'accountStatus',\n          'accountStatusUpdatedAt'"), 'account-control updates may touch only the stored UID and account status fields');
  assert.ok(firestoreRules.includes("(!changedKeys.hasAny(['uid']) || !('uid' in resource.data))"), 'existing UID values cannot be changed by reconciliation');
  assert.ok(!firestoreRules.includes('isValidStudentAccountInitialization'), 'students cannot self-initialize a legacy account status as active');
  assert.ok(firestoreRules.includes("&& exists(userPath)"), 'missing profile documents are denied');
  assert.ok(firestoreRules.includes("get(userPath).data.accountStatus == 'active'"), 'Firestore protected reads require explicit active status');
  assert.ok(firestoreRules.includes('selectedSemester'));

  const storageRules = fs.readFileSync(path.join(rootDir, 'storage.rules'), 'utf8');
  assert.ok(storageRules.includes('match /bachelors/public/unit-1/{allPaths=**}'));
  assert.ok(storageRules.includes('match /bachelors/protected/{allPaths=**}'));
  assert.ok(storageRules.includes('match /profile-pictures/{userId}/{fileName}'));
  assert.ok(storageRules.includes('request.auth.uid == userId'));
  assert.ok(storageRules.includes('5 * 1024 * 1024'));
  console.log('PASS [4]: Firestore & Storage rules enforce Unit 1 public, Unit 2+ verified, owner-only profile & 5MB image');

  // 5. Registration validation & normalization tests
  assert.equal(validateFullName('   ').valid, false);
  assert.equal(validateFullName('  Aayush Sharma  ').value, 'Aayush Sharma');
  assert.equal(validateEmailAddress('bad-email').valid, false);
  assert.equal(validateEmailAddress('student@example.com').valid, true);
  assert.equal(isDisposableEmailAddress(' Student@YOPMAIL.COM '), true);
  assert.equal(isDisposableEmailAddress('student@child.mailinator.com'), true);
  assert.equal(isDisposableEmailAddress('student@mailinator.com.'), true);
  assert.equal(getRegistrationEmailError('student@10minutemail.com'), DISPOSABLE_EMAIL_ERROR);
  assert.equal(isDisposableEmailAddress('student+school@gmail.com'), false);
  assert.equal(isDisposableEmailAddress('student@outlook.com'), false);
  assert.equal(isDisposableEmailAddress('student@yahoo.com'), false);
  assert.equal(isDisposableEmailAddress('student@college.edu.np'), false);
  assert.equal(isDisposableEmailAddress('student@simplelogin.com'), false);
  assert.equal(MIN_NEW_ACCOUNT_PASSWORD_LENGTH, 10);
  // The shared validator used by registration and administrator password changes has one policy.
  assert.equal(getPasswordPolicyError('Abcdef12!@'), null);
  assert.match(getPasswordPolicyError('Abcdef1!@') || '', /at least 10 characters/);
  assert.match(getPasswordPolicyError('abcdefgh12!'), /uppercase/);
  // Valid 10-character password with all 4 classes
  assert.equal(getRegistrationPasswordError('Abcdef12!@'), null);
  // Valid password longer than 10 characters
  assert.equal(getRegistrationPasswordError('NebNotes2026#Secure'), null);
  assert.equal(getRegistrationPasswordError('Aa1!'.repeat(100)), null);
  // 9-character password rejected
  assert.match(getRegistrationPasswordError('Abcdef1!@') || '', /at least 10 characters/);
  // Missing uppercase rejected
  assert.match(getRegistrationPasswordError('abcdef12!@') || '', /uppercase/);
  // Missing lowercase rejected
  assert.match(getRegistrationPasswordError('ABCDEF12!@') || '', /lowercase/);
  // Missing number rejected
  assert.match(getRegistrationPasswordError('Abcdefgh!@') || '', /numerical digit/);
  // Missing special symbol rejected
  assert.match(getRegistrationPasswordError('Abcdef1234') || '', /special symbol/);
  // Letters and numbers only rejected
  assert.match(getRegistrationPasswordError('NebNotes1234') || '', /special symbol/);
  assert.equal(validateAndNormalizePhoneNumber('+977 12345').valid, false);
  assert.equal(validateAndNormalizePhoneNumber('+977 9841234567').value, '+977 9841234567');
  assert.equal(validateAndNormalizePhoneNumber('+91 98765-43210').value, '+91 9876543210');
  assert.equal(validateCurrentCollege('  ').valid, false);
  assert.equal(validateCurrentCollege('  ASCOL  ').value, 'ASCOL');
  assert.equal(validateSelectedSemester(0).valid, false);
  assert.equal(validateSelectedSemester(9).valid, false);
  assert.equal(validateSelectedSemester(5).value, 5);
  assert.equal(deriveAcademicYearFromSemester(5), 3);
  assert.equal(validateProfileImageFile({ type: 'application/pdf', size: 1024 }).valid, false);
  assert.equal(
    validateProfileImageFile({ type: 'image/png', size: MAX_PROFILE_IMAGE_BYTES + 1 }).valid,
    false
  );
  assert.equal(validateProfileImageFile({ type: 'image/webp', size: 512000 }).valid, true);
  console.log('PASS [5]: Registration validation, phone normalization, and profile image checks verified');

  console.log('==========================================================');
  console.log("ALL BACHELOR'S AUTH & ACCESS CONTROL TESTS PASSED.");
  console.log('==========================================================');
}

runTests().catch((err) => {
  console.error('TEST FAILURE:', err);
  process.exit(1);
});
