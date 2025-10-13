// functions/src/rebuildFeed.ts
import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

const app = admin.apps.length ? admin.app() : admin.initializeApp();
const db = admin.firestore(app);

/**
 * Rebuilds a user's feed cache from top clips.
 * Usage (local):  http://127.0.0.1:5003/likklejamaica-299d0/us-central1/rebuildFeed?uid=<UID>
 * Usage (prod):   https://<region>-<project>.cloudfunctions.net/rebuildFeed?uid=<UID>
 */
export const rebuildFeed = functions.https.onRequest(async (req, res) => {
  try {
    if (req.method !== 'POST') {
      return res.status(405).send('method not allowed');
    }

    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.substring(7) : '';
    if (!token) {
      return res.status(401).send('unauthorized');
    }

    let decoded: admin.auth.DecodedIdToken;
    try {
      decoded = await admin.auth(app).verifyIdToken(token);
    } catch (err) {
      console.error('Failed verifying auth token', err);
      return res.status(401).send('unauthorized');
    }

    const uid = (req.query.uid as string) || '';
    if (!uid) return res.status(400).send('uid required');
    const isOwner = decoded.uid === uid;
    const isAdmin = decoded.admin === true || decoded.role === 'admin';
    if (!isOwner && !isAdmin) {
      return res.status(403).send('forbidden');
    }

    // 1) read top clips (score + recent)
    const snaps = await db
      .collection('clips')
      .orderBy('score', 'desc')
      .orderBy('createdAt', 'desc')
      .limit(200)
      .get();

    // 2) clear old cache
    const feedCol = db.collection(`feeds/${uid}/items`);
    const old = await feedCol.get();
    const batch = db.batch();
    old.forEach((d) => batch.delete(d.ref));

    // 3) write fresh top N (ad slots come later)
    const now = admin.firestore.FieldValue.serverTimestamp();
    snaps.docs.slice(0, 100).forEach((doc, i) => {
      batch.set(feedCol.doc(doc.id), {
        clipId: doc.id,
        rank: i,
        score: doc.get('score') ?? 0,
        isAd: false,
        createdAt: doc.get('createdAt') ?? now,
      });
    });

    await batch.commit();
    return res.status(200).send('ok');
  } catch (e: any) {
    console.error(e);
    return res.status(500).send('error');
  }
});
