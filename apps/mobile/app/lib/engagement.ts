import { addDoc, collection, doc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './firebase';
import type { EngagementEvent } from './eventBus';

const consentCache = new Map<string, boolean>();

async function hasAnalyticsConsent(uid: string) {
  if (consentCache.has(uid)) {
    return consentCache.get(uid) ?? false;
  }

  try {
    const snap = await getDoc(doc(db, 'users', uid));
    const consent = snap.exists() && snap.get('consent.analytics') === true;
    consentCache.set(uid, consent);
    return consent;
  } catch {
    consentCache.set(uid, false);
    return false;
  }
}

export async function logEvent(event: EngagementEvent) {
  const uid = auth.currentUser?.uid;
  if (!uid) return;

  if (!(await hasAnalyticsConsent(uid))) return;

  await addDoc(collection(db, `interactions/${uid}/events`), {
    ...event,
    ts: serverTimestamp(),
  });
}
