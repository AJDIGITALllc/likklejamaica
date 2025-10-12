import "react-native-get-random-values";
import "react-native-url-polyfill/auto";
import { initializeApp, getApps } from "firebase/app";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { FIREBASE, EMULATORS } from "../config/constants";
/**
 * @file This file contains the Firebase configuration and initialization logic for the mobile app.
 * It ensures that the Firebase app is initialized only once and connects to the emulators in a development environment.
 */

/**
 * The initialized Firebase app instance.
 */
const app = getApps()[0] ?? initializeApp(FIREBASE);
/**
 * The Firebase Auth instance.
 */
export const auth = getAuth(app);
/**
 * The Firebase Firestore instance.
 */
export const db = getFirestore(app);

if (__DEV__) {
  try {
    connectAuthEmulator(auth, EMULATORS.authUrl, { disableWarnings: true });
  } catch {}
  try {
    connectFirestoreEmulator(db, EMULATORS.firestoreHost, EMULATORS.firestorePort);
  } catch {}
}
