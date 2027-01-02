'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import {
  User,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  browserPopupRedirectResolver,
  GoogleAuthProvider,
  getAdditionalUserInfo,
  signOut,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile,
  onIdTokenChanged,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
} from 'firebase/auth';
import { doc, getDoc, runTransaction, setDoc, updateDoc } from 'firebase/firestore/lite';
import { auth, db, isFirebaseConfigured } from './firebase';
import { calculateStreakUpdate } from './studyStreak';
import { validateAndNormalizePhoneNumber, validateProfileImageFile } from './bachelorAuthValidation';
import { getRegistrationEmailError, getRegistrationPasswordError } from './registrationSecurity';
import { trackAnalyticsEvent } from './consent';
import { HIGHER_SECONDARY_STREAMS } from '../../shared/subjectAcademicMetadata';

export interface UserStudyStreak {
  currentStreak: number;
  longestStreak: number;
  totalActiveDays: number;
  lastStudyDate?: string; // YYYY-MM-DD in Asia/Kathmandu (UTC+5:45)
  activeDates?: string[]; // Array of unique YYYY-MM-DD active dates
}

export interface UserEducation {
  currentSchool?: string;
  academicYear?: string;
  studyStatus?: 'currently_studying' | 'completed' | 'gap_year' | 'on_break';
  previousGrade?: string;
  previousSchool?: string;
  previousStream?: string;
  previousBoard?: string;
  completionYear?: string;
}

export interface UserLocation {
  province?: string;
  district?: string;
  municipality?: string;
}

export interface UserPreferences {
  targetGrade?: string;
  targetStream?: string;
  preferredSubjects?: string[];
  learningGoals?: string;
  learningTrack?: 'school' | 'bachelors';
  bachelorProgrammeId?: string;
  bachelorCurriculumProfileId?: string;
  bachelorSemester?: number;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  fullName?: string;
  email: string;
  phoneNumber: string;
  phoneVerified: boolean; // STRICTLY false per specification: No SMS OTP, recorded as unverified contact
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
  dateOfBirth?: string; // School profile only; never requested for Bachelor's registration
  preferences?: UserPreferences;
  education?: UserEducation;
  location?: UserLocation;
  streak?: UserStudyStreak;
}

export interface BachelorRegistrationInput {
  fullName: string;
  email: string;
  password: string;
  phoneNumber: string;
  currentCollege: string;
  selectedSemester: number;
  programme?: string;
  previousEducation?: string;
  previousCollege?: string;
  profilePictureFile?: File | null;
}

export interface BachelorProfileCompletionInput {
  fullName: string;
  phoneNumber: string;
  currentCollege: string;
  selectedSemester: number;
  programme?: string;
  previousEducation?: string;
  previousCollege?: string;
  profilePictureFile?: File | null;
}

export function isBachelorProfileComplete(profile: UserProfile | null | undefined): boolean {
  if (!profile) return false;
  const hasName = Boolean((profile.fullName || profile.displayName || '').trim());
  const hasPhone = Boolean((profile.phoneNumber || '').trim());
  const hasCollege = Boolean((profile.currentCollege || profile.education?.currentSchool || '').trim());
  const sem = profile.selectedSemester ?? profile.preferences?.bachelorSemester;
  const hasSem = typeof sem === 'number' && Number.isInteger(sem) && sem >= 1 && sem <= 8;
  return hasName && hasPhone && hasCollege && hasSem;
}

/**
 * Safely clones a Firebase User instance for React state.
 * Preserves the full UserImpl prototype chain (methods like getIdToken, reload, delete, etc.)
 * while providing a new object reference so React triggers re-renders when user properties (e.g. emailVerified) change.
 */
export const cloneFirebaseUser = (u: User | null): User | null => {
  if (!u) return null;
  return Object.assign(Object.create(Object.getPrototypeOf(u)), u);
};

/**
 * Recursively strips keys with undefined values from objects and arrays
 * so they are strictly safe for Cloud Firestore writes without dropping
 * valid falsy values (0, false, null, and empty strings "").
 */
export const removeUndefined = <T,>(value: T): T => {
  if (value === null || typeof value !== 'object') {
    return value;
  }
  if (Array.isArray(value)) {
    return value
      .filter((item) => item !== undefined)
      .map((item) => (typeof item === 'object' && item !== null ? removeUndefined(item) : item)) as unknown as T;
  }
  const result: Record<string, any> = {};
  for (const [key, val] of Object.entries(value)) {
    if (val !== undefined) {
      result[key] = typeof val === 'object' && val !== null ? removeUndefined(val) : val;
    }
  }
  return result as T;
};

/**
 * Sends a verification email to the user with a continue URL pointing back to
 * the production website (https://nebnotes.pages.dev/auth/verify-email?verified=true).
 * If the continue URL domain is not yet authorized in Firebase Console (auth/unauthorized-continue-uri),
 * it falls back cleanly to Firebase's default template URL so the email is never blocked.
 */
export const dispatchEmailVerification = async (targetUser: User): Promise<void> => {
  const origin = typeof window !== 'undefined' && window.location.origin.includes('nebnotes.pages.dev')
    ? 'https://nebnotes.pages.dev'
    : typeof window !== 'undefined'
    ? window.location.origin
    : 'https://nebnotes.pages.dev';

  const actionCodeSettings = {
    url: `${origin}/auth/verify-email?verified=true`,
    handleCodeInApp: false,
  };

  try {
    await sendEmailVerification(targetUser, actionCodeSettings);
  } catch (err: unknown) {
    const e = err as { code?: string; message?: string };
    if (e?.code === 'auth/unauthorized-continue-uri') {
      console.warn('Action continue URL not authorized in Firebase Console. Falling back to default URL:', err);
      await sendEmailVerification(targetUser);
    } else {
      throw err;
    }
  }
};

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  profileLoading: boolean;
  needsProfileCompletion: boolean;
  isConfigured: boolean;
  signUpWithEmail: (
    email: string,
    pass: string,
    name: string,
    phone: string,
    targetGrade?: string,
    targetStream?: string
  ) => Promise<{ verificationEmailSent: boolean; verificationEmailError?: string }>;
  signUpBachelorWithEmail: (
    input: BachelorRegistrationInput
  ) => Promise<{ verificationEmailSent: boolean; verificationEmailError?: string }>;
  signInWithEmail: (email: string, pass: string, rememberMe?: boolean) => Promise<{ needsPhone: boolean }>;
  signInWithGoogle: (targetGrade?: string, targetStream?: string) => Promise<{ isNewUser: boolean; needsPhone: boolean }>;
  completeProfile: (phone: string, targetGrade?: string, targetStream?: string) => Promise<void>;
  completeBachelorProfile: (input: BachelorProfileCompletionInput) => Promise<void>;
  uploadProfilePicture: (
    file: File,
    onProgress?: (percent: number) => void
  ) => Promise<{ photoURL: string; profileImagePath: string }>;
  removeProfilePicture: () => Promise<void>;
  updatePhoneNumber: (phone: string) => Promise<void>;
  updateAcademicPreferences: (targetGrade: string, targetStream?: string) => Promise<void>;
  updateBachelorPreferences: (prefs: {
    bachelorProgrammeId?: string;
    bachelorCurriculumProfileId?: string;
    bachelorSemester?: number;
    learningTrack?: 'school' | 'bachelors';
  }) => Promise<void>;
  updateUserProfile: (updates: Partial<UserProfile>) => Promise<void>;
  recordStudyActivity: () => Promise<UserStudyStreak | null>;
  resendVerificationEmail: () => Promise<{ alreadyVerified: boolean }>;
  sendPasswordReset: (email: string) => Promise<void>;
  signOutUser: () => Promise<void>;
  reloadUser: () => Promise<User | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const PRIMARY_SUPER_ADMIN_UID = 'EOEsG9lRroa5NjqAnGLSOU8VWi93';
let primaryOwnerAccountControlsReconciled = false;
let primaryOwnerAccountControlsReconciliation: Promise<boolean> | null = null;

async function ensurePrimaryOwnerAccountControlsReconciled(firebaseUser: User): Promise<boolean> {
  if (primaryOwnerAccountControlsReconciled) return true;

  if (!primaryOwnerAccountControlsReconciliation) {
    primaryOwnerAccountControlsReconciliation = (async () => {
      try {
        const idToken = await firebaseUser.getIdToken();
        const response = await fetch('/api/admin/students', {
          method: 'GET',
          headers: { Authorization: `Bearer ${idToken}` },
          credentials: 'same-origin',
          cache: 'no-store',
          signal: AbortSignal.timeout(12000),
        });
        if (!response.ok) {
          console.warn('Primary-owner student account reconciliation was not confirmed.');
          return false;
        }
        return true;
      } catch (error) {
        console.warn('Primary-owner student account reconciliation failed:', error);
        return false;
      }
    })();
  }

  const pending = primaryOwnerAccountControlsReconciliation;
  const completed = await pending;
  if (completed) primaryOwnerAccountControlsReconciled = true;
  if (primaryOwnerAccountControlsReconciliation === pending) {
    primaryOwnerAccountControlsReconciliation = null;
  }
  return completed;
}

const ACTIVE_UID_KEY = 'neb_notes_active_uid';
const USER_SCOPED_STORAGE_KEYS = [
  'neb_notes_user_bookmarks',
  'neb_notes_user_progress',
  'neb_notes_quiz_history',
  'neb_notes_error_reports',
  'neb_notes_bachelor_state',
  'neb_notes_bachelor_admin_content',
];

export const clearPrivateStudyCache = (nextUid?: string | null) => {
  if (typeof window === 'undefined') return;
  try {
    const prevUid = localStorage.getItem(ACTIVE_UID_KEY);
    if (!nextUid || (prevUid && prevUid !== nextUid)) {
      for (const k of USER_SCOPED_STORAGE_KEYS) {
        localStorage.removeItem(k);
      }
    }
    if (nextUid) {
      localStorage.setItem(ACTIVE_UID_KEY, nextUid);
    } else {
      localStorage.removeItem(ACTIVE_UID_KEY);
    }
  } catch {
    // Ignore storage access errors
  }
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [profileLoading, setProfileLoading] = useState<boolean>(false);
  const [needsProfileCompletion, setNeedsProfileCompletion] = useState<boolean>(false);
  const configured = isFirebaseConfigured();

  // Keep cross-device sync out of the public site's shared client bundle.
  // The sync services are loaded only for a fully resolved active student
  // session; signed-out readers and public routes do not pay their code cost.
  useEffect(() => {
    if (
      !user?.uid ||
      profile?.uid !== user.uid ||
      profile.role !== 'student' ||
      profile.accountStatus !== 'active' ||
      loading ||
      profileLoading
    ) return undefined;

    let disposed = false;
    let stopSchoolSync: (() => void) | null = null;
    let stopCsitSync: (() => void) | null = null;

    void Promise.all([
      import('./learningSync'),
      import('./bachelorStore'),
    ]).then(([schoolSync, bachelorStoreModule]) => {
      // A dynamic import may finish after sign-out or an account switch.
      // Never attach listeners to a stale Firebase session.
      if (disposed || auth.currentUser?.uid !== user.uid) return;
      stopSchoolSync = schoolSync.startWebsiteLearningSync(user.uid);
      stopCsitSync = bachelorStoreModule.startCsitStudentStateSync(user.uid);
    }).catch(() => {
      // Learning remains available locally when an optional sync chunk fails.
    });

    return () => {
      disposed = true;
      stopSchoolSync?.();
      stopCsitSync?.();
    };
  }, [user?.uid, profile?.uid, profile?.accountStatus, loading, profileLoading]);

  // Baseline profile constructor from Firebase Auth user (available immediately with zero network delay)
  const createBaselineProfile = (firebaseUser: User): UserProfile => ({
    uid: firebaseUser.uid,
    displayName: firebaseUser.displayName || 'Student',
    email: firebaseUser.email || '',
    phoneNumber: firebaseUser.phoneNumber || '',
    phoneVerified: false,
    role: 'student',
    accountStatus: 'active',
    accountStatusUpdatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    photoURL: firebaseUser.photoURL || undefined,
    preferences: {
      targetGrade: '12',
      targetStream: 'science',
    },
  });

  // A missing profile may be created only after the server confirms that an
  // existing D1 account-control row is still active. This prevents profile
  // bootstrap from bypassing a suspended/deleted D1 record.
  const assertStudentProfileBootstrapAllowed = async (firebaseUser: User): Promise<void> => {
    const idToken = await firebaseUser.getIdToken();
    const response = await fetch('/api/auth/profile-bootstrap', {
      method: 'GET',
      headers: { Authorization: `Bearer ${idToken}` },
      credentials: 'same-origin',
      cache: 'no-store',
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) {
      const payload = await response.json().catch(() => null) as { error?: string } | null;
      throw new Error(payload?.error || 'Student account status could not be confirmed. Please retry shortly.');
    }
  };

  // Load and enrich user profile from Firestore. The account-status field is
  // server-controlled: only the immutable primary owner may run the legacy
  // account-control reconciliation; ordinary students can never self-promote.
  const loadProfile = async (firebaseUser: User): Promise<boolean> => {
    setProfileLoading(true);
    try {
      // The owner-only scan repairs legacy profiles across the whole student
      // population once per browser session; the server marker prevents repeat scans.
      const ownerAccountControlsReconciled = firebaseUser.uid === PRIMARY_SUPER_ADMIN_UID
        ? await ensurePrimaryOwnerAccountControlsReconciled(firebaseUser)
        : false;
      const userDocRef = doc(db, 'users', firebaseUser.uid);
      const docSnap = await getDoc(userDocRef);

      if (docSnap.exists()) {
        let data = docSnap.data() as UserProfile;

        // Re-read this profile after the owner-only migration. D1's existing
        // restrictive status wins, so suspended/deleted accounts stay blocked.
        if (ownerAccountControlsReconciled && data.accountStatus === undefined) {
          const refreshedDoc = await getDoc(userDocRef);
          if (refreshedDoc.exists()) data = refreshedDoc.data() as UserProfile;
        }

        setProfile(data);
        const phoneCheck = validateAndNormalizePhoneNumber(data.phoneNumber || '');
        const needsPhone = !phoneCheck.valid || !phoneCheck.value;
        setNeedsProfileCompletion(needsPhone);
        return needsPhone;
      } else {
        // Older Firebase Auth users may predate the Firestore profile flow.
        // Persist the same validated baseline used by new registrations;
        // local React state alone is insufficient for server-side access checks.
        const fallbackProfile = createBaselineProfile(firebaseUser);
        await assertStudentProfileBootstrapAllowed(firebaseUser);
        // Create a baseline only when the document is still absent. A concurrent
        // email/Google signup or phone-completion write must win over this read.
        const persistedProfile = await runTransaction(db, async (transaction) => {
          const latestSnapshot = await transaction.get(userDocRef);
          if (latestSnapshot.exists()) return latestSnapshot.data() as UserProfile;
          transaction.set(userDocRef, removeUndefined(fallbackProfile), { merge: true });
          return fallbackProfile;
        });
        setProfile(persistedProfile);
        const phoneCheck = validateAndNormalizePhoneNumber(persistedProfile.phoneNumber || '');
        const needsPhone = !phoneCheck.valid || !phoneCheck.value;
        setNeedsProfileCompletion(needsPhone);
        return needsPhone;
      }
    } catch (err) {
      console.warn('Could not load or initialise the Firestore student profile:', err);
      // Do not treat an inconclusive read as proof that the required phone is
      // present. A completion attempt reads/merges the existing document and
      // will surface a retryable Firestore error rather than replacing it.
      const knownPhone = profile?.uid === firebaseUser.uid
        ? profile.phoneNumber || ''
        : firebaseUser.phoneNumber || '';
      const needsPhone = !validateAndNormalizePhoneNumber(knownPhone).valid;
      setNeedsProfileCompletion(needsPhone);
      return needsPhone;
    } finally {
      setProfileLoading(false);
    }
  };

  // Safely create or update user profile fields in accordance with strict Firestore security rules
  const upsertProfileFields = async (
    targetUser: User,
    fields: Record<string, unknown>
  ): Promise<void> => {
    const userDocRef = doc(db, 'users', targetUser.uid);
    // A failed read is not proof that an account document is missing. Propagate
    // Firestore errors instead of replacing an existing profile with a baseline.
    const snap = await getDoc(userDocRef);
    if (snap.exists()) {
      const {
        uid: _u,
        role: _r,
        phoneVerified: _pv,
        createdAt: _ca,
        email: _em,
        ...safeFields
      } = fields;
      await updateDoc(userDocRef, removeUndefined(safeFields));
    } else {
      const baseline = createBaselineProfile(targetUser);
      await setDoc(
        userDocRef,
        removeUndefined({
          ...baseline,
          ...fields,
          uid: targetUser.uid,
          role: 'student' as const,
          accountStatus: 'active',
          accountStatusUpdatedAt: new Date().toISOString(),
          phoneVerified: false,
          createdAt: baseline.createdAt,
        })
      );
    }
  };

  useEffect(() => {
    if (!configured) {
      setUser(null);
      setProfile(null);
      setNeedsProfileCompletion(false);
      setLoading(false);
      setProfileLoading(false);
      return;
    }

    // onIdTokenChanged fires on sign-in, sign-out, token refresh, and after user.reload().
    // Resolve against auth.currentUser as well so an older initial null callback cannot
    // erase a session that Firebase has already restored or just established.
    // Keep the private-image HttpOnly cookie in step with Firebase sign-in,
    // token refresh and sign-out. Serialize callbacks so an old logout cannot
    // clear a newer user's session cookie.
    let profileSessionQueue: Promise<void> = Promise.resolve();
    const unsubscribe = onIdTokenChanged(auth, (currentUser) => {
      const resolvedUser = currentUser ?? auth.currentUser;
      profileSessionQueue = profileSessionQueue
        .catch(() => undefined)
        .then(async () => {
          try {
            if (resolvedUser) {
              const idToken = await resolvedUser.getIdToken();
              const response = await fetch('/api/profile-picture/session', {
                method: 'POST',
                headers: {
                  Authorization: 'Bearer ' + idToken,
                  'X-NEB-Profile-Session': '1',
                },
                credentials: 'same-origin',
                cache: 'no-store',
                signal: AbortSignal.timeout(8000),
              });
              if (!response.ok) throw new Error('Profile image session rejected.');
            } else {
              const response = await fetch('/api/profile-picture/session', {
                method: 'DELETE',
                headers: { 'X-NEB-Profile-Session': '1' },
                credentials: 'same-origin',
                cache: 'no-store',
                signal: AbortSignal.timeout(8000),
              });
              if (!response.ok) throw new Error('Profile image session could not be cleared.');
            }
          } catch {
            // Fail closed for private image reads without blocking Firebase sign-in.
            console.warn('Private profile image session could not be synchronized.');
          }

          if (resolvedUser) {
            clearPrivateStudyCache(resolvedUser.uid);
            setUser(cloneFirebaseUser(resolvedUser));
            setProfile((prev) =>
              prev && prev.uid === resolvedUser.uid ? prev : createBaselineProfile(resolvedUser)
            );
            setLoading(false);
            loadProfile(resolvedUser);
          } else {
            setUser(null);
            setProfile(null);
            setNeedsProfileCompletion(false);
            setLoading(false);
            setProfileLoading(false);
          }
        });
    });

    return () => unsubscribe();
  }, [configured]);

  // 1. Email & Password Registration
  const signUpWithEmail = async (
    email: string,
    pass: string,
    name: string,
    phone: string,
    targetGrade = '12',
    targetStream = 'science'
  ) => {
    const emailError = getRegistrationEmailError(email);
    if (emailError) throw new Error(emailError);
    const passwordError = getRegistrationPasswordError(pass);
    if (passwordError) throw new Error(passwordError);
    const phoneCheck = validateAndNormalizePhoneNumber(phone);
    if (!phoneCheck.valid || !phoneCheck.value) {
      throw new Error(phoneCheck.error || 'Please provide a valid mobile phone number.');
    }
    const cleanPhone = phoneCheck.value;

    // Keep newly registered students signed in across page navigation and browser restarts.
    await setPersistence(auth, browserLocalPersistence);
    const cred = await createUserWithEmailAndPassword(auth, email, pass);
    const newUser = cred.user;

    await updateProfile(newUser, { displayName: name });
    clearPrivateStudyCache(newUser.uid);
    setUser(cloneFirebaseUser(newUser));
    setProfile(createBaselineProfile(newUser));
    setLoading(false);

    // 3. Send email verification safely without discarding the created account on mail-dispatch failure
    let verificationEmailSent = true;
    let verificationEmailError: string | undefined;
    try {
      await dispatchEmailVerification(newUser);
    } catch (e: unknown) {
      verificationEmailSent = false;
      const err = e as { code?: string; message?: string };
      verificationEmailError = err?.message || 'Could not send the initial verification email.';
      console.warn('Initial email verification send warning:', e);
    }

    // 4. Save mandatory student profile in Firestore
    const newProfile: UserProfile = {
      uid: newUser.uid,
      displayName: name,
      email: newUser.email || email,
      phoneNumber: cleanPhone,
      phoneVerified: false, // Phone is required profile information; it is not SMS-verified
      role: 'student',
      accountStatus: 'active',
      accountStatusUpdatedAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      preferences: {
        targetGrade: ['6', '7', '8', '9', '10', '11', '12'].includes(targetGrade) ? targetGrade : '12',
        targetStream: (targetGrade === '11' || targetGrade === '12') &&
          HIGHER_SECONDARY_STREAMS.includes(targetStream as (typeof HIGHER_SECONDARY_STREAMS)[number])
            ? targetStream
            : (targetGrade === '11' || targetGrade === '12') ? 'science' : 'general',
      },
      education: { studyStatus: 'currently_studying' },
    };

    await setDoc(doc(db, 'users', newUser.uid), newProfile, { merge: true });
    trackAnalyticsEvent('student_registration', { method: 'email' });
    setProfile(newProfile);
    setNeedsProfileCompletion(false);
    return { verificationEmailSent, verificationEmailError };
  };

  // Upload optional profile pictures to the free Cloudflare D1 media store (JPG/PNG/WebP, <= 5 MiB).
  const deleteStoredProfileImage = async (targetUser: User, profileImagePath: string): Promise<void> => {
    const ownedPrefix = `profile-media/${targetUser.uid}/`;
    if (!profileImagePath.startsWith(ownedPrefix)) return;
    const validKey = new RegExp(
      `^profile-media/${targetUser.uid}/[a-f0-9-]{36}-avatar\\.(jpg|png|webp)$`,
      'i'
    );
    if (!validKey.test(profileImagePath)) return;

    const response = await fetch('/api/profile-picture', {
      method: 'DELETE',
      headers: {
        Authorization: 'Bearer ' + await targetUser.getIdToken(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ profileImagePath }),
    });
    if (!response.ok && response.status !== 404) {
      const payload = await response.json().catch(() => ({})) as { error?: string };
      throw new Error(payload.error || 'Could not remove the previous profile picture.');
    }
  };

  const uploadProfilePictureForUser = async (
    targetUser: User,
    file: File,
    onProgress?: (percent: number) => void
  ): Promise<{ photoURL: string; profileImagePath: string }> => {
    const check = validateProfileImageFile(file);
    if (!check.valid || !check.value) {
      throw new Error(check.error || 'Invalid profile picture file.');
    }

    const form = new FormData();
    form.append('file', file, file.name || `avatar.${check.value.extension}`);
    if (onProgress) onProgress(1);

    const response = await fetch('/api/profile-picture', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + await targetUser.getIdToken() },
      body: form,
    });
    const payload = await response.json().catch(() => ({})) as {
      photoURL?: string;
      profileImagePath?: string;
      error?: string;
    };
    if (!response.ok || typeof payload.photoURL !== 'string' || typeof payload.profileImagePath !== 'string') {
      throw new Error(payload.error || 'Could not upload profile picture. Please retry.');
    }

    try {
      await updateProfile(targetUser, { photoURL: payload.photoURL });
    } catch (error) {
      await deleteStoredProfileImage(targetUser, payload.profileImagePath).catch(() => undefined);
      throw error;
    }

    if (onProgress) onProgress(100);
    return { photoURL: payload.photoURL, profileImagePath: payload.profileImagePath };
  };

  const uploadProfilePicture = async (
    file: File,
    onProgress?: (percent: number) => void
  ) => {
    const currentUser = auth.currentUser || user;
    if (!currentUser) throw new Error('You must be signed in to upload a profile picture.');
    const previousPath = profile?.profileImagePath;
    const { photoURL, profileImagePath } = await uploadProfilePictureForUser(
      currentUser,
      file,
      onProgress
    );

    const nowIso = new Date().toISOString();
    await upsertProfileFields(currentUser, {
      photoURL,
      profileImagePath,
      updatedAt: nowIso,
    });
    setUser(cloneFirebaseUser(currentUser));
    setProfile((prev) =>
      prev ? { ...prev, photoURL, profileImagePath, updatedAt: nowIso } : prev
    );

    if (previousPath && previousPath !== profileImagePath) {
      await deleteStoredProfileImage(currentUser, previousPath).catch(() => undefined);
    }
    return { photoURL, profileImagePath };
  };

  const removeProfilePicture = async () => {
    const currentUser = auth.currentUser || user;
    if (!currentUser) throw new Error('You must be signed in to remove your profile picture.');
    const existingPath = profile?.profileImagePath;
    if (existingPath?.startsWith(`profile-media/${currentUser.uid}/`)) {
      await deleteStoredProfileImage(currentUser, existingPath);
    }
    try {
      await updateProfile(currentUser, { photoURL: '' });
    } catch {
      // Ignore if the Firebase Auth photoURL clear fails; Firestore remains authoritative for the profile.
    }
    const nowIso = new Date().toISOString();
    await upsertProfileFields(currentUser, {
      photoURL: '',
      profileImagePath: '',
      updatedAt: nowIso,
    });
    setProfile((prev) =>
      prev ? { ...prev, photoURL: undefined, profileImagePath: '', updatedAt: nowIso } : prev
    );
  };

  // 1b. Bachelor's Portal Registration (strictly collects only required Bachelor's fields)
  const signUpBachelorWithEmail = async (input: BachelorRegistrationInput) => {
    const cleanName = input.fullName.trim().replace(/\s+/g, ' ');
    const cleanEmail = input.email.trim();
    const phoneCheck = validateAndNormalizePhoneNumber(input.phoneNumber);
    if (!phoneCheck.valid || !phoneCheck.value) {
      throw new Error(phoneCheck.error || 'Please provide a valid mobile phone number.');
    }
    const cleanPhone = phoneCheck.value;
    const cleanCollege = input.currentCollege.trim().replace(/\s+/g, ' ');
    const cleanPrevEdu = input.previousEducation?.trim().replace(/\s+/g, ' ') || undefined;
    const cleanPrevCollege = input.previousCollege?.trim().replace(/\s+/g, ' ') || undefined;
    const programme = input.programme || 'csit';
    const selectedSemester = input.selectedSemester;

    const emailError = getRegistrationEmailError(cleanEmail);
    if (emailError) throw new Error(emailError);
    const passwordError = getRegistrationPasswordError(input.password);
    if (passwordError) throw new Error(passwordError);

    // Keep newly registered Bachelor's students signed in across page navigation and browser restarts.
    await setPersistence(auth, browserLocalPersistence);
    const cred = await createUserWithEmailAndPassword(auth, cleanEmail, input.password);
    const newUser = cred.user;

    await updateProfile(newUser, { displayName: cleanName });
    clearPrivateStudyCache(newUser.uid);
    setUser(cloneFirebaseUser(newUser));
    setProfile(createBaselineProfile(newUser));
    setLoading(false);

    // 3. Optional profile picture upload (non-blocking if omitted)
    let uploadedPhoto: { photoURL: string; profileImagePath: string } | null = null;
    if (input.profilePictureFile) {
      uploadedPhoto = await uploadProfilePictureForUser(newUser, input.profilePictureFile);
    }

    // 4. Send Firebase email verification without discarding the created account on mail-dispatch failure
    let verificationEmailSent = true;
    let verificationEmailError: string | undefined;
    try {
      await dispatchEmailVerification(newUser);
    } catch (e: unknown) {
      verificationEmailSent = false;
      const err = e as { code?: string; message?: string };
      verificationEmailError = err?.message || 'Could not send the initial verification email.';
      console.warn('Initial email verification send warning:', e);
    }

    // 5. Save Bachelor's student profile in Firestore (NO excluded fields)
    const nowIso = new Date().toISOString();
    const newProfile: UserProfile = removeUndefined({
      uid: newUser.uid,
      displayName: cleanName,
      fullName: cleanName,
      email: newUser.email || cleanEmail,
      phoneNumber: cleanPhone,
      phoneVerified: false,
      role: 'student',
      accountStatus: 'active',
      accountStatusUpdatedAt: new Date().toISOString(),
      currentCollege: cleanCollege,
      ...(cleanPrevEdu ? { previousEducation: cleanPrevEdu } : {}),
      ...(cleanPrevCollege ? { previousCollege: cleanPrevCollege } : {}),
      selectedSemester,
      programme,
      bachelorProfileCompleted: true,
      ...(uploadedPhoto ? { photoURL: uploadedPhoto.photoURL, profileImagePath: uploadedPhoto.profileImagePath } : {}),
      createdAt: nowIso,
      updatedAt: nowIso,
      preferences: {
        learningTrack: 'bachelors',
        bachelorProgrammeId: programme,
        bachelorCurriculumProfileId: 'csit-2079-grading',
        bachelorSemester: selectedSemester,
      },
    });

    await setDoc(doc(db, 'users', newUser.uid), newProfile, { merge: true });
    await setDoc(
      doc(db, 'users', newUser.uid, 'bachelor_state', 'default'),
      {
        programmeId: programme,
        curriculumProfileId: 'csit-2079-grading',
        currentSemester: selectedSemester,
        savedCourseIds: [],
        savedResourceIds: [],
        completedUnitIds: [],
        recentCourseIds: [],
        updatedAt: nowIso,
      },
      { merge: true }
    ).catch(() => {});

    setProfile(newProfile);
    setNeedsProfileCompletion(false);
    trackAnalyticsEvent('student_registration', { method: 'email', programme_type: 'bachelors' });
    return { verificationEmailSent, verificationEmailError };
  };

  // 2. Email & Password Login
  const signInWithEmail = async (
    email: string,
    pass: string,
    rememberMe = true
  ): Promise<{ needsPhone: boolean }> => {
    await setPersistence(auth, rememberMe ? browserLocalPersistence : browserSessionPersistence);
    const cred = await signInWithEmailAndPassword(auth, email, pass);
    clearPrivateStudyCache(cred.user.uid);
    setUser(cloneFirebaseUser(cred.user));
    setProfile((prev) =>
      prev && prev.uid === cred.user.uid ? prev : createBaselineProfile(cred.user)
    );
    setLoading(false);
    const needsPhone = await loadProfile(cred.user);
    trackAnalyticsEvent('login_success', { provider: 'email' });
    return { needsPhone };
  };

  // 3. Google Sign-In
  const signInWithGoogle = async (
    targetGrade = '12',
    targetStream = 'science'
  ): Promise<{ isNewUser: boolean; needsPhone: boolean }> => {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    await setPersistence(auth, browserLocalPersistence);
    const cred = await signInWithPopup(auth, provider, browserPopupRedirectResolver);
    const googleUser = cred.user;
    const isNewGoogleAccount = getAdditionalUserInfo(cred)?.isNewUser === true;
    clearPrivateStudyCache(googleUser.uid);
    setUser(cloneFirebaseUser(googleUser));
    setProfile((prev) =>
      prev && prev.uid === googleUser.uid ? prev : createBaselineProfile(googleUser)
    );
    setLoading(false);
    trackAnalyticsEvent('login_success', { provider: 'google' });

    const userDocRef = doc(db, 'users', googleUser.uid);

    // Timeout race guard (3.5s) to prevent indefinite hanging on slow/blocked Firestore queries
    let docSnap;
    try {
      const docPromise = getDoc(userDocRef);
      const timeoutPromise = new Promise<null>((resolve) => setTimeout(() => resolve(null), 3500));
      docSnap = await Promise.race([docPromise, timeoutPromise]);
    } catch (error) {
      console.warn('Firestore doc read error during Google sign-in:', error);
      throw new Error('Your Google account is signed in, but its student profile could not be loaded. No profile data was changed. Please retry.');
    }
    if (!docSnap) {
      throw new Error('Your Google account is signed in, but its student profile is taking too long to load. No profile data was changed. Please retry.');
    }

    if (docSnap.exists()) {
      let existing = docSnap.data() as UserProfile;
      if (isNewGoogleAccount) {
        // The auth-state listener may have transactionally created a default
        // profile before this registration handler read Firestore. Firebase's
        // explicit isNewUser result distinguishes that case from a returning
        // student, so persist the newly selected grade/stream without replacing
        // a phone number or any other profile fields saved concurrently.
        existing = await runTransaction(db, async (transaction) => {
          const latestSnapshot = await transaction.get(userDocRef);
          if (!latestSnapshot.exists()) {
            const nowIso = new Date().toISOString();
            const newProfile: UserProfile = {
              uid: googleUser.uid,
              displayName: googleUser.displayName || 'Student',
              email: googleUser.email || '',
              phoneNumber: '',
              phoneVerified: false,
              role: 'student',
              accountStatus: 'active',
              accountStatusUpdatedAt: nowIso,
              createdAt: nowIso,
              updatedAt: nowIso,
              photoURL: googleUser.photoURL || undefined,
              preferences: {
                targetGrade: ['6', '7', '8', '9', '10', '11', '12'].includes(targetGrade) ? targetGrade : '12',
                targetStream: (targetGrade === '11' || targetGrade === '12') &&
                  HIGHER_SECONDARY_STREAMS.includes(targetStream as (typeof HIGHER_SECONDARY_STREAMS)[number])
                    ? targetStream
                    : (targetGrade === '11' || targetGrade === '12') ? 'science' : 'general',
              },
              education: { studyStatus: 'currently_studying' },
            };
            transaction.set(userDocRef, removeUndefined(newProfile), { merge: true });
            return newProfile;
          }
          const current = latestSnapshot.data() as UserProfile;
          const grade = ['6', '7', '8', '9', '10', '11', '12'].includes(targetGrade) ? targetGrade : '12';
          const stream = (grade === '11' || grade === '12') &&
            HIGHER_SECONDARY_STREAMS.includes(targetStream as (typeof HIGHER_SECONDARY_STREAMS)[number])
              ? targetStream
              : (grade === '11' || grade === '12') ? 'science' : 'general';
          const updated: UserProfile = {
            ...current,
            updatedAt: new Date().toISOString(),
            preferences: {
              ...(current.preferences || {}),
              targetGrade: grade,
              targetStream: stream,
            },
            education: {
              ...(current.education || {}),
              studyStatus: current.education?.studyStatus || 'currently_studying',
            },
          };
          transaction.set(userDocRef, removeUndefined(updated), { merge: true });
          return updated;
        });
      }
      const phoneCheck = validateAndNormalizePhoneNumber(existing.phoneNumber || '');
      const needsPhone = !phoneCheck.valid || !phoneCheck.value;
      setProfile(existing);
      setNeedsProfileCompletion(needsPhone);
      return { isNewUser: isNewGoogleAccount, needsPhone };
    } else {
      // First-time Google user. A timeout or failed read is handled above and
      // must never be treated as proof that this is a new account.
      const newProfile: UserProfile = {
        uid: googleUser.uid,
        displayName: googleUser.displayName || 'Student',
        email: googleUser.email || '',
        phoneNumber: '',
        phoneVerified: false,
        role: 'student',
        accountStatus: 'active',
        accountStatusUpdatedAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        photoURL: googleUser.photoURL || undefined,
        preferences: {
          targetGrade: ['6', '7', '8', '9', '10', '11', '12'].includes(targetGrade) ? targetGrade : '12',
          targetStream: (targetGrade === '11' || targetGrade === '12') &&
            HIGHER_SECONDARY_STREAMS.includes(targetStream as (typeof HIGHER_SECONDARY_STREAMS)[number])
              ? targetStream
              : (targetGrade === '11' || targetGrade === '12') ? 'science' : 'general',
        },
        education: { studyStatus: 'currently_studying' },
      };

      // A profile may have been created by the auth-state listener while the
      // initial read above was in flight. Re-check transactionally so the
      // empty-phone baseline can never overwrite that student's completed data.
      await assertStudentProfileBootstrapAllowed(googleUser);
      const result = await runTransaction(db, async (transaction) => {
        const latestSnapshot = await transaction.get(userDocRef);
        if (latestSnapshot.exists()) {
          return {
            profile: latestSnapshot.data() as UserProfile,
            isNewUser: false,
          };
        }
        transaction.set(userDocRef, removeUndefined(newProfile), { merge: true });
        return { profile: newProfile, isNewUser: true };
      });
      const phoneCheck = validateAndNormalizePhoneNumber(result.profile.phoneNumber || '');
      const needsPhone = !phoneCheck.valid || !phoneCheck.value;
      setProfile(result.profile);
      setNeedsProfileCompletion(needsPhone);

      return { isNewUser: result.isNewUser, needsPhone };
    }
  };

  // 4. Complete Profile (required phone number and, when applicable, school grade/stream)
  const completeProfile = async (
    phone: string,
    targetGrade?: string,
    targetStream?: string
  ) => {
    const currentUser = auth.currentUser || user;
    if (!currentUser) throw new Error('You must be signed in to complete your profile.');
    const phoneCheck = validateAndNormalizePhoneNumber(phone);
    if (!phoneCheck.valid || !phoneCheck.value) {
      throw new Error(phoneCheck.error || 'Please provide a valid mobile phone number.');
    }
    const cleanPhone = phoneCheck.value;

    const userDocRef = doc(db, 'users', currentUser.uid);
    const normalizedStream = (targetGrade === '11' || targetGrade === '12')
      ? (HIGHER_SECONDARY_STREAMS.includes(targetStream as (typeof HIGHER_SECONDARY_STREAMS)[number])
        ? targetStream
        : 'science')
      : 'general';

    const nowIso = new Date().toISOString();
    const existingProfileSnapshot = await getDoc(userDocRef);
    const savedPreferences = existingProfileSnapshot.exists()
      ? (existingProfileSnapshot.data() as UserProfile).preferences
      : profile?.preferences;
    const preferences = targetGrade
      ? { ...(savedPreferences || {}), targetGrade, targetStream: normalizedStream }
      : undefined;

    await upsertProfileFields(currentUser, {
      phoneNumber: cleanPhone,
      updatedAt: nowIso,
      ...(preferences ? { preferences } : {}),
    });

    setProfile((prev): UserProfile => {
      if (prev) {
        return {
          ...prev,
          phoneNumber: cleanPhone,
          phoneVerified: false,
          updatedAt: nowIso,
          ...(preferences ? { preferences } : {}),
        };
      }
      return {
        uid: currentUser.uid,
        displayName: currentUser.displayName || 'Student',
        email: currentUser.email || '',
        phoneNumber: cleanPhone,
        phoneVerified: false,
        role: 'student',
        accountStatus: 'active',
        accountStatusUpdatedAt: new Date().toISOString(),
        createdAt: nowIso,
        updatedAt: nowIso,
        preferences: preferences || { targetGrade: '12', targetStream: 'science' },
      };
    });
    setNeedsProfileCompletion(false);
  };

  // 4b. Complete Bachelor's Profile (e.g. after Google Sign-In or existing incomplete account)
  const completeBachelorProfile = async (input: BachelorProfileCompletionInput) => {
    const currentUser = auth.currentUser || user;
    if (!currentUser) throw new Error('You must be signed in to complete your profile.');

    const cleanName = input.fullName.trim().replace(/\s+/g, ' ');
    const phoneCheck = validateAndNormalizePhoneNumber(input.phoneNumber);
    if (!phoneCheck.valid || !phoneCheck.value) {
      throw new Error(phoneCheck.error || 'Please provide a valid mobile phone number.');
    }
    const cleanPhone = phoneCheck.value;
    const cleanCollege = input.currentCollege.trim().replace(/\s+/g, ' ');
    const cleanPrevEdu = input.previousEducation?.trim().replace(/\s+/g, ' ') || undefined;
    const cleanPrevCollege = input.previousCollege?.trim().replace(/\s+/g, ' ') || undefined;
    const programme = input.programme || 'csit';
    const selectedSemester = input.selectedSemester;

    if (cleanName && currentUser.displayName !== cleanName) {
      await updateProfile(currentUser, { displayName: cleanName }).catch(() => {});
    }

    let uploadedPhoto: { photoURL: string; profileImagePath: string } | null = null;
    if (input.profilePictureFile) {
      uploadedPhoto = await uploadProfilePictureForUser(currentUser, input.profilePictureFile);
    }

    const nowIso = new Date().toISOString();
    const nextPrefs: UserPreferences = removeUndefined({
      ...(profile?.preferences || {}),
      learningTrack: 'bachelors',
      bachelorProgrammeId: programme,
      bachelorCurriculumProfileId: 'csit-2079-grading',
      bachelorSemester: selectedSemester,
    });

    const fieldsToSave: Record<string, unknown> = {
      displayName: cleanName,
      fullName: cleanName,
      phoneNumber: cleanPhone,
      currentCollege: cleanCollege,
      selectedSemester,
      programme,
      bachelorProfileCompleted: true,
      preferences: nextPrefs,
      updatedAt: nowIso,
      ...(cleanPrevEdu ? { previousEducation: cleanPrevEdu } : {}),
      ...(cleanPrevCollege ? { previousCollege: cleanPrevCollege } : {}),
      ...(uploadedPhoto ? { photoURL: uploadedPhoto.photoURL, profileImagePath: uploadedPhoto.profileImagePath } : {}),
    };

    await upsertProfileFields(currentUser, fieldsToSave);
    await setDoc(
      doc(db, 'users', currentUser.uid, 'bachelor_state', 'default'),
      {
        programmeId: programme,
        curriculumProfileId: 'csit-2079-grading',
        currentSemester: selectedSemester,
        savedCourseIds: [],
        savedResourceIds: [],
        completedUnitIds: [],
        recentCourseIds: [],
        updatedAt: nowIso,
      },
      { merge: true }
    ).catch(() => {});

    setProfile((prev): UserProfile => {
      const base: UserProfile = prev || createBaselineProfile(currentUser);
      return removeUndefined({
        ...base,
        displayName: cleanName,
        fullName: cleanName,
        phoneNumber: cleanPhone,
        currentCollege: cleanCollege,
        selectedSemester,
        programme,
        bachelorProfileCompleted: true,
        ...(cleanPrevEdu ? { previousEducation: cleanPrevEdu } : {}),
        ...(cleanPrevCollege ? { previousCollege: cleanPrevCollege } : {}),
        ...(uploadedPhoto ? { photoURL: uploadedPhoto.photoURL, profileImagePath: uploadedPhoto.profileImagePath } : {}),
        preferences: nextPrefs,
        updatedAt: nowIso,
      });
    });
    setNeedsProfileCompletion(false);
  };

  // 5. Update Phone Number in Profile
  const updatePhoneNumber = async (phone: string) => {
    const currentUser = auth.currentUser || user;
    if (!currentUser) throw new Error('You must be signed in to update your phone number.');
    const phoneCheck = validateAndNormalizePhoneNumber(phone);
    if (!phoneCheck.valid || !phoneCheck.value) {
      throw new Error(phoneCheck.error || 'Please provide a valid mobile phone number.');
    }
    const cleanPhone = phoneCheck.value;
    const nowIso = new Date().toISOString();

    await upsertProfileFields(currentUser, {
      phoneNumber: cleanPhone,
      updatedAt: nowIso,
    });

    setProfile((prev): UserProfile => {
      if (prev) {
        return {
          ...prev,
          phoneNumber: cleanPhone,
          updatedAt: nowIso,
        };
      }
      return {
        uid: currentUser.uid,
        displayName: currentUser.displayName || 'Student',
        email: currentUser.email || '',
        phoneNumber: cleanPhone,
        phoneVerified: false,
        role: 'student',
        accountStatus: 'active',
        accountStatusUpdatedAt: new Date().toISOString(),
        createdAt: nowIso,
        updatedAt: nowIso,
        preferences: { targetGrade: '12', targetStream: 'science' },
      };
    });
  };

  // 6. Update Academic Preferences (Grade & Stream)
  const updateAcademicPreferences = async (targetGrade: string, targetStream?: string) => {
    const currentUser = auth.currentUser || user;
    if (!currentUser) throw new Error('You must be signed in to update your academic focus.');

    const allowedGrades = ['6', '7', '8', '9', '10', '11', '12'];
    const safeGrade = allowedGrades.includes(targetGrade) ? targetGrade : '12';

    // Single-track general curriculum for Grades 6-10; streams apply to Grades 11-12
    const normalizedStream = (safeGrade === '11' || safeGrade === '12')
      ? (HIGHER_SECONDARY_STREAMS.includes(targetStream as (typeof HIGHER_SECONDARY_STREAMS)[number])
        ? targetStream
        : 'science')
      : 'general';

    const preferences: UserPreferences = {
      ...(profile?.preferences || {}),
      targetGrade: safeGrade,
      targetStream: normalizedStream,
    };
    const nowIso = new Date().toISOString();

    await upsertProfileFields(currentUser, { preferences, updatedAt: nowIso });
    setProfile((prev): UserProfile => {
      if (prev) {
        return {
          ...prev,
          preferences,
          updatedAt: nowIso,
        };
      }
      return {
        uid: currentUser.uid,
        displayName: currentUser.displayName || 'Student',
        email: currentUser.email || '',
        phoneNumber: '',
        phoneVerified: false,
        role: 'student',
        accountStatus: 'active',
        accountStatusUpdatedAt: new Date().toISOString(),
        createdAt: nowIso,
        updatedAt: nowIso,
        photoURL: currentUser.photoURL || undefined,
        preferences,
      };
    });
  };

  // 6b. Update Bachelor's Academic Preferences (Programme, Curriculum Profile, Semester)
  const updateBachelorPreferences = async (bachelorPrefs: {
    bachelorProgrammeId?: string;
    bachelorCurriculumProfileId?: string;
    bachelorSemester?: number;
    learningTrack?: 'school' | 'bachelors';
  }) => {
    const currentUser = auth.currentUser || user;
    if (!currentUser) throw new Error('You must be signed in to save your Bachelor\'s semester preference.');
    const userDocRef = doc(db, 'users', currentUser.uid);

    const sem =
      typeof bachelorPrefs.bachelorSemester === 'number' &&
      Number.isInteger(bachelorPrefs.bachelorSemester) &&
      bachelorPrefs.bachelorSemester >= 1 &&
      bachelorPrefs.bachelorSemester <= 8
        ? bachelorPrefs.bachelorSemester
        : profile?.preferences?.bachelorSemester;

    const safeTrack =
      bachelorPrefs.learningTrack === 'school' || bachelorPrefs.learningTrack === 'bachelors'
        ? bachelorPrefs.learningTrack
        : undefined;

    const preferences: UserPreferences = removeUndefined({
      ...(profile?.preferences || {}),
      ...(safeTrack ? { learningTrack: safeTrack } : {}),
      ...(bachelorPrefs.bachelorProgrammeId === 'csit' ? { bachelorProgrammeId: 'csit' } : {}),
      ...(bachelorPrefs.bachelorCurriculumProfileId === 'csit-2079-grading'
        ? { bachelorCurriculumProfileId: 'csit-2079-grading' }
        : {}),
      ...(sem !== undefined ? { bachelorSemester: sem } : {}),
    });
    const nowIso = new Date().toISOString();

    await upsertProfileFields(currentUser, {
      preferences,
      ...(sem !== undefined ? { selectedSemester: sem } : {}),
      ...(bachelorPrefs.bachelorProgrammeId === 'csit' ? { programme: 'csit' } : {}),
      updatedAt: nowIso,
    });

    setProfile((prev): UserProfile => {
      if (prev) {
        return {
          ...prev,
          preferences,
          ...(sem !== undefined ? { selectedSemester: sem } : {}),
          ...(bachelorPrefs.bachelorProgrammeId === 'csit' ? { programme: 'csit' } : {}),
          updatedAt: nowIso,
        };
      }
      return {
        uid: currentUser.uid,
        displayName: currentUser.displayName || 'Student',
        email: currentUser.email || '',
        phoneNumber: '',
        phoneVerified: false,
        role: 'student',
        accountStatus: 'active',
        accountStatusUpdatedAt: new Date().toISOString(),
        createdAt: nowIso,
        updatedAt: nowIso,
        photoURL: currentUser.photoURL || undefined,
        preferences,
      };
    });
  };

  // 7. Update Student Profile (Name, Phone, and Education)
  const updateUserProfile = async (updates: Partial<UserProfile>) => {
    const currentUser = auth.currentUser || user;
    if (!currentUser) throw new Error('You must be signed in to update your profile.');

    // 1. Sanitize updates - NEVER allow modifying protected security or billing attributes
    const {
      uid: _stripUid,
      role: _stripRole,
      phoneVerified: _stripPhoneVerified,
      createdAt: _stripCreatedAt,
      email: _stripEmail,
      isAdmin: _stripIsAdmin,
      balance: _stripBalance,
      plan: _stripPlan,
      subscription: _stripSub,
      permissions: _stripPerms,
      accountStatus: _stripStatus,
      accountStatusUpdatedAt: _stripAccountStatusUpdatedAt,
      verified: _stripVerified,
      streak: _stripStreak,
      ...safeUpdates
    } = updates as Record<string, any>;

    // 2. Validate input types, trim whitespace, and enforce reasonable limits
    // Do not allow an empty display name to overwrite a valid name
    let cleanDisplayName: string | undefined = undefined;
    if (typeof safeUpdates.displayName === 'string') {
      const trimmed = safeUpdates.displayName.trim();
      if (trimmed.length > 0) {
        cleanDisplayName = trimmed.slice(0, 70);
      } else {
        cleanDisplayName = profile?.displayName || currentUser.displayName || 'Student';
      }
    }

    // Preserve existing phone-number validation and behavior
    let cleanPhone: string | undefined = undefined;
    if (typeof safeUpdates.phoneNumber === 'string') {
      const phoneCheck = validateAndNormalizePhoneNumber(safeUpdates.phoneNumber);
      if (!phoneCheck.valid || !phoneCheck.value) {
        throw new Error(phoneCheck.error || 'Please provide a valid mobile phone number.');
      }
      cleanPhone = phoneCheck.value;
    }

    // Validate and sanitize required Date of Birth (YYYY-MM-DD, non-future calendar date)
    let cleanDob: string | undefined = undefined;
    if (typeof safeUpdates.dateOfBirth === 'string') {
      const dobTrimmed = safeUpdates.dateOfBirth.trim();
      if (/^\d{4}-\d{2}-\d{2}$/.test(dobTrimmed)) {
        const [y, m, d] = dobTrimmed.split('-').map(Number);
        const parsed = new Date(Date.UTC(y, m - 1, d));
        const todayStr = new Date().toISOString().split('T')[0];
        if (
          !isNaN(parsed.getTime()) &&
          parsed.getUTCFullYear() === y &&
          parsed.getUTCMonth() === m - 1 &&
          parsed.getUTCDate() === d &&
          dobTrimmed <= todayStr
        ) {
          cleanDob = dobTrimmed;
        }
      }
    }

    // 3. Deep-merge preferences (preserve targetGrade, targetStream, preferredSubjects, learningGoals)
    let cleanPreferences: UserPreferences | undefined = undefined;
    if (safeUpdates.preferences !== undefined || profile?.preferences !== undefined) {
      const mergedPrefs: UserPreferences = {
        targetGrade: '12',
        targetStream: 'science',
        ...(profile?.preferences || {}),
      };
      if (safeUpdates.preferences) {
        const allowedGrades = ['6', '7', '8', '9', '10', '11', '12'];
        if (typeof safeUpdates.preferences.targetGrade === 'string' && allowedGrades.includes(safeUpdates.preferences.targetGrade.trim())) {
          mergedPrefs.targetGrade = safeUpdates.preferences.targetGrade.trim();
        }
        const allowedStreams = [...HIGHER_SECONDARY_STREAMS, 'general'];
        if (typeof safeUpdates.preferences.targetStream === 'string' && allowedStreams.includes(safeUpdates.preferences.targetStream.trim())) {
          mergedPrefs.targetStream = safeUpdates.preferences.targetStream.trim();
        }
        if (typeof safeUpdates.preferences.learningGoals === 'string') {
          mergedPrefs.learningGoals = safeUpdates.preferences.learningGoals.trim().slice(0, 100);
        }
        if (safeUpdates.preferences.learningTrack === 'school' || safeUpdates.preferences.learningTrack === 'bachelors') {
          mergedPrefs.learningTrack = safeUpdates.preferences.learningTrack;
        }
        if (safeUpdates.preferences.bachelorProgrammeId === 'csit') {
          mergedPrefs.bachelorProgrammeId = 'csit';
        }
        if (safeUpdates.preferences.bachelorCurriculumProfileId === 'csit-2079-grading') {
          mergedPrefs.bachelorCurriculumProfileId = 'csit-2079-grading';
        }
        if (
          typeof safeUpdates.preferences.bachelorSemester === 'number' &&
          Number.isInteger(safeUpdates.preferences.bachelorSemester) &&
          safeUpdates.preferences.bachelorSemester >= 1 &&
          safeUpdates.preferences.bachelorSemester <= 8
        ) {
          mergedPrefs.bachelorSemester = safeUpdates.preferences.bachelorSemester;
        }
        if (Array.isArray(safeUpdates.preferences.preferredSubjects)) {
          mergedPrefs.preferredSubjects = safeUpdates.preferences.preferredSubjects
            .filter((s: unknown) => typeof s === 'string' && (s as string).trim().length > 0)
            .map((s: string) => s.trim().slice(0, 50))
            .slice(0, 20);
        }
      } else if (Array.isArray(mergedPrefs.preferredSubjects)) {
        mergedPrefs.preferredSubjects = mergedPrefs.preferredSubjects
          .filter((s: unknown) => typeof s === 'string' && (s as string).trim().length > 0)
          .map((s: string) => s.trim().slice(0, 50))
          .slice(0, 20);
      }
      cleanPreferences = removeUndefined(mergedPrefs);
    }

    // 4. Deep-merge education fields
    let cleanEducation: UserEducation | undefined = undefined;
    if (safeUpdates.education !== undefined || profile?.education !== undefined) {
      const mergedEdu: UserEducation = {
        ...(profile?.education || {}),
      };
      if (safeUpdates.education) {
        if (typeof safeUpdates.education.currentSchool === 'string') {
          mergedEdu.currentSchool = safeUpdates.education.currentSchool.trim().slice(0, 100);
        }
        if (typeof safeUpdates.education.academicYear === 'string') {
          mergedEdu.academicYear = safeUpdates.education.academicYear.trim().slice(0, 40);
        }
        if (typeof safeUpdates.education.studyStatus === 'string') {
          mergedEdu.studyStatus = ['currently_studying', 'completed', 'gap_year', 'on_break'].includes(safeUpdates.education.studyStatus)
            ? safeUpdates.education.studyStatus as UserEducation['studyStatus']
            : undefined;
        }
        if (typeof safeUpdates.education.previousGrade === 'string') {
          mergedEdu.previousGrade = safeUpdates.education.previousGrade.trim().slice(0, 50);
        }
        if (typeof safeUpdates.education.previousSchool === 'string') {
          mergedEdu.previousSchool = safeUpdates.education.previousSchool.trim().slice(0, 100);
        }
        if (typeof safeUpdates.education.previousStream === 'string') {
          mergedEdu.previousStream = safeUpdates.education.previousStream.trim().slice(0, 50);
        }
        if (typeof safeUpdates.education.previousBoard === 'string') {
          mergedEdu.previousBoard = safeUpdates.education.previousBoard.trim().slice(0, 70);
        }
        if (typeof safeUpdates.education.completionYear === 'string') {
          mergedEdu.completionYear = safeUpdates.education.completionYear.trim().slice(0, 40);
        }
      }
      cleanEducation = removeUndefined(mergedEdu);
    }

    // 5. Deep-merge location fields
    let cleanLocation: UserLocation | undefined = undefined;
    if (safeUpdates.location !== undefined || profile?.location !== undefined) {
      const mergedLoc: UserLocation = {
        ...(profile?.location || {}),
      };
      if (safeUpdates.location) {
        if (typeof safeUpdates.location.province === 'string') {
          mergedLoc.province = safeUpdates.location.province.trim().slice(0, 50);
        }
        if (typeof safeUpdates.location.district === 'string') {
          mergedLoc.district = safeUpdates.location.district.trim().slice(0, 50);
        }
        if (typeof safeUpdates.location.municipality === 'string') {
          mergedLoc.municipality = safeUpdates.location.municipality.trim().slice(0, 70);
        }
      }
      cleanLocation = removeUndefined(mergedLoc);
    }

    const nowIso = new Date().toISOString();

    const payload: Record<string, any> = {
      updatedAt: nowIso,
    };
    if (cleanDisplayName !== undefined) payload.displayName = cleanDisplayName;
    if (cleanPhone !== undefined) payload.phoneNumber = cleanPhone;
    if (cleanDob !== undefined) payload.dateOfBirth = cleanDob;
    if (currentUser.photoURL) payload.photoURL = currentUser.photoURL;
    if (cleanPreferences !== undefined) payload.preferences = cleanPreferences;
    if (cleanEducation !== undefined) payload.education = cleanEducation;
    if (cleanLocation !== undefined) payload.location = cleanLocation;

    // Sanitize the entire payload recursively before passing to Firestore setDoc
    const sanitizedPayload = removeUndefined(payload);

    // 6. Update in Firestore safely (creates baseline student doc if missing, or updates allowed keys)
    await upsertProfileFields(currentUser, sanitizedPayload);

    // 7. Update Firebase Auth displayName if changed
    if (cleanDisplayName && cleanDisplayName !== currentUser.displayName) {
      try {
        await updateProfile(currentUser, { displayName: cleanDisplayName });
      } catch (authErr) {
        console.warn('Could not update Firebase Auth displayName:', authErr);
      }
    }

    if (cleanPhone) {
      setNeedsProfileCompletion(false);
    }

    // 8. Update local React state non-destructively
    setProfile((prev): UserProfile => {
      const base: UserProfile = prev || {
        uid: currentUser.uid,
        displayName: cleanDisplayName || currentUser.displayName || 'Student',
        email: currentUser.email || '',
        phoneNumber: cleanPhone || '',
        phoneVerified: false,
        role: 'student',
        accountStatus: 'active',
        accountStatusUpdatedAt: new Date().toISOString(),
        createdAt: nowIso,
        updatedAt: nowIso,
        photoURL: currentUser.photoURL || undefined,
        dateOfBirth: cleanDob || undefined,
        preferences: cleanPreferences || { targetGrade: '12', targetStream: 'science' },
      };

      return {
        ...base,
        ...(cleanDisplayName !== undefined ? { displayName: cleanDisplayName } : {}),
        ...(cleanPhone !== undefined ? { phoneNumber: cleanPhone } : {}),
        ...(cleanDob !== undefined ? { dateOfBirth: cleanDob } : {}),
        photoURL: currentUser.photoURL || base.photoURL,
        preferences: cleanPreferences || base.preferences,
        education: cleanEducation || base.education,
        location: cleanLocation || base.location,
        updatedAt: nowIso,
      };
    });
  };

  // 8. Record Real Student Study Streak Activity (Nepal timezone native)
  const recordStudyActivity = async (): Promise<UserStudyStreak | null> => {
    const currentUser = auth.currentUser || user;
    if (!currentUser) return null;

    const updateRes = calculateStreakUpdate(profile?.streak);
    if (!updateRes.updated) {
      return profile?.streak || updateRes.streak;
    }

    const newStreak = updateRes.streak;
    const nowIso = new Date().toISOString();

    try {
      await upsertProfileFields(currentUser, { streak: newStreak, updatedAt: nowIso });
      setProfile((prev) => (prev ? { ...prev, streak: newStreak, updatedAt: nowIso } : null));
      return newStreak;
    } catch (err) {
      console.warn('Could not record study streak in Firestore:', err);
      return newStreak;
    }
  };

  // 5. Resend Verification Email
  const resendVerificationEmail = async (): Promise<{ alreadyVerified: boolean }> => {
    const currentUser = auth.currentUser || user;
    if (!currentUser) {
      throw new Error('No active student session found. Please sign in to verify your email.');
    }

    // 1. Reload the user first to catch recent external verification (e.g. from laptop)
    try {
      await currentUser.reload();
      setUser(cloneFirebaseUser(currentUser));
    } catch (reloadErr) {
      console.warn('Could not reload user before checking verification status:', reloadErr);
    }

    // 2. If already verified, do not send another verification email
    if (currentUser.emailVerified) {
      return { alreadyVerified: true };
    }

    // 3. Check Google Provider state
    const isGoogleAccount = currentUser.providerData.some((p) => p.providerId === 'google.com');
    if (isGoogleAccount && currentUser.emailVerified) {
      return { alreadyVerified: true };
    }

    // 4. Send email verification with fallback
    try {
      await dispatchEmailVerification(currentUser);
      return { alreadyVerified: false };
    } catch (err: unknown) {
      const e = err as { code?: string; message?: string };
      console.error('Firebase sendEmailVerification error:', e.code, e.message, err);

      if (e.code === 'auth/too-many-requests') {
        throw new Error('Too many requests sent. Firebase has temporarily throttled emails for this account. Please wait 2-3 minutes before trying again.');
      } else if (e.code === 'auth/user-token-expired') {
        throw new Error('Your sign-in session has expired. Please sign in again.');
      } else if (e.code === 'auth/operation-not-allowed') {
        throw new Error('Email verification is not enabled in Firebase Authentication console settings.');
      } else if (e.code === 'auth/network-request-failed') {
        throw new Error('Network error. Please check your internet connection and try again.');
      } else {
        throw new Error(e.message || `Failed to send verification email (Code: ${e.code || 'unknown'}).`);
      }
    }
  };

  // 6. Send Password Reset Email
  const sendPasswordReset = async (email: string) => {
    await sendPasswordResetEmail(auth, email);
  };

  // 7. Sign Out
  const signOutUser = async () => {
    try {
      await fetch('/api/admin/session', { method: 'DELETE', credentials: 'same-origin', cache: 'no-store' });
    } catch {
      // Firebase sign-out must still complete if the short-lived admin cookie cannot be cleared.
    }
    await signOut(auth);
    setUser(null);
    setProfile(null);
    setNeedsProfileCompletion(false);
    clearPrivateStudyCache(null);
  };

  // 8. Reload User State (useful after email verification click)
  const reloadUser = async (): Promise<User | null> => {
    const currentUser = auth.currentUser || user;
    if (!currentUser) {
      setUser(null);
      return null;
    }

    try {
      await currentUser.reload();
      const updatedUser = cloneFirebaseUser(currentUser);
      setUser(updatedUser);
      await loadProfile(currentUser);
      return updatedUser;
    } catch (err: unknown) {
      const e = err as { code?: string; message?: string };
      console.error('Firebase reloadUser error:', e.code, e.message, err);
      if (e.code === 'auth/user-token-expired' || e.code === 'auth/user-not-found') {
        await signOutUser();
      }
      throw err;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        profileLoading,
        needsProfileCompletion,
        isConfigured: configured,
        signUpWithEmail,
        signUpBachelorWithEmail,
        signInWithEmail,
        signInWithGoogle,
        completeProfile,
        completeBachelorProfile,
        uploadProfilePicture,
        removeProfilePicture,
        updatePhoneNumber,
        updateAcademicPreferences,
        updateBachelorPreferences,
        updateUserProfile,
        recordStudyActivity,
        resendVerificationEmail,
        sendPasswordReset,
        signOutUser,
        reloadUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
