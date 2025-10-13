import 'react-native-get-random-values';
import 'react-native-url-polyfill/auto';
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';
import { getFunctions, connectFunctionsEmulator } from 'firebase/functions';
import { FIREBASE, EMULATORS } from '../config/constants';

const app = getApps()[0] ?? initializeApp(FIREBASE);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const functions = getFunctions(app);

// emulators in dev
if (__DEV__) {
  try { connectAuthEmulator(auth, EMULATORS.authUrl, { disableWarnings: true }); } catch {}
  try { connectFirestoreEmulator(db, EMULATORS.firestoreHost, EMULATORS.firestorePort); } catch {}
  try { connectFunctionsEmulator(functions, '127.0.0.1', 5003); } catch {}
}
