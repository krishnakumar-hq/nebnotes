import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isMobileBachelorProfile,
  isMobileStudentProfileComplete,
  mobileProfileNeedsCompletion,
} from '../mobile/src/auth/profileCompletion.ts';
import {
  validateAndNormalizePhoneNumber,
  validateEmailAddress,
} from '../shared/authValidation.ts';
import {
  getRegistrationEmailError,
  getRegistrationPasswordError,
} from '../shared/registrationSecurity.ts';

test('school account completion keeps the website-required valid contact number gate', () => {
  assert.equal(mobileProfileNeedsCompletion({
    uid: 'school-user',
    displayName: 'School Student',
    phoneNumber: '',
    preferences: { learningTrack: 'school', targetGrade: '12', targetStream: 'science' },
  }), true);

  assert.equal(isMobileStudentProfileComplete({
    uid: 'school-user',
    displayName: 'School Student',
    phoneNumber: '+977 9841234567',
    preferences: { learningTrack: 'school', targetGrade: '12', targetStream: 'science' },
  }), true);
});

test('existing CSIT accounts require the same profile fields as the website flow', () => {
  assert.equal(isMobileBachelorProfile({
    uid: 'csit-user',
    displayName: 'CSIT Student',
    phoneNumber: '+977 9841234567',
    programme: 'csit',
    currentCollege: 'Vedas College',
    selectedSemester: 1,
    preferences: { learningTrack: 'bachelors', bachelorProgrammeId: 'csit' },
  }), true);

  assert.equal(mobileProfileNeedsCompletion({
    uid: 'csit-user',
    displayName: 'CSIT Student',
    phoneNumber: '+977 9841234567',
    programme: 'csit',
    currentCollege: 'Vedas College',
    selectedSemester: 1,
    preferences: { learningTrack: 'bachelors', bachelorProgrammeId: 'csit' },
  }), false);

  assert.equal(mobileProfileNeedsCompletion({
    uid: 'csit-user',
    displayName: 'CSIT Student',
    phoneNumber: '',
    programme: 'csit',
    currentCollege: 'Vedas College',
    selectedSemester: 1,
    preferences: { learningTrack: 'bachelors', bachelorProgrammeId: 'csit' },
  }), true);

  assert.equal(mobileProfileNeedsCompletion({
    uid: 'csit-user',
    displayName: 'CSIT Student',
    phoneNumber: '+977 9841234567',
    programme: 'csit',
    selectedSemester: 1,
    preferences: { learningTrack: 'bachelors', bachelorProgrammeId: 'csit' },
  }), true);
});

test('legacy CSIT college values from education.currentSchool are preserved as valid profile data', () => {
  assert.equal(mobileProfileNeedsCompletion({
    uid: 'legacy-csit-user',
    displayName: 'Legacy Student',
    phoneNumber: '+977 9841234567',
    selectedSemester: 8,
    education: { currentSchool: 'Patan Multiple Campus' },
    preferences: { bachelorProgrammeId: 'csit' },
  }), false);
});

test('invalid CSIT semester values cannot make a profile complete', () => {
  for (const selectedSemester of [0, 9, 1.5, NaN]) {
    assert.equal(mobileProfileNeedsCompletion({
      uid: 'invalid-csit-user',
      fullName: 'Student Name',
      phoneNumber: '+977 9841234567',
      currentCollege: 'Vedas College',
      selectedSemester,
      programme: 'csit',
    }), true);
  }
});

test('web and mobile import the same international-phone, email, and password policies from shared/', () => {
  assert.equal(validateAndNormalizePhoneNumber('9841234567').value, '+977 9841234567');
  assert.equal(validateAndNormalizePhoneNumber('+91 98765-43210').value, '+91 9876543210');
  assert.equal(validateAndNormalizePhoneNumber('+977 12345').valid, false);
  assert.equal(validateEmailAddress('student@example.com').valid, true);
  assert.equal(validateEmailAddress('not-an-email').valid, false);
  assert.match(getRegistrationEmailError('student@yopmail.com') || '', /Temporary or disposable/);
  assert.equal(getRegistrationEmailError('student@example.com'), null);
  assert.equal(getRegistrationPasswordError('Abcdef12!@'), null);
  assert.match(getRegistrationPasswordError('Abcdef1!@') || '', /at least 10 characters/);
});
