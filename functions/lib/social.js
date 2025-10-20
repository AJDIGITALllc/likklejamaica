"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPartnerCarousel = exports.recordShare = exports.addReview = exports.toggleLike = void 0;
const init_1 = require("./init");
// Helpers
function assertAuthed(ctx) {
    const uid = ctx.auth?.uid;
    if (!uid)
        throw new init_1.functions.https.HttpsError("unauthenticated", "Sign in required");
    return uid;
}
/** LIKE: toggle like for a deal; keeps a counter on the deal doc */
exports.toggleLike = init_1.functions.https.onCall(async (data, context) => {
    const uid = assertAuthed(context);
    const dealId = String(data?.dealId || "");
    if (!dealId)
        throw new init_1.functions.https.HttpsError("invalid-argument", "dealId required");
    const likeId = `${dealId}_${uid}`;
    const dealRef = init_1.db.collection("deals").doc(dealId);
    const likeRef = init_1.db.collection("likes").doc(likeId);
    await init_1.db.runTransaction(async (tx) => {
        const likeSnap = await tx.get(likeRef);
        const dealSnap = await tx.get(dealRef);
        if (!dealSnap.exists)
            throw new init_1.functions.https.HttpsError("not-found", "Deal missing");
        const delta = likeSnap.exists ? -1 : +1;
        if (likeSnap.exists) {
            tx.delete(likeRef);
        }
        else {
            tx.set(likeRef, { dealId, uid, createdAt: init_1.admin.firestore.FieldValue.serverTimestamp() });
        }
        tx.set(dealRef, { likeCount: init_1.admin.firestore.FieldValue.increment(delta) }, { merge: true });
    });
    return { ok: true };
});
/** REVIEW: add a review under deals/{dealId}/reviews and update rolling stats */
exports.addReview = init_1.functions.https.onCall(async (data, context) => {
    const uid = assertAuthed(context);
    const dealId = String(data?.dealId || "");
    const rating = Number(data?.rating);
    const text = String(data?.text || "");
    if (!dealId)
        throw new init_1.functions.https.HttpsError("invalid-argument", "dealId required");
    if (!(rating >= 1 && rating <= 5)) {
        throw new init_1.functions.https.HttpsError("invalid-argument", "rating 1..5");
    }
    const dealRef = init_1.db.collection("deals").doc(dealId);
    const reviewRef = dealRef.collection("reviews").doc();
    await init_1.db.runTransaction(async (tx) => {
        const dealSnap = await tx.get(dealRef);
        if (!dealSnap.exists)
            throw new init_1.functions.https.HttpsError("not-found", "Deal missing");
        tx.set(reviewRef, {
            uid,
            rating,
            text,
            createdAt: init_1.admin.firestore.FieldValue.serverTimestamp(),
        });
        // maintain rolling stats: total & count → avg
        const prev = dealSnap.data()?.reviewStats || { total: 0, count: 0, avg: 0 };
        const next = {
            total: (prev.total || 0) + rating,
            count: (prev.count || 0) + 1,
        };
        const avg = next.total / next.count;
        tx.set(dealRef, { reviewStats: { ...next, avg } }, { merge: true });
    });
    return { ok: true };
});
/** SHARE: record a share & increment shareCount on the deal */
exports.recordShare = init_1.functions.https.onCall(async (data, context) => {
    const uid = assertAuthed(context);
    const dealId = String(data?.dealId || "");
    const channel = String(data?.channel || "direct");
    if (!dealId)
        throw new init_1.functions.https.HttpsError("invalid-argument", "dealId required");
    const shareId = `${dealId}_${uid}_${Date.now()}`;
    const dealRef = init_1.db.collection("deals").doc(dealId);
    const shareRef = init_1.db.collection("shares").doc(shareId);
    await init_1.db.runTransaction(async (tx) => {
        const dealSnap = await tx.get(dealRef);
        if (!dealSnap.exists)
            throw new init_1.functions.https.HttpsError("not-found", "Deal missing");
        tx.set(shareRef, {
            dealId,
            uid,
            channel,
            createdAt: init_1.admin.firestore.FieldValue.serverTimestamp(),
        });
        tx.set(dealRef, { shareCount: init_1.admin.firestore.FieldValue.increment(1) }, { merge: true });
    });
    return { ok: true };
});
/** PARTNER CAROUSEL: simple query for partner content to slot into feed */
exports.getPartnerCarousel = init_1.functions.https.onCall(async (data, context) => {
    // optional auth; carousel can be public
    const limit = Math.min(Number(data?.limit ?? 10), 20);
    const tag = data?.tag ? String(data.tag) : null;
    const city = data?.city ? String(data.city) : null;
    let q = init_1.db.collection("partner_content").orderBy("createdAt", "desc").limit(limit);
    if (tag)
        q = q.where("tags", "array-contains", tag);
    if (city)
        q = q.where("geo.city", "==", city);
    const snap = await q.get();
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    return { items };
});
