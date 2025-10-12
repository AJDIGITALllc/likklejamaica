/**
 * @file This file contains the configuration constants for the mobile application.
 * It includes Firebase credentials and emulator settings.
 */

/**
 * The Firebase configuration for the mobile application.
 *
 * @property {string} apiKey - The API key for the Firebase project.
 * @property {string} authDomain - The authentication domain for the Firebase project.
 * @property {string} projectId - The ID of the Firebase project.
 * @property {string} storageBucket - The storage bucket for the Firebase project.
 * @property {string} messagingSenderId - The messaging sender ID for the Firebase project.
 * @property {string} appId - The ID of the Firebase application.
 */
export const FIREBASE = {
  apiKey: "dev",
  authDomain: "dev",
  projectId: "likklejamaica-299d0",
  storageBucket: "dev",
  messagingSenderId: "dev",
  appId: "dev",
};
/**
 * The emulator configuration for the mobile application.
 *
 * @property {string} authUrl - The URL for the authentication emulator.
 * @property {string} firestoreHost - The host for the Firestore emulator.
 * @property {number} firestorePort - The port for the Firestore emulator.
 */
export const EMULATORS = {
  authUrl: "http://127.0.0.1:9105",
  firestoreHost: "127.0.0.1",
  firestorePort: 8086,
};
