import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { validateAndNormalizePhoneNumber } from '../web/lib/bachelorAuthValidation';
import { isPrimarySuperAdminIdentity, PRIMARY_SUPER_ADMIN_UID } from '../web/lib/rbacServer';

assert.equal(isPrimarySuperAdminIdentity(PRIMARY_SUPER_ADMIN_UID, 'owner-new-address@example.com'), true,
  'primary owner authority follows immutable Firebase UID through verified email changes');
assert.equal(isPrimarySuperAdminIdentity('another-uid', 'thisiskrishnashah@gmail.com'), false,
  'matching the former owner email alone must not grant primary owner privileges');
assert.equal(validateAndNormalizePhoneNumber('+977 9812345678').value, '+977 9812345678');
assert.equal(validateAndNormalizePhoneNumber('9812345678').value, '+977 9812345678');
assert.equal(validateAndNormalizePhoneNumber('+977 98123').valid, false);

const profilePage = readFileSync(resolve(__dirname, '../web/app/admin/profile/AdminProfileClient.tsx'), 'utf8');
assert.match(profilePage, /verifyBeforeUpdateEmail\(user, checked\.value/);
assert.match(profilePage, /reauthenticateWithCredential\(user/);
assert.match(profilePage, /reauthenticateWithPopup\(user, new GoogleAuthProvider\(\)\)/);
assert.match(profilePage, /user\.emailVerified/);
assert.match(profilePage, /Phone numbers are stored with country code and remain UNVERIFIED/);
assert.match(profilePage, /setCurrentPassword\(''\)/);

const firestoreRules = readFileSync(resolve(__dirname, '../firestore.rules'), 'utf8');
assert.match(firestoreRules, /request\.auth\.token\.email_verified == true[\s\S]*request\.resource\.data\.email == request\.auth\.token\.email/);
console.log('Administrator email, owner UID, phone validation and password-flow regressions passed.');
