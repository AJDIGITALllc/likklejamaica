"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendDealPush = exports.onDealCreated = void 0;
const init_1 = require("./init");
/** Save Expo/FCM tokens under users/{uid}/deviceTokens/{token} from clients */
exports.onDealCreated = init_1.functions.firestore
    .document("deals/{dealId}")
    .onCreate(async (snap) => {
    const deal = snap.data();
    if (!deal)
        return;
    // VERY SIMPLE fan-out: notify all users (replace with geo filter later)
    const users = await init_1.db.collection("users").get();
    const messages = [];
    for (const u of users.docs) {
        const tokens = await init_1.db.collection(`users/${u.id}/deviceTokens`).get();
        tokens.forEach((tDoc) => {
            messages.push({
                token: tDoc.id,
                notification: {
                    title: deal.title || "New local deal",
                    body: deal.subtitle || "Tap to view",
                },
                data: { dealId: snap.id, t: "deal" },
            });
        });
    }
    // Send in small batches
    const chunks = Array.from({ length: Math.ceil(messages.length / 400) }, (_, i) => messages.slice(i * 400, (i + 1) * 400));
    for (const batch of chunks) {
        await init_1.admin.messaging().sendEach(batch);
    }
});
exports.sendDealPush = init_1.functions.https.onCall(async (data, ctx) => {
    if (!ctx.auth?.uid)
        throw new init_1.functions.https.HttpsError("unauthenticated", "Login required");
    const { title, body, toUid } = data || {};
    if (!title || !body || !toUid)
        throw new init_1.functions.https.HttpsError("invalid-argument", "title, body, toUid are required");
    const tokens = await init_1.db.collection(`users/${toUid}/deviceTokens`).get();
    const res = await init_1.admin.messaging().sendEach(tokens.docs.map((d) => ({
        token: d.id,
        notification: { title, body },
        data: { t: "direct" },
    })));
    return { success: res.successCount, failure: res.failureCount };
});
