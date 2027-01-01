import AsyncStorage from '@react-native-async-storage/async-storage';
import { FirebaseError, getApp, getApps, initializeApp, type FirebaseOptions } from 'firebase/app';
import {
  getAuth,
  getReactNativePersistence,
  initializeAuth,
  type Auth,
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import Constants from 'expo-constants';

type MobileExtra = {
  firebase?: Partial<FirebaseOptions>;
  googleAndroidClientId?: string;
  googleIosClientId?: string;
  googleWebClientId?: string;
  apiBaseUrl?: string;
  turnstileSiteKey?: string;
};

const extra = (Constants.expoConfig?.extra ?? {}) as MobileExtra;
const defaultFirebaseConfig: FirebaseOptions = {
  apiKey: extra.firebase?.apiKey || '',
  authDomain: extra.firebase?.authDomain || 'nebnotes-nepal.firebaseapp.com',
  projectId: extra.firebase?.projectId || 'nebnotes-nepal',
  messagingSenderId: extra.firebase?.messagingSenderId || '505598000315',
  appId: extra.firebase?.appId || '1:505598000315:web:2a97733d436307c1aabd9e',
};

export const firebaseConfig = defaultFirebaseConfig;
export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.apiKey.length >= 30 &&
  !firebaseConfig.apiKey.includes('YOUR_ACTUAL') &&
  !firebaseConfig.apiKey.toLowerCase().includes('placeholder'),
);
export const mobileApiBaseUrl =
  typeof extra.apiBaseUrl === 'string' && extra.apiBaseUrl.startsWith('https://')
    ? extra.apiBaseUrl.replace(/\/+$/, '')
    : 'https://nebnotes.pages.dev';

export const turnstileSiteKey = extra.turnstileSiteKey || '';

export const googleClientIds = {
  android: extra.googleAndroidClientId || '',
  ios: extra.googleIosClientId || '',
  web: extra.googleWebClientId || '',
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Firebase is initialized once with React Native persistence. The guarded
// fallback is for Expo Fast Refresh after the Auth instance already exists.
let authInstance: Auth;
try {
  authInstance = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  if (error instanceof FirebaseError && error.code === 'auth/already-initialized') {
    authInstance = getAuth(app);
  } else {
    throw error;
  }
}

export const auth = authInstance;
export const db = getFirestore(app);
export { app };
