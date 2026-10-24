import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY_FROM_FIREBASE",
  authDomain: "nebnotes-nepal.firebaseapp.com",
  projectId: "nebnotes-nepal",
  storageBucket: "nebnotes-nepal.appspot.com",
  messagingSenderId: "...",
  appId: "...",
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
