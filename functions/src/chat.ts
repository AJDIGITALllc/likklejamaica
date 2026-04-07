import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

const db = admin.firestore();

/** Stores a lightweight chat intent for GiftedChat */
export const logChatIntent = functions.https.onCall(async (data, context) => {
  const uid = context.auth?.uid ?? 'anon';
  const { intent = 'free_text', freeText = '' } = (data ?? {}) as { intent?: string; freeText?: string };
  const ref = db.collection('chat_intents').doc();
  await ref.set({
    uid, intent, freeText,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
  });
  return { id: ref.id, ok: true };
});
