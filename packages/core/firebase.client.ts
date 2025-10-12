import { initializeApp, getApps, FirebaseApp } from "firebase/app";
/**
 * @file This file contains the Firebase configuration and initialization logic.
 * It ensures that the Firebase app is initialized only once.
 */
/**
 * Firebase configuration object.
 *
 * @remarks
 * This object contains the necessary credentials to connect to Firebase.
 * It reads the values from environment variables, with fallback values for development.
 *
 * @property {string} apiKey - The API key for your Firebase project.
 * @property {string} authDomain - The domain for Firebase authentication.
 * @property {string} projectId - The ID of your Firebase project.
 * @property {string} storageBucket - The name of the Firebase storage bucket.
 * @property {string} messagingSenderId - The sender ID for Firebase messaging.
 * @property {string} appId - The ID of your Firebase app.
 */
export const firebaseConfig: {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
} = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "YOUR_API_KEY",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "YOUR_AUTH_DOMAIN",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "YOUR_PROJECT_ID",
  storageBucket:
    process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "YOUR_STORAGE_BUCKET",
  messagingSenderId:
    process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "YOUR_SENDER_ID",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "YOUR_APP_ID",
};
/**
 * The initialized Firebase app instance.
 *
 * @remarks
 * This constant ensures that the Firebase app is initialized only once.
 * If the app has already been initialized, it retrieves the existing instance.
 * Otherwise, it initializes a new app with the provided configuration.
 *
 * @returns {FirebaseApp} The initialized Firebase app instance.
 */
export const app: FirebaseApp = getApps()[0] || initializeApp(firebaseConfig);
