import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

const db = admin.firestore();

export const rebuildFeed = functions.https.onRequest(async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).send('method not allowed');
  }

  const authHeader = req.get('Authorization') || '';
  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).send('missing bearer token');
  }

  const token = authHeader.substring('Bearer '.length).trim();
  let decoded;
  try {
    decoded = await admin.auth().verifyIdToken(token);
  } catch (err) {
    console.error('Failed to verify auth token', err);
    return res.status(401).send('invalid token');
  }

  const uid = (req.query.uid as string) || '';
  if (!uid) return res.status(400).send('uid required');
  const isAdmin = decoded.admin === true || decoded.isAdmin === true;
  if (!isAdmin && decoded.uid !== uid) {
    return res.status(403).send('forbidden');
  }

  const clips = await db.collection('clips')
    .orderBy('score','desc').orderBy('createdAt','desc').limit(100).get();

  const feedCol = db.collection(`feeds/${uid}/items`);
  const old = await feedCol.get();
  const batch = db.batch();
  old.forEach(d => batch.delete(d.ref));
  clips.forEach((doc, i) => batch.set(feedCol.doc(doc.id), {
    clipId: doc.id, rank: i, score: doc.get('score') ?? 0, isAd: false,
    createdAt: doc.get('createdAt') ?? admin.firestore.FieldValue.serverTimestamp()
  }, { merge: true }));
  await batch.commit();
  res.send('ok');
});
