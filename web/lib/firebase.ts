import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore/lite';
import { getStorage, FirebaseStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'nebnotes-nepal.firebaseapp.com',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'nebnotes-nepal',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || 'nebnotes-nepal.firebasestorage.app',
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

export const auth: Auth = getAuth(app);
export const db: Firestore = getFirestore(app);
export const storage: FirebaseStorage = getStorage(app);
export default app;
