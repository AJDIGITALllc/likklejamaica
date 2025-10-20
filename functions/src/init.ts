import * as admin from "firebase-admin";
import * as functions from "firebase-functions";

try { admin.app(); } catch { admin.initializeApp(); }

export const db = admin.firestore();
export { admin, functions };
