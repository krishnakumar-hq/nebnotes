import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth'; 
import { getFirestore, Firestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAENLq9pi3E6RezBdkIGwEAUAfwvOz3Vk",
  authDomain: "nebnotes-nepal.firebaseapp.com",
  projectId: "nebnotes-nepal",
  storageBucket: "nebnotes-nepal.firebasestorage.app",
  messagingSenderId: "505598000315",
  appId: "1:505598000315:web:2a97733d436307c1aabd9e",
};

export const isFirebaseConfigured = (): boolean => {
  return true;
};

let app: FirebaseApp;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

export const auth: Auth = getAuth(app);        
export const db: Firestore = getFirestore(app);
export default app;
