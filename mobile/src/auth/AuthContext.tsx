import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onIdTokenChanged,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithCredential,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  runTransaction,
  type DocumentData,
} from 'firebase/firestore';
import {
  getRegistrationEmailError,
  getRegistrationPasswordError,
} from '../../../shared/registrationSecurity';
import {
  validateAndNormalizePhoneNumber,
  validateEmailAddress,
  validateFullName,
  validateCurrentCollege,
  validateSelectedSemester,
} from '../../../shared/authValidation';
import { HIGHER_SECONDARY_STREAMS } from '../../../shared/subjectAcademicMetadata';
import { auth, db, isFirebaseConfigured, mobileApiBaseUrl } from '../lib/firebase';
import { mobileStore } from '../store';
import type { OwnerScope } from '../lib/learningRepository';
import { isMobileBachelorProfile, mobileProfileNeedsCompletion } from './profileCompletion';

export interface MobileStudentProfile {
  uid: string;
  displayName: string;
  fullName?: string;
  email: string;
  phoneNumber: string;
  phoneVerified: boolean;
  role: 'student' | 'admin';
  accountStatus?: 'active' | 'deactivated' | 'suspended' | 'deleted';
  accountStatusUpdatedAt?: string;
  createdAt: string;
  updatedAt: string;
  photoURL?: string;
  profileImagePath?: string;
  currentCollege?: string;
  previousEducation?: string;
  previousCollege?: string;
  selectedSemester?: number;
  programme?: string;
  bachelorProfileCompleted?: boolean;
  dateOfBirth?: string;
  preferences?: {
    targetGrade?: string;
    targetStream?: string;
    preferredSubjects?: string[];
    learningGoals?: string;
    learningTrack?: 'school' | 'bachelors';
    bachelorProgrammeId?: string;
    bachelorCurriculumProfileId?: string;
    bachelorSemester?: number;
  };
  education?: {
    currentSchool?: string;
    academicYear?: string;
    studyStatus?: 'currently_studying' | 'completed' | 'gap_year' | 'on_break';
    previousGrade?: string;
    previousSchool?: string;
    previousStream?: string;
    previousBoard?: string;
    completionYear?: string;
  };
  location?: {
    province?: string;
    district?: string;
    municipality?: string;
  };
  streak?: {
    currentStreak: number;
    longestStreak: number;
    totalActiveDays: number;
    lastStudyDate?: string;
    activeDates?: string[];
  };
}

type RegisterInput = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
  targetGrade?: string;
  targetStream?: string;
};

type BachelorProfileCompletionInput = {
  fullName: string;
  phoneNumber: string;
  currentCollege: string;
  selectedSemester: number;
  previousEducation?: string;
  previousCollege?: string;
};

type AuthContextValue = {
  user: User | null;
  profile: MobileStudentProfile | null;
  loading: boolean;
  profileLoading: boolean;
  needsProfileCompletion: boolean;
  isConfigured: boolean;
  accountError: string | null;
  storageError: string | null;
  clearAccountError: () => void;
  signUpWithEmail: (input: RegisterInput) => Promise<{ verificationEmailSent: boolean; verificationEmailError?: string }>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signInWithGoogle: (idToken: string) => Promise<void>;
  completeProfile: (phoneNumber: string, targetGrade: string, targetStream: string) => Promise<void>;
  completeBachelorProfile: (input: BachelorProfileCompletionInput) => Promise<void>;
  resendVerificationEmail: () => Promise<{ alreadyVerified: boolean }>;
  reloadUser: () => Promise<User | null>;
  sendPasswordReset: (email: string) => Promise<void>;
  signOutUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function toAuthMessage(error: unknown): string {
  const value = error as { code?: string; message?: string };
  switch (value?.code) {
    case 'auth/invalid-email':
      return 'That email address is not valid.';
    case 'auth/email-already-in-use':
      return 'An account already exists for this email. Sign in instead.';
    case 'auth/weak-password':
      return 'Choose a stronger password that meets the NEB Notes password policy.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Email or password is incorrect.';
    case 'auth/user-disabled':
      return 'This Firebase account is disabled. Contact NEB Notes Nepal support.';
    case 'auth/network-request-failed':
      return 'Network connection failed. Check your internet connection and retry.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Firebase has temporarily limited requests; try again later.';
    case 'auth/operation-not-allowed':
      return 'This sign-in method is not enabled in Firebase Authentication.';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Google sign-in was cancelled.';
    default:
      return value?.message || 'Authentication failed. Please retry.';
  }
}

function makeBaselineProfile(user: User): MobileStudentProfile {
  const now = new Date().toISOString();
  return {
    uid: user.uid,
    displayName: user.displayName || 'Student',
    email: user.email || '',
    phoneNumber: user.phoneNumber || '',
    phoneVerified: false,
    role: 'student',
    accountStatus: 'active',
    accountStatusUpdatedAt: now,
    createdAt: now,
    updatedAt: now,
    photoURL: user.photoURL || undefined,
    preferences: { targetGrade: '12', targetStream: 'science' },
    education: { studyStatus: 'currently_studying' },
  };
}

function normalizeStudentProfile(data: DocumentData, uid: string): MobileStudentProfile {
  if (data.uid !== uid) {
    throw new Error('The student profile identity does not match the signed-in Firebase account. Access is blocked.');
  }
  if (data.role !== 'student') {
    throw new Error('This Firebase account is not a student account. The mobile student workspace is unavailable.');
  }
  if (data.accountStatus !== 'active') {
    throw new Error('Student account status is not active or could not be confirmed. Contact NEB Notes Nepal support.');
  }
  return data as MobileStudentProfile;
}

async function assertProfileBootstrapAllowed(user: User): Promise<void> {
  let response: Response;
  try {
    response = await fetch(`${mobileApiBaseUrl}/api/auth/profile-bootstrap`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${await user.getIdToken()}` },
      cache: 'no-store',
    });
  } catch {
    throw new Error('Student account status could not be checked. Check your connection and retry; no profile was created.');
  }
  if (!response.ok) {
    const payload = await response.json().catch(() => null) as { error?: string } | null;
    throw new Error(payload?.error || 'Student account status could not be confirmed. No profile was created.');
  }
}

async function readOrCreateStudentProfile(user: User): Promise<MobileStudentProfile> {
  const profileRef = doc(db, 'users', user.uid);
  const snapshot = await getDoc(profileRef);
  if (snapshot.exists()) {
    return normalizeStudentProfile(snapshot.data(), user.uid);
  }

  // Reuse the website's existing read-only account-control check before
  // creating a legacy/missing profile. Do not use a client-supplied UID.
  await assertProfileBootstrapAllowed(user);
  const baseline = makeBaselineProfile(user);
  const persisted = await runTransaction(db, async (transaction) => {
    const latest = await transaction.get(profileRef);
    if (latest.exists()) return latest.data();
    transaction.set(profileRef, baseline, { merge: true });
    return baseline;
  });
  return normalizeStudentProfile(persisted, user.uid);
}

async function sendVerification(user: User): Promise<void> {
  const actionCodeSettings = {
    url: 'https://nebnotes.pages.dev/auth/verify-email?verified=true',
    handleCodeInApp: false,
  };
  try {
    await sendEmailVerification(user, actionCodeSettings);
  } catch (error) {
    const code = (error as { code?: string })?.code;
    if (code === 'auth/unauthorized-continue-uri') {
      await sendEmailVerification(user);
      return;
    }
    throw error;
  }
}

export const AuthProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<MobileStudentProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(false);
  const [needsProfileCompletion, setNeedsProfileCompletion] = useState(false);
  const [accountError, setAccountError] = useState<string | null>(null);
  const [storageError, setStorageError] = useState<string | null>(null);
  const generation = useRef(0);

  const hydrateUser = useCallback(async (currentUser: User) => {
    const currentGeneration = ++generation.current;
    setUser(currentUser);
    setLoading(true);
    setProfileLoading(true);
    setAccountError(null);

    let storageReady = false;
    try {
      await mobileStore.initialize();
      // Lock the previous owner's partition before verifying the new account.
      await mobileStore.setOwnerScope('blocked');
      storageReady = true;
      setStorageError(null);
    } catch (storageFailure) {
      // Local database failure must not be misreported as an authentication
      // failure. Account verification can still proceed independently.
      if (currentGeneration === generation.current) {
        setStorageError(toAuthMessage(storageFailure));
      }
    }

    try {
      const currentProfile = await readOrCreateStudentProfile(currentUser);
      const incomplete = mobileProfileNeedsCompletion(currentProfile);
      if (currentGeneration !== generation.current) return;

      if (storageReady) {
        try {
          await mobileStore.setOwnerScope(`user:${currentUser.uid}`);
        } catch (storageFailure) {
          setStorageError(toAuthMessage(storageFailure));
        }
      }

      setProfile(currentProfile);
      setNeedsProfileCompletion(incomplete);
      setAccountError(null);
      return incomplete;
    } catch (error) {
      if (currentGeneration !== generation.current) return true;
      setProfile(null);
      setNeedsProfileCompletion(true);
      setAccountError(toAuthMessage(error));
      if (storageReady) {
        await mobileStore.setOwnerScope('blocked').catch((storageFailure) => {
          setStorageError(toAuthMessage(storageFailure));
        });
      }
      return true;
    } finally {
      if (currentGeneration === generation.current) {
        setProfileLoading(false);
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    let active = true;
    const start = async () => {
      try {
        await mobileStore.initialize();
        await mobileStore.setOwnerScope('guest');
      } catch (error) {
        if (active) setStorageError(toAuthMessage(error));
      }

      if (!active) return;

      if (!isFirebaseConfigured) {
        if (active) {
          setUser(null);
          setProfile(null);
          setLoading(false);
          setProfileLoading(false);
        }
        return;
      }

      unsubscribe = onIdTokenChanged(auth, (firebaseUser) => {
        if (!active) return;
        if (firebaseUser) {
          void hydrateUser(firebaseUser);
        } else {
          generation.current += 1;
          setUser(null);
          setProfile(null);
          setNeedsProfileCompletion(false);
          setAccountError(null);
          setProfileLoading(false);
          setLoading(false);
          void mobileStore.setOwnerScope('guest').catch((error) => {
            if (active) setStorageError(toAuthMessage(error));
          });
        }
      });
    };

    let unsubscribe: (() => void) | undefined;
    void start();
    return () => {
      active = false;
      generation.current += 1;
      unsubscribe?.();
    };
  }, [hydrateUser]);

  const signUpWithEmail = useCallback(async (input: RegisterInput) => {
    if (!isFirebaseConfigured) throw new Error('Firebase is not configured for this build. Public learning remains available.');
    const name = validateFullName(input.fullName);
    if (!name.valid || !name.value) throw new Error(name.error || 'Enter your full name.');
    const email = validateEmailAddress(input.email);
    if (!email.valid || !email.value) throw new Error(email.error || 'Enter a valid email.');
    const disposableError = getRegistrationEmailError(email.value);
    if (disposableError) throw new Error(disposableError);
    const passwordError = getRegistrationPasswordError(input.password);
    if (passwordError) throw new Error(passwordError);
    if (input.password !== input.confirmPassword) throw new Error('The passwords do not match.');
    const phone = validateAndNormalizePhoneNumber(input.phoneNumber);
    if (!phone.valid || !phone.value) throw new Error(phone.error || 'Enter a valid mobile number.');

    const credential = await createUserWithEmailAndPassword(auth, email.value, input.password);
    await updateProfile(credential.user, { displayName: name.value });
    let verificationEmailSent = true;
    let verificationEmailError: string | undefined;
    try {
      await sendVerification(credential.user);
    } catch (error) {
      verificationEmailSent = false;
      verificationEmailError = toAuthMessage(error);
    }

    const grade = ['6', '7', '8', '9', '10', '11', '12'].includes(input.targetGrade || '')
      ? input.targetGrade || '12'
      : '12';
    const stream = grade === '11' || grade === '12'
      ? (HIGHER_SECONDARY_STREAMS.includes(input.targetStream as (typeof HIGHER_SECONDARY_STREAMS)[number])
        ? input.targetStream!
        : 'science')
      : 'general';
    const now = new Date().toISOString();
    const newProfile: MobileStudentProfile = {
      uid: credential.user.uid,
      displayName: name.value,
      email: credential.user.email || email.value,
      phoneNumber: phone.value,
      phoneVerified: false,
      role: 'student',
      accountStatus: 'active',
      accountStatusUpdatedAt: now,
      createdAt: now,
      updatedAt: now,
      photoURL: credential.user.photoURL || undefined,
      preferences: { targetGrade: grade, targetStream: stream },
      education: { studyStatus: 'currently_studying' },
    };
    try {
      await runTransaction(db, async (transaction) => {
        const profileRef = doc(db, 'users', credential.user.uid);
        const existing = await transaction.get(profileRef);
        if (!existing.exists()) transaction.set(profileRef, newProfile, { merge: true });
        else {
          const saved = existing.data();
          if (saved.uid !== credential.user.uid || saved.role !== 'student' || saved.accountStatus !== 'active') {
            throw new Error('The existing student profile is not eligible for mobile access.');
          }
          transaction.update(profileRef, {
            displayName: name.value,
            phoneNumber: phone.value,
            updatedAt: now,
            preferences: { ...(saved.preferences || {}), targetGrade: grade, targetStream: stream },
          });
        }
      });
    } catch {
      throw new Error('Your Firebase account was created, but its student profile could not be saved. Sign in again or contact support; do not create another account.');
    }
    await hydrateUser(credential.user);
    return { verificationEmailSent, verificationEmailError };
  }, [hydrateUser]);

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    if (!isFirebaseConfigured) throw new Error('Firebase is not configured for this build.');
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (error) {
      throw new Error(toAuthMessage(error));
    }
  }, []);

  const signInWithGoogle = useCallback(async (idToken: string) => {
    if (!idToken) throw new Error('Google did not return an ID token.');
    try {
      await signInWithCredential(auth, GoogleAuthProvider.credential(idToken));
    } catch (error) {
      throw new Error(toAuthMessage(error));
    }
  }, []);

  const completeProfile = useCallback(async (
    phoneNumber: string,
    targetGrade: string,
    targetStream: string,
  ) => {
    const currentUser = auth.currentUser || user;
    if (!currentUser) throw new Error('Sign in before completing your profile.');
    if (isMobileBachelorProfile(profile)) {
      throw new Error('This account uses the CSIT profile. Complete the Bachelor profile fields instead of changing school preferences.');
    }
    const phone = validateAndNormalizePhoneNumber(phoneNumber);
    if (!phone.valid || !phone.value) throw new Error(phone.error || 'Enter a valid mobile number.');
    const grade = ['6', '7', '8', '9', '10', '11', '12'].includes(targetGrade) ? targetGrade : '12';
    const stream = grade === '11' || grade === '12'
      ? (HIGHER_SECONDARY_STREAMS.includes(targetStream as (typeof HIGHER_SECONDARY_STREAMS)[number])
        ? targetStream
        : 'science')
      : 'general';
    const profileRef = doc(db, 'users', currentUser.uid);
    const updatedAt = new Date().toISOString();

    const nextProfile = await runTransaction(db, async (transaction) => {
      const snapshot = await transaction.get(profileRef);
      if (!snapshot.exists()) throw new Error('Your student profile could not be found. Sign out and sign in again.');
      const saved = snapshot.data();
      if (saved.uid !== currentUser.uid || saved.role !== 'student' || saved.accountStatus !== 'active') {
        throw new Error('Your student account is not active. Profile changes are blocked.');
      }
      const preferences = {
        ...(saved.preferences || {}),
        targetGrade: grade,
        targetStream: stream,
      };
      transaction.update(profileRef, {
        phoneNumber: phone.value,
        preferences,
        updatedAt,
      });
      return { ...saved, phoneNumber: phone.value, preferences, updatedAt } as MobileStudentProfile;
    });

    await mobileStore.setOwnerScope(`user:${currentUser.uid}`).catch((storageFailure) => {
      setStorageError(toAuthMessage(storageFailure));
    });
    setProfile(nextProfile);
    setNeedsProfileCompletion(false);
    setAccountError(null);
  }, [user]);

  const completeBachelorProfile = useCallback(async (input: BachelorProfileCompletionInput) => {
    const currentUser = auth.currentUser || user;
    if (!currentUser) throw new Error('Sign in before completing your CSIT profile.');

    const name = validateFullName(input.fullName);
    if (!name.valid || !name.value) throw new Error(name.error || 'Enter your full name.');
    const phone = validateAndNormalizePhoneNumber(input.phoneNumber);
    if (!phone.valid || !phone.value) throw new Error(phone.error || 'Enter a valid mobile number.');
    const college = validateCurrentCollege(input.currentCollege);
    if (!college.valid || !college.value) throw new Error(college.error || 'Enter your currently studying college.');
    const semester = validateSelectedSemester(input.selectedSemester);
    if (!semester.valid || !semester.value) throw new Error(semester.error || 'Select a valid CSIT semester.');

    const profileRef = doc(db, 'users', currentUser.uid);
    const bachelorStateRef = doc(db, 'users', currentUser.uid, 'bachelor_state', 'default');
    const updatedAt = new Date().toISOString();

    const nextProfile = await runTransaction(db, async (transaction) => {
      // Read both documents before making any writes. An existing CSIT state is
      // partially updated only for currentSemester; all saved lists are retained.
      const [profileSnapshot, bachelorStateSnapshot] = await Promise.all([
        transaction.get(profileRef),
        transaction.get(bachelorStateRef),
      ]);
      if (!profileSnapshot.exists()) {
        throw new Error('Your student profile could not be found. Sign out and sign in again.');
      }
      const saved = profileSnapshot.data();
      if (saved.uid !== currentUser.uid || saved.role !== 'student' || saved.accountStatus !== 'active') {
        throw new Error('Your student account is not active. Profile changes are blocked.');
      }

      const stateData = bachelorStateSnapshot.exists() ? bachelorStateSnapshot.data() : {};
      const programme = typeof saved.programme === 'string' && saved.programme
        ? saved.programme
        : saved.preferences?.bachelorProgrammeId || stateData.programmeId || 'csit';
      const curriculumProfileId = saved.preferences?.bachelorCurriculumProfileId
        || stateData.curriculumProfileId
        || 'csit-2079-grading';
      if (bachelorStateSnapshot.exists() &&
          (stateData.programmeId !== programme || stateData.curriculumProfileId !== curriculumProfileId)) {
        throw new Error('Your existing CSIT learning state belongs to a different programme or curriculum profile. No CSIT state was changed.');
      }
      const preferences = {
        ...(saved.preferences || {}),
        learningTrack: 'bachelors' as const,
        bachelorProgrammeId: programme,
        bachelorCurriculumProfileId: curriculumProfileId,
        bachelorSemester: semester.value,
      };
      const updates: Record<string, unknown> = {
        displayName: name.value,
        fullName: name.value,
        phoneNumber: phone.value,
        currentCollege: college.value,
        selectedSemester: semester.value,
        programme,
        bachelorProfileCompleted: true,
        preferences,
        updatedAt,
      };
      const previousEducation = input.previousEducation?.trim().replace(/\s+/g, ' ').slice(0, 120);
      const previousCollege = input.previousCollege?.trim().replace(/\s+/g, ' ').slice(0, 160);
      if (previousEducation) updates.previousEducation = previousEducation;
      if (previousCollege) updates.previousCollege = previousCollege;

      transaction.update(profileRef, updates as any);
      if (!bachelorStateSnapshot.exists()) {
        transaction.set(bachelorStateRef, {
          programmeId: programme,
          curriculumProfileId,
          currentSemester: semester.value,
          savedCourseIds: [],
          savedResourceIds: [],
          completedUnitIds: [],
          recentCourseIds: [],
          updatedAt,
        });
      } else {
        // Preserve all existing CSIT saved lists and progress. Profile completion
        // updates only the validated current semester and timestamp.
        transaction.update(bachelorStateRef, {
          currentSemester: semester.value,
          updatedAt,
        });
      }

      return { ...saved, ...updates } as MobileStudentProfile;
    });

    if (currentUser.displayName !== name.value) {
      await updateProfile(currentUser, { displayName: name.value }).catch(() => undefined);
    }
    await mobileStore.setOwnerScope(`user:${currentUser.uid}`).catch((storageFailure) => {
      setStorageError(toAuthMessage(storageFailure));
    });
    setProfile(nextProfile);
    setNeedsProfileCompletion(false);
    setAccountError(null);
  }, [profile, user]);

  const resendVerificationEmail = useCallback(async () => {
    const currentUser = auth.currentUser || user;
    if (!currentUser) throw new Error('Sign in before requesting email verification.');
    await reload(currentUser);
    if (currentUser.emailVerified) return { alreadyVerified: true };
    await sendVerification(currentUser);
    return { alreadyVerified: false };
  }, [user]);

  const reloadUser = useCallback(async () => {
    const currentUser = auth.currentUser || user;
    if (!currentUser) return null;
    await reload(currentUser);
    await currentUser.getIdToken(true);
    await hydrateUser(currentUser);
    return currentUser;
  }, [hydrateUser, user]);

  const sendPasswordReset = useCallback(async (email: string) => {
    const checked = validateEmailAddress(email);
    if (!checked.valid || !checked.value) throw new Error(checked.error || 'Enter a valid email.');
    await sendPasswordResetEmail(auth, checked.value);
  }, []);

  const signOutUser = useCallback(async () => {
    try {
      await signOut(auth);
    } finally {
      generation.current += 1;
      setUser(null);
      setProfile(null);
      setNeedsProfileCompletion(false);
      setAccountError(null);
      await mobileStore.setOwnerScope('guest').catch((error) => setStorageError(toAuthMessage(error)));
    }
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    profile,
    loading,
    profileLoading,
    needsProfileCompletion,
    isConfigured: isFirebaseConfigured,
    accountError,
    storageError,
    clearAccountError: () => setAccountError(null),
    signUpWithEmail,
    signInWithEmail,
    signInWithGoogle,
    completeProfile,
    completeBachelorProfile,
    resendVerificationEmail,
    reloadUser,
    sendPasswordReset,
    signOutUser,
  }), [
    user, profile, loading, profileLoading, needsProfileCompletion, accountError, storageError,
    signUpWithEmail, signInWithEmail, signInWithGoogle, completeProfile, completeBachelorProfile,
    resendVerificationEmail, reloadUser, sendPasswordReset, signOutUser,
  ]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider.');
  return value;
}
