import { functions, admin, db } from "./init";

// Helpers
function assertAuthed(ctx: functions.https.CallableContext) {
  const uid = ctx.auth?.uid;
  if (!uid) throw new functions.https.HttpsError("unauthenticated", "Sign in required");
  return uid;
}

/** LIKE: toggle like for a deal; keeps a counter on the deal doc */
export const toggleLike = functions.https.onCall(async (data, context) => {
  const uid = assertAuthed(context);
  const dealId = String(data?.dealId || "");
  if (!dealId) throw new functions.https.HttpsError("invalid-argument", "dealId required");

  const likeId = `${dealId}_${uid}`;
  const dealRef = db.collection("deals").doc(dealId);
  const likeRef = db.collection("likes").doc(likeId);

  await db.runTransaction(async (tx) => {
    const likeSnap = await tx.get(likeRef);
    const dealSnap = await tx.get(dealRef);
    if (!dealSnap.exists) throw new functions.https.HttpsError("not-found", "Deal missing");

    const delta = likeSnap.exists ? -1 : +1;
    if (likeSnap.exists) {
      tx.delete(likeRef);
    } else {
      tx.set(likeRef, { dealId, uid, createdAt: admin.firestore.FieldValue.serverTimestamp() });
    }
    tx.set(
      dealRef,
      { likeCount: admin.firestore.FieldValue.increment(delta) },
      { merge: true }
    );
  });

  return { ok: true };
});

/** REVIEW: add a review under deals/{dealId}/reviews and update rolling stats */
export const addReview = functions.https.onCall(async (data, context) => {
  const uid = assertAuthed(context);
  const dealId = String(data?.dealId || "");
  const rating = Number(data?.rating);
  const text = String(data?.text || "");

  if (!dealId) throw new functions.https.HttpsError("invalid-argument", "dealId required");
  if (!(rating >= 1 && rating <= 5)) {
    throw new functions.https.HttpsError("invalid-argument", "rating 1..5");
  }

  const dealRef = db.collection("deals").doc(dealId);
  const reviewRef = dealRef.collection("reviews").doc();

  await db.runTransaction(async (tx) => {
    const dealSnap = await tx.get(dealRef);
    if (!dealSnap.exists) throw new functions.https.HttpsError("not-found", "Deal missing");

    tx.set(reviewRef, {
      uid,
      rating,
      text,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    // maintain rolling stats: total & count → avg
    const prev = (dealSnap.data()?.reviewStats as any) || { total: 0, count: 0, avg: 0 };
    const next = { 
      total: (prev.total || 0) + rating,
      count: (prev.count || 0) + 1,
    };
    const avg = next.total / next.count;

    tx.set(
      dealRef,
      { reviewStats: { ...next, avg } },
      { merge: true }
    );
  });

  return { ok: true };
});

/** SHARE: record a share & increment shareCount on the deal */
export const recordShare = functions.https.onCall(async (data, context) => {
  const uid = assertAuthed(context);
  const dealId = String(data?.dealId || "");
  const channel = String(data?.channel || "direct");
  if (!dealId) throw new functions.https.HttpsError("invalid-argument", "dealId required");

  const shareId = `${dealId}_${uid}_${Date.now()}`;
  const dealRef = db.collection("deals").doc(dealId);
  const shareRef = db.collection("shares").doc(shareId);

  await db.runTransaction(async (tx) => {
    const dealSnap = await tx.get(dealRef);
    if (!dealSnap.exists) throw new functions.https.HttpsError("not-found", "Deal missing");

    tx.set(shareRef, {
      dealId,
      uid,
      channel,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    tx.set(
      dealRef,
      { shareCount: admin.firestore.FieldValue.increment(1) },
      { merge: true }
    );
  });

  return { ok: true };
});

/** PARTNER CAROUSEL: simple query for partner content to slot into feed */
export const getPartnerCarousel = functions.https.onCall(async (data, context) => {
  // optional auth; carousel can be public
  const limit = Math.min(Number(data?.limit ?? 10), 20);
  const tag = data?.tag ? String(data.tag) : null;
  const city = data?.city ? String(data.city) : null;

  let q = db.collection("partner_content").orderBy("createdAt", "desc").limit(limit);
  if (tag) q = q.where("tags", "array-contains", tag);
  if (city) q = q.where("geo.city", "==", city);

  const snap = await q.get();
  const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  return { items };
});
