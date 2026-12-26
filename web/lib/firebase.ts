import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import {
  initializeAuth,
  indexedDBLocalPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  type Auth,
} from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore/lite';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'nebnotes-nepal.firebaseapp.com',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'nebnotes-nepal',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '505598000315',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '1:505598000315:web:2a97733d436307c1aabd9e',
};

// Check if actual configuration keys have been provided
export const isFirebaseConfigured = (): boolean => {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  return Boolean(
    apiKey &&
    apiKey.length >= 30 &&
    !apiKey.includes('YOUR_ACTUAL') &&
    !apiKey.includes('Placeholder')
  );
};

// Initialize Firebase safely for SSR & Edge client runtime
let app: FirebaseApp;
if (!getApps().length) {
  // If no apiKey is set during build, pass a fallback build key so initializeApp doesn't crash SSR build
  const configToUse = firebaseConfig.apiKey
    ? firebaseConfig
    : { ...firebaseConfig, apiKey: 'AIzaSyBuildPlaceholder0000000000000000' };
  app = initializeApp(configToUse);
} else {
  app = getApp();
}

// Do not initialize Firebase's popup/redirect resolver on every page visit.
// It eagerly creates a Google API auth iframe even when a visitor never signs in.
// Attach the resolver only to the explicit Google sign-in action in authContext.
export const auth: Auth = initializeAuth(app, {
  persistence: [
    indexedDBLocalPersistence,
    browserLocalPersistence,
    browserSessionPersistence,
  ],
});
export const db: Firestore = getFirestore(app);
export default app;
