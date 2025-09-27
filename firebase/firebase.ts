import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDRDjd6R0tEgehRiB2Kz0YM9sYNlOGXZ1k",
  authDomain: "banorte-79f1b.firebaseapp.com",
  projectId: "banorte-79f1b",
  storageBucket: "banorte-79f1b.firebasestorage.app",
  messagingSenderId: "49988732879",
  appId: "1:49988732879:web:e1d151c2b73cb5dd42b4ba",
  measurementId: "G-1MXX525XRR"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

export const getFirebaseAnalytics = () => {
  if (typeof window !== "undefined") {
    return getAnalytics(app);
  }
  return null;
};