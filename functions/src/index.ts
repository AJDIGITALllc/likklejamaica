import * as admin from "firebase-admin";
import * as functions from "firebase-functions";
import Stripe from "stripe";
import { ulid } from "ulid";
import QRCode from "qrcode";

admin.initializeApp();
const db = admin.firestore();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, { apiVersion: "2024-06-20" });

// POST /api/checkout/create
export const checkoutCreate = functions.https.onRequest(
  async (req, res): Promise<void> => {
    try {
      const { userId, itemType, itemId, currency = "USD" } = (req.body || {});
      if (!userId || !itemType || !itemId) {
        res.status(400).json({ error: "missing fields" });
        return;
      }

      const col = itemType === "deal" ? "deals" : "bundles";
      const snap = await db.collection(col).doc(itemId).get();
      if (!snap.exists) {
        res.status(404).json({ error: "item not found" });
        return;
      }
      const item = snap.data() as any;
      const amount = Math.round(Number(item.price || 0) * 100);

      const pi = await stripe.paymentIntents.create({
        amount,
        currency,
        metadata: { userId, itemType, itemId }
      });

      const orderRef = db.collection("orders").doc();
      await orderRef.set({
        id: orderRef.id,
        userId,
        itemType,
        itemId,
        amount,
        currency,
        status: "requires_payment",
        createdAt: admin.firestore.FieldValue.serverTimestamp()
      });

      res.json({ clientSecret: pi.client_secret, orderId: orderRef.id });
      return;
    } catch (e: any) {
      console.error(e);
      res.status(500).json({ error: e.message });
      return;
    }
  }
);

// POST /api/stripe/webhook
export const stripeWebhook = functions.https.onRequest(
  async (req, res): Promise<void> => {
    const sig = req.headers["stripe-signature"] as string;
    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(req.rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET as string);
    } catch (err: any) {
      console.error("Webhook signature verification failed.", err.message);
      res.status(400).send(`Webhook Error: ${err.message}`);
      return;
    }

    if (event.type === "payment_intent.succeeded") {
      const pi = event.data.object as Stripe.PaymentIntent;
      const { userId, itemType, itemId } = (pi.metadata || {}) as any;

      const q = await db.collection("orders")
        .where("userId", "==", userId)
        .where("itemId", "==", itemId)
        .where("status", "==", "requires_payment")
        .limit(1)
        .get();

      if (!q.empty) {
        const ref = q.docs[0].ref;
        const code = ulid();
        const qr = await QRCode.toDataURL(code);
        await ref.update({
          status: "paid",
          paymentIntentId: pi.id,
          redemption: { code, qrDataUrl: qr, redeemed: false }
        });
      }
    }

    if (event.type === "charge.refunded") {
      const charge = event.data.object as Stripe.Charge;
      const piId = typeof charge.payment_intent === "string" ? charge.payment_intent : charge.payment_intent?.id;
      if (piId) {
        const q = await db.collection("orders").where("paymentIntentId", "==", piId).limit(1).get();
        if (!q.empty) await q.docs[0].ref.update({ status: "refunded" });
      }
    }

    res.json({ received: true });
    return;
  }
);

// POST /api/redemption/verify
export const redemptionVerify = functions.https.onRequest(
  async (req, res): Promise<void> => {
    try {
      const { code, merchantId } = (req.body || {});
      if (!code || !merchantId) {
        res.status(400).json({ error: "missing fields" });
        return;
      }

      const q = await db.collection("orders").where("redemption.code", "==", code).limit(1).get();
      if (q.empty) {
        res.status(404).json({ ok: false, error: "code not found" });
        return;
      }

      const doc = q.docs[0];
      const order = doc.data() as any;
      if (order.redemption?.redeemed) {
        res.status(409).json({ ok: false, error: "already redeemed" });
        return;
      }

      await doc.ref.update({
        status: "redeemed",
        "redemption.redeemed": true,
        "redemption.redeemedAt": admin.firestore.FieldValue.serverTimestamp(),
        "redemption.merchantId": merchantId
      });

      res.json({ ok: true, orderId: doc.id });
      return;
    } catch (e: any) {
      console.error(e);
      res.status(500).json({ error: e.message });
      return;
    }
  }
);

// ---------- 3.1 Feed Builder (triggered by interactions) ----------
export const onInteractionWrite = functions.firestore
  .document('interactions/{uid}/events/{eventId}')
  .onCreate(async (snap, ctx) => {
    const { uid } = ctx.params as { uid: string };
    const ev = snap.data() as Record<string, unknown>;

    // TODO: Update per-clip stats (aggregates)
    // await db.doc(`clips/${ev.clipId as string}`).set({
    //   stats: admin.firestore.FieldValue.increment(1)
    // }, { merge: true });

    // TODO: Recompute or enqueue a job to recompute the user's feed
    await db.collection('jobs').add({
      type: 'rebuildFeed',
      uid,
      ts: Date.now(),
      clipId: (ev.clipId as string) ?? null,
    });
  });

// ---------- 3.2 Rebuild Feed job (HTTP or queue processor) ----------
export const rebuildFeed = functions.https.onRequest(async (req, res) => {
  const uid = (req.query.uid as string) || '';
  if (!uid) {
    res.status(400).send('uid required');
    return;
  }

  const clips = await db.collection('clips')
    .orderBy('score', 'desc').orderBy('createdAt', 'desc').limit(200).get();

  const feedCol = db.collection(`feeds/${uid}/items`);
  const old = await feedCol.get();
  const batch = db.batch();
  old.forEach((d) => batch.delete(d.ref));

  clips.docs.slice(0, 100).forEach((doc, i) => {
    batch.set(feedCol.doc(doc.id), {
      clipId: doc.id,
      uid,
      rank: i,
      score: doc.get('score') ?? 0,
      createdAt: doc.get('createdAt') ?? admin.firestore.FieldValue.serverTimestamp(),
      isAd: false,
    }, { merge: true });
  });

  await batch.commit();
  res.send('ok');
});

// ---------- 3.3 Metrics Cron (scheduled) ----------
export const metricsRollup = functions.pubsub.schedule('every 15 minutes').onRun(async () => {
  // TODO: Aggregate recent interactions for trending clips, owner quality, tag CTR, etc.
  // Write to materialized collections like analytics/trending, analytics/ownerScores
});

// ---------- 3.4 Chat Tools (callables for AI prompts/telemetry) ----------
export const logChatIntent = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Sign in');
  }
  const { intent, clipId, freeText } = data as { intent?: string; clipId?: string; freeText?: string };
  await db.collection('chatIntents').add({
    uid: context.auth.uid,
    intent: intent ?? null,
    clipId: clipId ?? null,
    freeText: freeText ?? '',
    ts: admin.firestore.FieldValue.serverTimestamp(),
  });
  return { ok: true } as const;
});

// ---------- 3.5 Ad Pacing (scheduled) ----------
export const adPacing = functions.pubsub.schedule('every 5 minutes').onRun(async () => {
  // TODO: For each active campaign: compute next delivery window, cap, frequency.
  // Write light-weight entries to feeds (or a separate ad queue) with isAd=true and bidBoost.
});

// ---------- 3.6 Webhook for client-side events (optional) ----------
export const ingestEvent = functions.https.onRequest(async (_req, res) => {
  // Accept batched client events when you don't want direct Firestore writes from client
  // Validate, then write to interactions/{uid}/events
  res.send('ok');
});
