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
  onAuthStateChanged,
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from './firebase';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  phoneNumber: string;
  phoneVerified: boolean; // STRICTLY false per specification: No SMS OTP, recorded as unverified contact
  role: 'student' | 'admin';
  createdAt: string;
  updatedAt: string;
  preferences?: {
    targetGrade?: string;
    targetStream?: string;
  };
}

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  needsProfileCompletion: boolean;
  isConfigured: boolean;
  signUpWithEmail: (email: string, pass: string, name: string, phone: string) => Promise<void>;
  signInWithEmail: (email: string, pass: string) => Promise<void>;
  signInWithGoogle: () => Promise<{ isNewUser: boolean; needsPhone: boolean }>;
  completeProfile: (phone: string, targetGrade?: string, targetStream?: string) => Promise<void>;
  updatePhoneNumber: (phone: string) => Promise<void>;
  updateAcademicPreferences: (targetGrade: string, targetStream?: string) => Promise<void>;
  resendVerificationEmail: () => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  signOutUser: () => Promise<void>;
  deleteAccount: () => Promise<void>;
  reloadUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [needsProfileCompletion, setNeedsProfileCompletion] = useState<boolean>(false);
  const configured = isFirebaseConfigured();

  // Load user profile from Firestore
  const loadProfile = async (firebaseUser: User) => {
    try {
      const userDocRef = doc(db, 'users', firebaseUser.uid);
      const docSnap = await getDoc(userDocRef);

      if (docSnap.exists()) {
        const data = docSnap.data() as UserProfile;
        setProfile(data);
        setNeedsProfileCompletion(false);
      } else {
        // Document does not exist yet (e.g. first-time Google sign-in)
        const fallbackProfile: UserProfile = {
          uid: firebaseUser.uid,
          displayName: firebaseUser.displayName || 'Student',
          email: firebaseUser.email || '',
          phoneNumber: '',
          phoneVerified: false,
          role: 'student',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          preferences: {
            targetGrade: '12',
            targetStream: 'science',
          },
        };
        setProfile(fallbackProfile);
        setNeedsProfileCompletion(false);
      }
    } catch (err) {
      console.warn('Could not load profile from Firestore:', err);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        await loadProfile(currentUser);
      } else {
        setProfile(null);
        setNeedsProfileCompletion(false);
      }
      setLoading(false);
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

    // 3. Send email verification
    try {
      await sendEmailVerification(newUser);
    } catch (e) {
      console.warn('Email verification send warning:', e);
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
        preferences: {
          targetGrade: '12',
          targetStream: 'science',
        },
      };

      setProfile(newProfile);
      setNeedsProfileCompletion(false);

      // Persist profile in Firestore in background without blocking login
      setDoc(userDocRef, newProfile, { merge: true }).catch((err) => {
        console.warn('Could not persist Google user profile in Firestore:', err);
      });

      return { isNewUser: true, needsPhone: false };
    }
  };

  // 4. Complete Profile (Phone Number or Grade/Stream)
  const completeProfile = async (
    phone: string,
    targetGrade?: string,
    targetStream?: string
  ) => {
    if (!user) throw new Error('You must be signed in to complete your profile.');

    const userDocRef = doc(db, 'users', user.uid);
    const normalizedStream = (targetGrade === '11' || targetGrade === '12')
      ? (targetStream === 'management' ? 'management' : 'science')
      : 'general';

    const cleanPhone = phone.trim();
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
    if (!user) throw new Error('You must be signed in to update your academic focus.');
    const userDocRef = doc(db, 'users', user.uid);

    // Single-track general curriculum for Grades 6-10; streams apply to Grades 11-12
    const normalizedStream = (targetGrade === '11' || targetGrade === '12')
      ? (targetStream === 'management' ? 'management' : 'science')
      : 'general';

    const preferences = {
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
        uid: user.uid,
        displayName: user.displayName || 'Student',
        email: user.email || '',
        phoneNumber: '',
        phoneVerified: false,
        role: 'student',
        createdAt: nowIso,
        updatedAt: nowIso,
        preferences,
      };
    });
  };

  // 5. Resend Verification Email
  const resendVerificationEmail = async () => {
    if (!user) throw new Error('No active student session.');
    await sendEmailVerification(user);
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
    if (!user) throw new Error('No user is currently signed in.');
    const uid = user.uid;

    // 1. Delete Firestore user profile document
    try {
      await deleteDoc(doc(db, 'users', uid));
    } catch (e) {
      console.warn('Error deleting Firestore profile document:', e);
    }

    // 2. Delete Firebase Auth user
    await deleteUser(user);
    setUser(null);
    setProfile(null);
    setNeedsProfileCompletion(false);
  };

  // 9. Reload User State (useful after email verification click)
  const reloadUser = async () => {
    if (user) {
      await user.reload();
      setUser({ ...user });
      await loadProfile(user);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        needsProfileCompletion,
        isConfigured: configured,
        signUpWithEmail,
        signInWithEmail,
        signInWithGoogle,
        completeProfile,
        updatePhoneNumber,
        updateAcademicPreferences,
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
