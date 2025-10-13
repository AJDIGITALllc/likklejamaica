import { getApps, initializeApp } from "firebase/app";
import { connectAuthEmulator, getAuth } from "firebase/auth";
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore";

const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export const app = getApps()[0] || initializeApp(config);
export const auth = getAuth(app);
export const db = getFirestore(app);

if (typeof window !== "undefined" && process.env.NODE_ENV !== "production") {
  try {
    connectAuthEmulator(auth, "http://127.0.0.1:9105", { disableWarnings: true });
  } catch {
    // ignore if emulator already connected
  }
  try {
    connectFirestoreEmulator(db, "127.0.0.1", 8086);
  } catch {
    // ignore if emulator already connected
  }
}
