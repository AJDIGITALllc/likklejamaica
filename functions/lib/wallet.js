"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.walletBalance = exports.walletSpend = exports.transferCredits = void 0;
const init_1 = require("./init");
const now = () => init_1.admin.firestore.FieldValue.serverTimestamp();
async function getBalance(uid) {
    const doc = await init_1.db.collection("wallets").doc(uid).get();
    return doc.data()?.balanceCents || 0;
}
exports.transferCredits = init_1.functions.https.onCall(async (data, ctx) => {
    const from = ctx.auth?.uid;
    const { toUid, amountCents } = data || {};
    if (!from)
        throw new init_1.functions.https.HttpsError("unauthenticated", "Login required");
    if (!toUid || !Number.isInteger(amountCents) || amountCents <= 0)
        throw new init_1.functions.https.HttpsError("invalid-argument", "toUid and positive amountCents required");
    const fromRef = init_1.db.collection("wallets").doc(from);
    const toRef = init_1.db.collection("wallets").doc(toUid);
    const txRef = init_1.db.collection("wallet_tx").doc();
    await init_1.db.runTransaction(async (trx) => {
        const f = (await trx.get(fromRef)).data() || { balanceCents: 0 };
        if (f.balanceCents < amountCents)
            throw new init_1.functions.https.HttpsError("failed-precondition", "Insufficient wallet balance");
        trx.set(fromRef, { balanceCents: f.balanceCents - amountCents }, { merge: true });
        const t = (await trx.get(toRef)).data() || { balanceCents: 0 };
        trx.set(toRef, { balanceCents: (t.balanceCents || 0) + amountCents }, { merge: true });
        trx.set(txRef, {
            type: "transfer", fromUid: from, toUid, amountCents, createdAt: now(),
        });
    });
    return { ok: true };
});
exports.walletSpend = init_1.functions.https.onCall(async (data, ctx) => {
    const uid = ctx.auth?.uid;
    const { orderId, amountCents } = data || {};
    if (!uid)
        throw new init_1.functions.https.HttpsError("unauthenticated", "Login required");
    if (!orderId || !Number.isInteger(amountCents) || amountCents <= 0)
        throw new init_1.functions.https.HttpsError("invalid-argument", "orderId & amountCents required");
    const wRef = init_1.db.collection("wallets").doc(uid);
    const txRef = init_1.db.collection("wallet_tx").doc();
    await init_1.db.runTransaction(async (trx) => {
        const w = (await trx.get(wRef)).data() || { balanceCents: 0 };
        if (w.balanceCents < amountCents)
            throw new init_1.functions.https.HttpsError("failed-precondition", "Insufficient balance");
        trx.set(wRef, { balanceCents: w.balanceCents - amountCents }, { merge: true });
        trx.set(txRef, {
            type: "spend", uid, orderId, amountCents, createdAt: now(),
        });
        trx.set(init_1.db.collection("orders").doc(orderId), { walletAppliedCents: amountCents }, { merge: true });
    });
    return { ok: true };
});
exports.walletBalance = init_1.functions.https.onCall(async (_data, ctx) => {
    const uid = ctx.auth?.uid;
    if (!uid)
        throw new init_1.functions.https.HttpsError("unauthenticated", "Login required");
    return { balanceCents: await getBalance(uid) };
});
