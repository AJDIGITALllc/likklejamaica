"use client";
import { getMessaging, getToken, onMessage, isSupported } from "firebase/messaging";
import { getAuth } from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";

export async function registerWebPushToken(vapidKey?: string) {
  if (!(await isSupported())) return;
  const messaging = getMessaging();
  const token = await getToken(messaging, vapidKey ? { vapidKey } : undefined);
  const uid = getAuth().currentUser?.uid;
  if (!token || !uid) return;
  const db = getFirestore();
  await setDoc(doc(db, `users/${uid}/deviceTokens/${token}`), {
    platform: "web", createdAt: Date.now(),
  });
  onMessage(messaging, (p) => console.log("FCM foreground:", p));
}
