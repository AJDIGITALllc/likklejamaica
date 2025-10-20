import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

const db = admin.firestore();

export const rebuildFeed = functions.https.onRequest(async (req, res): Promise<void> => {
  const uid = (req.query.uid as string) || '';
  if (!uid) {
    res.status(400).send('uid required');
    return;
  }

  const clips = await db.collection('clips')
    .orderBy('score','desc').orderBy('createdAt','desc').limit(100).get();

  const feedCol = db.collection(`feeds/${uid}/items`);
  const old = await feedCol.get();
  const batch = db.batch();
  old.forEach((d: any) => batch.delete(d.ref));
  clips.docs.forEach((doc: any, i: number) => {
    batch.set(feedCol.doc(doc.id), {
      clipId: doc.id, rank: i, score: doc.get('score') ?? 0, isAd: false,
      createdAt: doc.get('createdAt') ?? admin.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
  });
  await batch.commit();
  res.send('ok');
});
