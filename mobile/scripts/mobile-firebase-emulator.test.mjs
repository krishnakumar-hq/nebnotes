import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { initializeApp, deleteApp } from 'firebase/app';
import {
  applyActionCode,
  connectAuthEmulator,
  confirmPasswordReset,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  reload,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import {
  connectFirestoreEmulator,
  doc,
  getDoc,
  getFirestore,
  setDoc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';

const enabled = process.env.MOBILE_FIREBASE_EMULATOR === '1';
const projectId = process.env.GCLOUD_PROJECT || 'demo-nebnotes-p4-mobile';
const app = initializeApp({
  apiKey: 'AIzaSyDUMMY_KEY_FOR_P4_MOBILE_EMULATOR_TESTS_0123456789',
  authDomain: `${projectId}.firebaseapp.com`,
  projectId,
  appId: '1:000000000000:web:p4mobileemulator',
}, `nebnotes-p4-emulator-${randomUUID()}`);
const auth = (await import('firebase/auth')).getAuth(app);
const db = getFirestore(app);

if (enabled) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
}

after(async () => {
  await signOut(auth).catch(() => undefined);
  await deleteApp(app);
});

async function readEmulatorOobCode(email, requestType) {
  const response = await fetch(`http://127.0.0.1:9099/emulator/v1/projects/${projectId}/oobCodes`);
  assert.equal(response.ok, true, 'Auth emulator OOB-code endpoint must be available');
  const payload = await response.json();
  const matches = (payload.oobCodes || []).filter((entry) =>
    entry.email === email && entry.requestType === requestType && typeof entry.oobCode === 'string'
  );
  assert.ok(matches.length > 0, `Expected Auth emulator ${requestType} code for ${email}`);
  return matches[matches.length - 1].oobCode;
}

function newStudent() {
  const suffix = randomUUID();
  const email = `p4-mobile-${suffix}@example.test`;
  const password = 'MobileP4!Strong9';
  return { email, password, displayName: `P4 Test Student ${suffix.slice(0, 8)}` };
}

async function createStudentProfile(user, email, displayName) {
  const timestamp = new Date().toISOString();
  await setDoc(doc(db, 'users', user.uid), {
    uid: user.uid,
    displayName,
    email,
    phoneNumber: '+977 9841234567',
    phoneVerified: false,
    role: 'student',
    accountStatus: 'active',
    accountStatusUpdatedAt: timestamp,
    createdAt: timestamp,
    updatedAt: timestamp,
    preferences: { targetGrade: '12', targetStream: 'science' },
  });
}

test('Firebase Auth emulator supports student registration, email verification request, login, password reset and logout', {
  skip: !enabled && 'Run inside the isolated Firebase Auth and Firestore emulator workflow.',
}, async () => {
  const student = newStudent();
  const created = await createUserWithEmailAndPassword(auth, student.email, student.password);
  assert.ok(created.user.uid);
  assert.equal(created.user.emailVerified, false);

  await sendEmailVerification(created.user, {
    url: 'https://nebnotes.pages.dev/auth/verify-email?verified=true',
    handleCodeInApp: false,
  });
  const verificationCode = await readEmulatorOobCode(student.email, 'VERIFY_EMAIL');
  await applyActionCode(auth, verificationCode);
  await reload(created.user);
  assert.equal(created.user.emailVerified, true, 'Email verification code must update Firebase account state');

  await sendPasswordResetEmail(auth, student.email);
  const resetCode = await readEmulatorOobCode(student.email, 'PASSWORD_RESET');
  const replacementPassword = 'MobileP4!NewPassword11';
  await confirmPasswordReset(auth, resetCode, replacementPassword);

  await signOut(auth);
  const loggedIn = await signInWithEmailAndPassword(auth, student.email, replacementPassword);
  assert.equal(loggedIn.user.uid, created.user.uid);
  assert.equal((await loggedIn.user.getIdToken()).length > 0, true);
  await signOut(auth);
  assert.equal(auth.currentUser, null);
});

test('Firestore emulator enforces owner-only student profiles and prevents self role/account-status escalation', {
  skip: !enabled && 'Run inside the isolated Firebase Auth and Firestore emulator workflow.',
}, async () => {
  const first = newStudent();
  const firstCredential = await createUserWithEmailAndPassword(auth, first.email, first.password);
  await createStudentProfile(firstCredential.user, first.email, first.displayName);

  const ownProfile = await getDoc(doc(db, 'users', firstCredential.user.uid));
  assert.equal(ownProfile.exists(), true);
  assert.equal(ownProfile.data().uid, firstCredential.user.uid);
  assert.equal(ownProfile.data().role, 'student');
  assert.equal(ownProfile.data().accountStatus, 'active');

  await assert.rejects(
    updateDoc(doc(db, 'users', firstCredential.user.uid), { role: 'admin' }),
    /permission|denied|insufficient/i,
  );
  await assert.rejects(
    updateDoc(doc(db, 'users', firstCredential.user.uid), {
      accountStatus: 'suspended',
      accountStatusUpdatedAt: new Date().toISOString(),
    }),
    /permission|denied|insufficient/i,
  );

  await setDoc(doc(db, 'users', firstCredential.user.uid, 'bachelor_state', 'default'), {
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    currentSemester: 1,
    savedCourseIds: [],
    savedResourceIds: [],
    completedUnitIds: [],
    recentCourseIds: [],
    updatedAt: new Date().toISOString(),
  });
  const csitState = await getDoc(doc(db, 'users', firstCredential.user.uid, 'bachelor_state', 'default'));
  assert.equal(csitState.exists(), true);
  assert.equal(csitState.data().programmeId, 'csit');

  // Mimic the targeted profile completion write: only currentSemester and updatedAt change.
  await updateDoc(doc(db, 'users', firstCredential.user.uid, 'bachelor_state', 'default'), {
    currentSemester: 2,
    updatedAt: new Date().toISOString(),
  });
  const updatedCsitState = await getDoc(doc(db, 'users', firstCredential.user.uid, 'bachelor_state', 'default'));
  assert.equal(updatedCsitState.data().currentSemester, 2);
  assert.deepEqual(updatedCsitState.data().savedCourseIds, []);
  assert.deepEqual(updatedCsitState.data().completedUnitIds, []);

  await signOut(auth);
  const second = newStudent();
  const secondCredential = await createUserWithEmailAndPassword(auth, second.email, second.password);
  await createStudentProfile(secondCredential.user, second.email, second.displayName);

  await assert.rejects(
    getDoc(doc(db, 'users', firstCredential.user.uid)),
    /permission|denied|insufficient/i,
  );
  await assert.rejects(
    getDoc(doc(db, 'users', firstCredential.user.uid, 'bachelor_state', 'default')),
    /permission|denied|insufficient/i,
  );
  const secondProfile = await getDoc(doc(db, 'users', secondCredential.user.uid));
  assert.equal(secondProfile.exists(), true);
  assert.equal(secondProfile.data().uid, secondCredential.user.uid);
  await signOut(auth);
});



test('Firestore emulator secures school and CSIT synchronization records by UID and validates record contracts', {
  skip: !enabled && 'Run inside the isolated Firebase Auth and Firestore emulator workflow.',
}, async () => {
  const first = newStudent();
  const firstCredential = await createUserWithEmailAndPassword(auth, first.email, first.password);
  await createStudentProfile(firstCredential.user, first.email, first.displayName);
  const uidA = firstCredential.user.uid;

  const schoolRefA = doc(db, 'users', uidA, 'school_learning_state', 'bookmark__note-g12-phy-c01');
  const validSchoolRecord = {
    schemaVersion: 1,
    domain: 'school',
    entityType: 'bookmark',
    entityId: 'note-g12-phy-c01',
    payload: {
      resourceId: 'note-g12-phy-c01',
      resourceType: 'notes',
      title: 'Rotational Dynamics',
      subjectId: 'g12-sci-physics',
      chapterId: 'g12-phy-c01',
      savedAt: new Date().toISOString(),
    },
    revision: 1,
    mutationId: 'test-mutation-school-001',
    deviceId: 'test-device-a',
    deleted: false,
    updatedAt: serverTimestamp(),
  };
  await setDoc(schoolRefA, validSchoolRecord);
  assert.equal((await getDoc(schoolRefA)).data().entityType, 'bookmark');

  await assert.rejects(
    setDoc(doc(db, 'users', uidA, 'school_learning_state', 'invalid__record'), {
      ...validSchoolRecord,
      domain: 'csit',
      entityId: 'invalid',
      updatedAt: serverTimestamp(),
    }),
    /permission|denied|insufficient/i,
  );
  await assert.rejects(
    setDoc(doc(db, 'users', uidA, 'school_learning_state', 'invalid__admin'), {
      ...validSchoolRecord,
      entityType: 'admin_role',
      entityId: 'invalid',
      updatedAt: serverTimestamp(),
    }),
    /permission|denied|insufficient/i,
  );
  await assert.rejects(
    setDoc(doc(db, 'users', uidA, 'school_learning_state', 'invalid__payload'), {
      ...validSchoolRecord,
      entityId: 'invalid',
      payload: { ...validSchoolRecord.payload, injectedRole: 'admin' },
      updatedAt: serverTimestamp(),
    }),
    /permission|denied|insufficient/i,
  );

  await updateDoc(schoolRefA, {
    revision: 2,
    mutationId: 'test-mutation-school-delete-002',
    deleted: true,
    updatedAt: serverTimestamp(),
  });
  const tombstone = await getDoc(schoolRefA);
  assert.equal(tombstone.data().deleted, true);
  assert.equal(tombstone.data().revision, 2);
  await assert.rejects(
    updateDoc(schoolRefA, {
      revision: 2,
      mutationId: 'stale-replay-001',
      deleted: false,
      updatedAt: serverTimestamp(),
    }),
    /permission|denied|insufficient/i,
  );
  await assert.rejects(
    updateDoc(schoolRefA, { role: 'admin' }),
    /permission|denied|insufficient/i,
  );

  const bachelorRefA = doc(db, 'users', uidA, 'bachelor_state', 'default');
  await setDoc(bachelorRefA, {
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    currentSemester: 1,
    savedCourseIds: [],
    savedResourceIds: [],
    completedUnitIds: [],
    recentCourseIds: [],
    updatedAt: new Date().toISOString(),
  });
  const csitRecordA = doc(db, 'users', uidA, 'bachelor_state', 'default', 'records', 'completed_unit__csit-s1-csc114-u1');
  await setDoc(csitRecordA, {
    schemaVersion: 1,
    domain: 'csit',
    entityType: 'completed_unit',
    entityId: 'csit-s1-csc114-u1',
    payload: {
      id: 'csit-s1-csc114-u1',
      programmeId: 'csit',
      curriculumProfileId: 'csit-2079-grading',
      semesterNumber: 1,
    },
    revision: 1,
    mutationId: 'test-mutation-csit-001',
    deviceId: 'test-device-a',
    deleted: false,
    updatedAt: serverTimestamp(),
  });
  assert.equal((await getDoc(csitRecordA)).exists(), true);

  await assert.rejects(
    setDoc(doc(db, 'users', uidA, 'school_learning_state', 'bookmark__invalid id'), {
      ...validSchoolRecord,
      entityId: 'invalid id',
      payload: { ...validSchoolRecord.payload, resourceId: 'invalid id' },
      updatedAt: serverTimestamp(),
    }),
    /permission|denied|insufficient/i,
  );

  await assert.rejects(
    setDoc(doc(db, 'users', uidA, 'bachelor_state', 'default', 'records', 'completed_unit__invalid id'), {
      schemaVersion: 1,
      domain: 'csit',
      entityType: 'completed_unit',
      entityId: 'invalid id',
      payload: {
        id: 'invalid id',
        programmeId: 'csit',
        curriculumProfileId: 'csit-2079-grading',
        semesterNumber: 1,
      },
      revision: 1,
      mutationId: 'invalid-csit-id-001',
      deviceId: 'test-device-a',
      deleted: false,
      updatedAt: serverTimestamp(),
    }),
    /permission|denied|insufficient/i,
  );

  await signOut(auth);
  const second = newStudent();
  const secondCredential = await createUserWithEmailAndPassword(auth, second.email, second.password);
  await createStudentProfile(secondCredential.user, second.email, second.displayName);
  await assert.rejects(getDoc(schoolRefA), /permission|denied|insufficient/i);
  await assert.rejects(getDoc(csitRecordA), /permission|denied|insufficient/i);
  await assert.rejects(
    updateDoc(bachelorRefA, { currentSemester: 2, updatedAt: new Date().toISOString() }),
    /permission|denied|insufficient/i,
  );
  await assert.rejects(
    setDoc(doc(db, 'users', uidA, 'school_learning_state', 'user-b-write'), {
      ...validSchoolRecord,
      entityId: 'user-b-write',
      updatedAt: serverTimestamp(),
    }),
    /permission|denied|insufficient/i,
  );
  await assert.rejects(
    setDoc(doc(db, 'users', uidA, 'bachelor_state', 'default', 'records', 'bad__role'), {
      schemaVersion: 1,
      domain: 'csit',
      entityType: 'completed_unit',
      entityId: 'bad',
      payload: { id: 'bad', programmeId: 'csit', curriculumProfileId: 'csit-2079-grading', semesterNumber: 1 },
      revision: 1,
      mutationId: 'bad-mutation-001',
      deviceId: 'test-device-b',
      deleted: false,
      role: 'admin',
      updatedAt: serverTimestamp(),
    }),
    /permission|denied|insufficient/i,
  );

  await assert.rejects(
    setDoc(doc(db, 'users', uidA, 'bachelor_state', 'default', 'records', 'other-user-write'), {
      schemaVersion: 1,
      domain: 'csit',
      entityType: 'completed_unit',
      entityId: 'other-user-write',
      payload: { id: 'other-user-write', programmeId: 'csit', curriculumProfileId: 'csit-2079-grading', semesterNumber: 1 },
      revision: 1,
      mutationId: 'other-user-write-001',
      deviceId: 'test-device-b',
      deleted: false,
      updatedAt: serverTimestamp(),
    }),
    /permission|denied|insufficient/i,
  );

  await signOut(auth);
  await assert.rejects(getDoc(schoolRefA), /permission|denied|insufficient/i);
  await assert.rejects(getDoc(csitRecordA), /permission|denied|insufficient/i);
  await assert.rejects(
    setDoc(doc(db, 'users', uidA, 'school_learning_state', 'unauthenticated-write'), {
      ...validSchoolRecord,
      entityId: 'unauthenticated-write',
      updatedAt: serverTimestamp(),
    }),
    /permission|denied|insufficient/i,
  );
});
