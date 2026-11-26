'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import {
  User,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  sendEmailVerification,
  sendPasswordResetEmail,
  deleteUser,
  updateProfile,
  onIdTokenChanged,
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from './firebase';
import { calculateStreakUpdate } from './studyStreak';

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
  email: string;
  phoneNumber: string;
  phoneVerified: boolean; // STRICTLY false per specification: No SMS OTP, recorded as unverified contact
  role: 'student' | 'admin';
  createdAt: string;
  updatedAt: string;
  photoURL?: string;
  dateOfBirth?: string; // Required for complete student record (YYYY-MM-DD)
  preferences?: UserPreferences;
  education?: UserEducation;
  location?: UserLocation;
  streak?: UserStudyStreak;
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
  signUpWithEmail: (email: string, pass: string, name: string, phone: string, dateOfBirth?: string) => Promise<void>;
  signInWithEmail: (email: string, pass: string) => Promise<void>;
  signInWithGoogle: () => Promise<{ isNewUser: boolean; needsPhone: boolean }>;
  completeProfile: (phone: string, targetGrade?: string, targetStream?: string, dateOfBirth?: string) => Promise<void>;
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
  deleteAccount: () => Promise<void>;
  reloadUser: () => Promise<User | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [profileLoading, setProfileLoading] = useState<boolean>(false);
  const [needsProfileCompletion, setNeedsProfileCompletion] = useState<boolean>(false);
  const configured = isFirebaseConfigured();

  // Baseline profile constructor from Firebase Auth user (available immediately with zero network delay)
  const createBaselineProfile = (firebaseUser: User): UserProfile => ({
    uid: firebaseUser.uid,
    displayName: firebaseUser.displayName || 'Student',
    email: firebaseUser.email || '',
    phoneNumber: firebaseUser.phoneNumber || '',
    phoneVerified: false,
    role: 'student',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    photoURL: firebaseUser.photoURL || undefined,
    preferences: {
      targetGrade: '12',
      targetStream: 'science',
    },
  });

  // Load and enrich user profile from Firestore asynchronously in the background
  const loadProfile = async (firebaseUser: User) => {
    setProfileLoading(true);
    try {
      const userDocRef = doc(db, 'users', firebaseUser.uid);
      const docSnap = await getDoc(userDocRef);

      if (docSnap.exists()) {
        const data = docSnap.data() as UserProfile;
        setProfile(data);
        setNeedsProfileCompletion(false);
      } else {
        // Document does not exist yet (e.g. first-time Google sign-in)
        const fallbackProfile = createBaselineProfile(firebaseUser);
        setProfile(fallbackProfile);
        setNeedsProfileCompletion(false);
      }
    } catch (err) {
      console.warn('Could not load profile from Firestore:', err);
    } finally {
      setProfileLoading(false);
    }
  };

  useEffect(() => {
    // onIdTokenChanged fires on sign-in, sign-out, token refresh, and after user.reload()
    const unsubscribe = onIdTokenChanged(auth, (currentUser) => {
      if (currentUser) {
        const cloned = cloneFirebaseUser(currentUser);
        setUser(cloned);
        // 1. Immediately provide baseline profile so user info is displayed without delay
        setProfile((prev) => (prev && prev.uid === currentUser.uid ? prev : createBaselineProfile(currentUser)));
        // 2. Immediately mark auth session initialization as complete!
        setLoading(false);
        // 3. Asynchronously load/enrich profile data from Firestore without blocking UI
        loadProfile(currentUser);
      } else {
        setUser(null);
        setProfile(null);
        setNeedsProfileCompletion(false);
        setLoading(false);
        setProfileLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  // 1. Email & Password Registration
  const signUpWithEmail = async (
    email: string,
    pass: string,
    name: string,
    phone: string
  ) => {
    // 1. Create auth user
    const cred = await createUserWithEmailAndPassword(auth, email, pass);
    const newUser = cred.user;

    // 2. Update display name in Firebase Auth
    await updateProfile(newUser, { displayName: name });

    // 3. Send email verification safely
    try {
      await dispatchEmailVerification(newUser);
    } catch (e) {
      console.warn('Initial email verification send warning:', e);
    }

    // 4. Save mandatory student profile in Firestore
    const newProfile: UserProfile = {
      uid: newUser.uid,
      displayName: name,
      email: newUser.email || email,
      phoneNumber: phone,
      phoneVerified: false, // Per prompt: phone is required profile info, not SMS-verified
      role: 'student',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      preferences: {
        targetGrade: '12',
        targetStream: 'science',
      },
    };

    await setDoc(doc(db, 'users', newUser.uid), newProfile, { merge: true });
    setProfile(newProfile);
    setNeedsProfileCompletion(false);
  };

  // 2. Email & Password Login
  const signInWithEmail = async (email: string, pass: string) => {
    const cred = await signInWithEmailAndPassword(auth, email, pass);
    await loadProfile(cred.user);
  };

  // 3. Google Sign-In
  const signInWithGoogle = async (): Promise<{ isNewUser: boolean; needsPhone: boolean }> => {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const cred = await signInWithPopup(auth, provider);
    const googleUser = cred.user;

    const userDocRef = doc(db, 'users', googleUser.uid);

    // Timeout race guard (3.5s) to prevent indefinite hanging on slow/blocked Firestore queries
    let docSnap: any = null;
    try {
      const docPromise = getDoc(userDocRef);
      const timeoutPromise = new Promise<null>((resolve) => setTimeout(() => resolve(null), 3500));
      docSnap = await Promise.race([docPromise, timeoutPromise]);
    } catch (e) {
      console.warn('Firestore doc read error during Google sign-in:', e);
    }

    if (docSnap && docSnap.exists()) {
      const existing = docSnap.data() as UserProfile;
      setProfile(existing);
      setNeedsProfileCompletion(false);
      return { isNewUser: false, needsPhone: false };
    } else {
      // First-time Google user or Firestore timeout fallback
      const newProfile: UserProfile = {
        uid: googleUser.uid,
        displayName: googleUser.displayName || 'Student',
        email: googleUser.email || '',
        phoneNumber: '',
        phoneVerified: false,
        role: 'student',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        photoURL: googleUser.photoURL || undefined,
        preferences: {
          targetGrade: '12',
          targetStream: 'science',
        },
      };

      setProfile(newProfile);
      setNeedsProfileCompletion(false);

      // Persist profile in Firestore in background without blocking login
      setDoc(userDocRef, removeUndefined(newProfile), { merge: true }).catch((err) => {
        console.warn('Could not persist Google user profile in Firestore:', err);
      });

      return { isNewUser: true, needsPhone: false };
    }
  };

  // 4. Complete Profile (Phone Number, Date of Birth, or Grade/Stream)
  const completeProfile = async (
    phone: string,
    targetGrade?: string,
    targetStream?: string,
    dateOfBirth?: string
  ) => {
    if (!user) throw new Error('You must be signed in to complete your profile.');

    const userDocRef = doc(db, 'users', user.uid);
    const normalizedStream = (targetGrade === '11' || targetGrade === '12')
      ? (targetStream === 'management' ? 'management' : 'science')
      : 'general';

    const cleanPhone = phone.trim();
    const cleanDob = dateOfBirth?.trim();
    const nowIso = new Date().toISOString();
    const preferences = targetGrade
      ? { targetGrade, targetStream: normalizedStream }
      : undefined;

    await setDoc(
      userDocRef,
      {
        phoneNumber: cleanPhone,
        phoneVerified: false,
        updatedAt: nowIso,
        ...(cleanDob ? { dateOfBirth: cleanDob } : {}),
        ...(preferences ? { preferences } : {}),
      },
      { merge: true }
    );

    setProfile((prev): UserProfile => {
      if (prev) {
        return {
          ...prev,
          phoneNumber: cleanPhone,
          phoneVerified: false,
          updatedAt: nowIso,
          ...(cleanDob ? { dateOfBirth: cleanDob } : {}),
          ...(preferences ? { preferences } : {}),
        };
      }
      return {
        uid: user.uid,
        displayName: user.displayName || 'Student',
        email: user.email || '',
        phoneNumber: cleanPhone,
        phoneVerified: false,
        role: 'student',
        createdAt: nowIso,
        updatedAt: nowIso,
        ...(cleanDob ? { dateOfBirth: cleanDob } : {}),
        preferences: preferences || { targetGrade: '12', targetStream: 'science' },
      };
    });
    setNeedsProfileCompletion(false);
  };

  // 5. Update Phone Number in Profile
  const updatePhoneNumber = async (phone: string) => {
    if (!user) throw new Error('You must be signed in to update your phone number.');
    const userDocRef = doc(db, 'users', user.uid);
    const cleanPhone = phone.trim();
    const nowIso = new Date().toISOString();

    await setDoc(
      userDocRef,
      {
        phoneNumber: cleanPhone,
        updatedAt: nowIso,
      },
      { merge: true }
    );

    setProfile((prev): UserProfile => {
      if (prev) {
        return {
          ...prev,
          phoneNumber: cleanPhone,
          updatedAt: nowIso,
        };
      }
      return {
        uid: user.uid,
        displayName: user.displayName || 'Student',
        email: user.email || '',
        phoneNumber: cleanPhone,
        phoneVerified: false,
        role: 'student',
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
    const userDocRef = doc(db, 'users', currentUser.uid);

    // Single-track general curriculum for Grades 6-10; streams apply to Grades 11-12
    const normalizedStream = (targetGrade === '11' || targetGrade === '12')
      ? (targetStream === 'management' ? 'management' : 'science')
      : 'general';

    const preferences: UserPreferences = {
      ...(profile?.preferences || {}),
      targetGrade,
      targetStream: normalizedStream,
    };
    const nowIso = new Date().toISOString();

    await setDoc(userDocRef, { preferences, updatedAt: nowIso }, { merge: true });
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
      bachelorPrefs.bachelorSemester >= 1 &&
      bachelorPrefs.bachelorSemester <= 8
        ? bachelorPrefs.bachelorSemester
        : profile?.preferences?.bachelorSemester;

    const preferences: UserPreferences = removeUndefined({
      ...(profile?.preferences || {}),
      ...(bachelorPrefs.learningTrack ? { learningTrack: bachelorPrefs.learningTrack } : {}),
      ...(bachelorPrefs.bachelorProgrammeId ? { bachelorProgrammeId: bachelorPrefs.bachelorProgrammeId.slice(0, 32) } : {}),
      ...(bachelorPrefs.bachelorCurriculumProfileId
        ? { bachelorCurriculumProfileId: bachelorPrefs.bachelorCurriculumProfileId.slice(0, 64) }
        : {}),
      ...(sem !== undefined ? { bachelorSemester: sem } : {}),
    });
    const nowIso = new Date().toISOString();

    const docSnap = await getDoc(userDocRef).catch(() => null);
    if (docSnap && docSnap.exists()) {
      await updateDoc(userDocRef, { preferences, updatedAt: nowIso });
    } else {
      await setDoc(
        userDocRef,
        removeUndefined({
          uid: currentUser.uid,
          displayName: currentUser.displayName || 'Student',
          email: currentUser.email || '',
          phoneNumber: '',
          phoneVerified: false,
          role: 'student',
          createdAt: nowIso,
          updatedAt: nowIso,
          photoURL: currentUser.photoURL || undefined,
          preferences,
        }),
        { merge: true }
      );
    }

    setProfile((prev): UserProfile => {
      if (prev) {
        return { ...prev, preferences, updatedAt: nowIso };
      }
      return {
        uid: currentUser.uid,
        displayName: currentUser.displayName || 'Student',
        email: currentUser.email || '',
        phoneNumber: '',
        phoneVerified: false,
        role: 'student',
        createdAt: nowIso,
        updatedAt: nowIso,
        photoURL: currentUser.photoURL || undefined,
        preferences,
      };
    });
  };

  // 7. Update Student Profile (Name, Phone, Education, Preferences, Location)
  const updateUserProfile = async (updates: Partial<UserProfile>) => {
    const currentUser = auth.currentUser || user;
    if (!currentUser) throw new Error('You must be signed in to update your profile.');
    const userDocRef = doc(db, 'users', currentUser.uid);

    // 1. Sanitize updates - NEVER allow modifying protected security attributes
    const {
      uid: _stripUid,
      role: _stripRole,
      phoneVerified: _stripPhoneVerified,
      createdAt: _stripCreatedAt,
      email: _stripEmail,
      ...safeUpdates
    } = updates as any;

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
      const trimmed = safeUpdates.phoneNumber.trim();
      cleanPhone = trimmed === '+977' ? '' : trimmed.slice(0, 25);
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
        if (typeof safeUpdates.preferences.targetGrade === 'string' && safeUpdates.preferences.targetGrade.trim()) {
          mergedPrefs.targetGrade = safeUpdates.preferences.targetGrade.trim().slice(0, 20);
        }
        if (typeof safeUpdates.preferences.targetStream === 'string' && safeUpdates.preferences.targetStream.trim()) {
          mergedPrefs.targetStream = safeUpdates.preferences.targetStream.trim().slice(0, 30);
        }
        if (typeof safeUpdates.preferences.learningGoals === 'string') {
          mergedPrefs.learningGoals = safeUpdates.preferences.learningGoals.trim().slice(0, 100);
        }
        if (safeUpdates.preferences.learningTrack === 'school' || safeUpdates.preferences.learningTrack === 'bachelors') {
          mergedPrefs.learningTrack = safeUpdates.preferences.learningTrack;
        }
        if (typeof safeUpdates.preferences.bachelorProgrammeId === 'string' && safeUpdates.preferences.bachelorProgrammeId.trim()) {
          mergedPrefs.bachelorProgrammeId = safeUpdates.preferences.bachelorProgrammeId.trim().slice(0, 32);
        }
        if (typeof safeUpdates.preferences.bachelorCurriculumProfileId === 'string' && safeUpdates.preferences.bachelorCurriculumProfileId.trim()) {
          mergedPrefs.bachelorCurriculumProfileId = safeUpdates.preferences.bachelorCurriculumProfileId.trim().slice(0, 64);
        }
        if (
          typeof safeUpdates.preferences.bachelorSemester === 'number' &&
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

    // 6. Update in Firestore with merge: true (keeps role, phoneVerified, uid untouched)
    await setDoc(userDocRef, sanitizedPayload, { merge: true });

    // 7. Update Firebase Auth displayName if changed
    if (cleanDisplayName && cleanDisplayName !== currentUser.displayName) {
      try {
        await updateProfile(currentUser, { displayName: cleanDisplayName });
      } catch (authErr) {
        console.warn('Could not update Firebase Auth displayName:', authErr);
      }
    }

    if (cleanDob || profile?.dateOfBirth) {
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
    const userDocRef = doc(db, 'users', currentUser.uid);

    const updateRes = calculateStreakUpdate(profile?.streak);
    if (!updateRes.updated) {
      return profile?.streak || updateRes.streak;
    }

    const newStreak = updateRes.streak;
    const nowIso = new Date().toISOString();

    try {
      await setDoc(userDocRef, { streak: newStreak, updatedAt: nowIso }, { merge: true });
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
    await signOut(auth);
    setUser(null);
    setProfile(null);
    setNeedsProfileCompletion(false);
  };

  // 8. Delete Account (Auth + Firestore Data)
  const deleteAccount = async () => {
    const currentUser = auth.currentUser || user;
    if (!currentUser) throw new Error('No user is currently signed in.');
    const uid = currentUser.uid;

    // 1. Delete Firestore user profile document.
    // Strictly do not swallow errors: if Firestore deletion fails, throw and do NOT delete auth user,
    // ensuring no orphaned personal records remain and allowing the student to retry.
    try {
      await deleteDoc(doc(db, 'users', uid));
    } catch (e: unknown) {
      console.error('Error deleting Firestore profile document:', e);
      throw new Error('Failed to delete student profile records. Deletion was halted to prevent orphaned data. Please retry.');
    }

    // 2. Delete Firebase Auth user
    try {
      await deleteUser(currentUser);
    } catch (authErr: unknown) {
      console.error('Error deleting Firebase Auth user:', authErr);
      throw authErr;
    }

    // 3. Clear local state and private browser cache on success
    setUser(null);
    setProfile(null);
    setNeedsProfileCompletion(false);

    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem('neb_notes_user_bookmarks');
        localStorage.removeItem('neb_notes_user_progress');
        localStorage.removeItem('neb_notes_quiz_history');
        localStorage.removeItem('neb_notes_error_reports');
        localStorage.removeItem('neb_notes_bachelor_state');
      } catch {
        // Ignore local storage clearing error
      }
    }
  };

  // 9. Reload User State (useful after email verification click)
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
        signInWithEmail,
        signInWithGoogle,
        completeProfile,
        updatePhoneNumber,
        updateAcademicPreferences,
        updateBachelorPreferences,
        updateUserProfile,
        recordStudyActivity,
        resendVerificationEmail,
        sendPasswordReset,
        signOutUser,
        deleteAccount,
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
