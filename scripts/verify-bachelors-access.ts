import assert from 'node:assert/strict';
import { Buffer } from 'node:buffer';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { GET as getResources } from '../web/app/api/bachelors/resources/route';
import { CSC115_PRACTICAL_RESOURCES } from '../shared/data/bachelors/csitCsc115Practicals';
import { filterCourseWideResources } from '../shared/data/bachelors/resourceAccessPolicy';
import { PRIMARY_SUPER_ADMIN_EMAIL, PRIMARY_SUPER_ADMIN_UID } from '../web/lib/rbacServer';

const enc = (value: Uint8Array | string) => Buffer.from(value).toString('base64url');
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
  (globalThis as any).fetch = async (input: RequestInfo | URL) => {
    const target = String(input);
    if (target.includes('service_accounts/v1/jwk/securetoken@system.gserviceaccount.com')) return Response.json({ keys: [{ ...jwk, kid, alg: 'RS256', use: 'sig' }] }, { headers: { 'cache-control': 'max-age=3600' } });
    if (target.includes('firestore.googleapis.com')) return Response.json([]);
    throw new Error(`Unexpected request: ${target}`);
  };
  const verified = await token(keyPair.privateKey, kid, true);
  const unverified = await token(keyPair.privateKey, kid, false);
  const courseId = 'csit-2079-csc115';

  const publicCourse = await getResources(request(`courseId=${courseId}`));
  assert.equal(publicCourse.status, 200);
  const publicItems = (await publicCourse.json() as any).resources;
  assert.ok(publicItems.length > 0, 'Unit 1 resources remain public');
  assert.ok(publicItems.every((item: any) => item.unitNumber === 1));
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
  const verifiedUnit2 = await getResources(request(`courseId=${courseId}&unitNumber=2`, verified));
  assert.equal(verifiedUnit2.status, 200);

  const anotherProtectedCourse = await getResources(request('courseId=csit-2079-mth117'));
  assert.ok(((await anotherProtectedCourse.json() as any).resources).every((item: any) => item.unitNumber === 1), 'other protected course stays protected');

  const storageRules = readFileSync(resolve(__dirname, '../storage.rules'), 'utf8');
  assert.match(storageRules, /match \/bachelors\/protected\/\{allPaths=\*\*\}[\s\S]*?allow read: if isEmailVerified\(\) \|\| isAdmin\(\);/);
  assert.match(storageRules, /match \/\{allPaths=\*\*\}[\s\S]*?allow read, write: if false;/);
  const firestoreRules = readFileSync(resolve(__dirname, '../firestore.rules'), 'utf8');
  assert.match(firestoreRules, /resource\.data\.unitNumber == 1[\s\S]*?isEmailVerified\(\) && resource\.data\.unitNumber is int && resource\.data\.unitNumber >= 2/);
  const serverRegistry = readFileSync(resolve(__dirname, '../shared/data/bachelors/serverProtectedResources.ts'), 'utf8');
  assert.match(serverRegistry, /Server-only protected/);

  const courseWide = filterCourseWideResources([{ unitNumber: 1 }, { unitNumber: 2 }, { unitNumber: undefined }], false);
  assert.deepEqual(courseWide, [{ unitNumber: 1 }]);
  console.log('CSIT public/protected API integration checks passed. Storage/Firestore rule regressions passed.');
}
run().catch((error) => { console.error(error); process.exitCode = 1; });
