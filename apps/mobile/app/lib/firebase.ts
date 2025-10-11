import 'react-native-get-random-values';
import 'react-native-url-polyfill/auto';
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';
import { FIREBASE, EMULATORS } from '../config/constants';

const app = getApps()[0] ?? initializeApp(FIREBASE);
export const auth = getAuth(app);
export const db = getFirestore(app);

if (__DEV__) {
  try { connectAuthEmulator(auth, EMULATORS.authUrl, { disableWarnings: true }); } catch {}
  try { connectFirestoreEmulator(db, EMULATORS.firestoreHost, EMULATORS.firestorePort); } catch {}
}
