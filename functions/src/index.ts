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
      if (amount <= 0) {
        res.status(400).json({ error: "invalid amount" });
        return;
      }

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
export { rebuildFeed } from './rebuildFeed';

// Revenue-sharing functions
export { checkoutCreate as checkoutCreateRevShare } from "./checkoutCreate";
export { stripeWebhook as stripeWebhookRevShare } from "./stripeWebhook";

// Geo-targeting and smart recommendations
export { recommendNearby, onOrderWrite } from "./geo";

// Push notifications and wallet
export { onDealCreated, sendDealPush } from "./notify";
export { transferCredits, walletSpend, walletBalance } from "./wallet";

// Promotional campaigns and referrals
export { 
  awardCampaignCredits, 
  awardWelcomeBonus, 
  awardFirstPurchaseBonus,
  schedulePushNotification,
  processScheduledNotifications 
} from "./campaigns";

export {
  generateReferralCode,
  applyReferralCode,
  getReferralStats
} from "./referrals";

// Social features (likes, reviews, shares, carousel)
export {
  toggleLike,
  addReview,
  recordShare,
  getPartnerCarousel
} from "./social";
