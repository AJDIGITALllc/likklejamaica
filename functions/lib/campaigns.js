"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.processScheduledNotifications = exports.schedulePushNotification = exports.awardFirstPurchaseBonus = exports.awardWelcomeBonus = exports.awardCampaignCredits = void 0;
const init_1 = require("./init");
const now = () => init_1.admin.firestore.FieldValue.serverTimestamp();
/**
 * Award credits to users based on campaign criteria
 */
exports.awardCampaignCredits = init_1.functions.https.onCall(async (data, ctx) => {
    if (!ctx.auth?.uid)
        throw new init_1.functions.https.HttpsError("unauthenticated", "Login required");
    const { campaignId, userIds, amountCents, reason } = data || {};
    if (!campaignId || !userIds || !amountCents || !reason) {
        throw new init_1.functions.https.HttpsError("invalid-argument", "Missing required fields");
    }
    const batch = init_1.db.batch();
    const campaignRef = init_1.db.collection("campaigns").doc(campaignId);
    // Create campaign record
    batch.set(campaignRef, {
        id: campaignId,
        createdBy: ctx.auth.uid,
        amountCents,
        reason,
        userCount: userIds.length,
        totalAwarded: userIds.length * amountCents,
        createdAt: now(),
    });
    // Award credits to each user
    for (const uid of userIds) {
        const walletRef = init_1.db.collection("wallets").doc(uid);
        batch.set(walletRef, {
            balanceCents: init_1.admin.firestore.FieldValue.increment(amountCents),
        }, { merge: true });
        const txRef = init_1.db.collection("wallet_tx").doc();
        batch.set(txRef, {
            type: "campaign",
            uid,
            campaignId,
            amountCents,
            reason,
            createdAt: now(),
        });
    }
    await batch.commit();
    return { success: true, awarded: userIds.length };
});
/**
 * Welcome bonus - award credits to new users
 */
exports.awardWelcomeBonus = init_1.functions.auth.user().onCreate(async (user) => {
    const welcomeAmount = 500; // $5.00 welcome bonus
    await init_1.db.collection("wallets").doc(user.uid).set({
        balanceCents: welcomeAmount,
    });
    await init_1.db.collection("wallet_tx").doc().set({
        type: "welcome",
        uid: user.uid,
        amountCents: welcomeAmount,
        reason: "Welcome to Likkle Jamaica!",
        createdAt: now(),
    });
});
/**
 * First purchase bonus
 */
exports.awardFirstPurchaseBonus = init_1.functions.https.onCall(async (data, ctx) => {
    const uid = ctx.auth?.uid;
    if (!uid)
        throw new init_1.functions.https.HttpsError("unauthenticated", "Login required");
    // Check if user has made a purchase before
    const orders = await init_1.db.collection("orders").where("uid", "==", uid).limit(2).get();
    if (orders.size !== 1) {
        return { awarded: false, reason: "Not first purchase" };
    }
    const bonusAmount = 300; // $3.00 first purchase bonus
    await init_1.db.collection("wallets").doc(uid).set({
        balanceCents: init_1.admin.firestore.FieldValue.increment(bonusAmount),
    }, { merge: true });
    await init_1.db.collection("wallet_tx").doc().set({
        type: "first_purchase",
        uid,
        amountCents: bonusAmount,
        reason: "First purchase bonus!",
        createdAt: now(),
    });
    return { awarded: true, amountCents: bonusAmount };
});
/**
 * Schedule push notification
 */
exports.schedulePushNotification = init_1.functions.https.onCall(async (data, ctx) => {
    if (!ctx.auth?.uid)
        throw new init_1.functions.https.HttpsError("unauthenticated", "Login required");
    const { title, body, scheduledFor, targetUserIds, campaignId } = data || {};
    if (!title || !body || !scheduledFor) {
        throw new init_1.functions.https.HttpsError("invalid-argument", "Missing required fields");
    }
    const scheduleRef = init_1.db.collection("scheduled_notifications").doc();
    await scheduleRef.set({
        id: scheduleRef.id,
        title,
        body,
        scheduledFor: new Date(scheduledFor),
        targetUserIds: targetUserIds || null,
        campaignId: campaignId || null,
        status: "pending",
        createdBy: ctx.auth.uid,
        createdAt: now(),
    });
    return { scheduleId: scheduleRef.id };
});
/**
 * Process scheduled notifications (run this on a schedule)
 */
exports.processScheduledNotifications = init_1.functions.pubsub
    .schedule("every 5 minutes")
    .onRun(async () => {
    const now = new Date();
    const pending = await init_1.db.collection("scheduled_notifications")
        .where("status", "==", "pending")
        .where("scheduledFor", "<=", now)
        .limit(100)
        .get();
    for (const doc of pending.docs) {
        const notification = doc.data();
        // Get target users
        let targetUsers = notification.targetUserIds;
        if (!targetUsers) {
            // Send to all users
            const users = await init_1.db.collection("users").get();
            targetUsers = users.docs.map(u => u.id);
        }
        // Send notifications
        const messages = [];
        for (const uid of targetUsers) {
            const tokens = await init_1.db.collection(`users/${uid}/deviceTokens`).get();
            tokens.forEach((tDoc) => {
                messages.push({
                    token: tDoc.id,
                    notification: {
                        title: notification.title,
                        body: notification.body,
                    },
                    data: { t: "scheduled", campaignId: notification.campaignId || "" },
                });
            });
        }
        // Send in batches
        const chunks = Array.from({ length: Math.ceil(messages.length / 400) }, (_, i) => messages.slice(i * 400, (i + 1) * 400));
        for (const batch of chunks) {
            await init_1.admin.messaging().sendEach(batch);
        }
        // Mark as sent
        await doc.ref.update({ status: "sent", sentAt: init_1.admin.firestore.FieldValue.serverTimestamp() });
    }
    return null;
});
