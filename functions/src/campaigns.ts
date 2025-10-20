import { db, admin, functions } from "./init";

const now = () => admin.firestore.FieldValue.serverTimestamp();

/**
 * Award credits to users based on campaign criteria
 */
export const awardCampaignCredits = functions.https.onCall(async (data, ctx) => {
  if (!ctx.auth?.uid) throw new functions.https.HttpsError("unauthenticated", "Login required");
  
  const { campaignId, userIds, amountCents, reason } = data || {};
  if (!campaignId || !userIds || !amountCents || !reason) {
    throw new functions.https.HttpsError("invalid-argument", "Missing required fields");
  }

  const batch = db.batch();
  const campaignRef = db.collection("campaigns").doc(campaignId);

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
    const walletRef = db.collection("wallets").doc(uid);
    batch.set(walletRef, {
      balanceCents: admin.firestore.FieldValue.increment(amountCents),
    }, { merge: true });

    const txRef = db.collection("wallet_tx").doc();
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
export const awardWelcomeBonus = functions.auth.user().onCreate(async (user) => {
  const welcomeAmount = 500; // $5.00 welcome bonus
  
  await db.collection("wallets").doc(user.uid).set({
    balanceCents: welcomeAmount,
  });

  await db.collection("wallet_tx").doc().set({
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
export const awardFirstPurchaseBonus = functions.https.onCall(async (data, ctx) => {
  const uid = ctx.auth?.uid;
  if (!uid) throw new functions.https.HttpsError("unauthenticated", "Login required");

  // Check if user has made a purchase before
  const orders = await db.collection("orders").where("uid", "==", uid).limit(2).get();
  if (orders.size !== 1) {
    return { awarded: false, reason: "Not first purchase" };
  }

  const bonusAmount = 300; // $3.00 first purchase bonus

  await db.collection("wallets").doc(uid).set({
    balanceCents: admin.firestore.FieldValue.increment(bonusAmount),
  }, { merge: true });

  await db.collection("wallet_tx").doc().set({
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
export const schedulePushNotification = functions.https.onCall(async (data, ctx) => {
  if (!ctx.auth?.uid) throw new functions.https.HttpsError("unauthenticated", "Login required");
  
  const { title, body, scheduledFor, targetUserIds, campaignId } = data || {};
  if (!title || !body || !scheduledFor) {
    throw new functions.https.HttpsError("invalid-argument", "Missing required fields");
  }

  const scheduleRef = db.collection("scheduled_notifications").doc();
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
export const processScheduledNotifications = functions.pubsub
  .schedule("every 5 minutes")
  .onRun(async () => {
    const now = new Date();
    const pending = await db.collection("scheduled_notifications")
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
        const users = await db.collection("users").get();
        targetUsers = users.docs.map(u => u.id);
      }

      // Send notifications
      const messages: admin.messaging.TokenMessage[] = [];
      for (const uid of targetUsers) {
        const tokens = await db.collection(`users/${uid}/deviceTokens`).get();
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
      const chunks = Array.from({ length: Math.ceil(messages.length / 400) },
        (_, i) => messages.slice(i * 400, (i + 1) * 400));
      for (const batch of chunks) {
        await admin.messaging().sendEach(batch);
      }

      // Mark as sent
      await doc.ref.update({ status: "sent", sentAt: admin.firestore.FieldValue.serverTimestamp() });
    }

    return null;
  });
