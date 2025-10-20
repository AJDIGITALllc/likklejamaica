import * as functions from "firebase-functions";
import Stripe from "stripe";
import { admin, db } from "./init";

/**
 * HTTP: stripeWebhook
 * Set STRIPE_WEBHOOK_SECRET in env.
 * Handles payment_intent.succeeded and charge.refunded
 */
export const stripeWebhook = functions.https.onRequest(async (req, res): Promise<void> => {
  const sig = req.headers["stripe-signature"] as string;
  const secret = process.env.STRIPE_WEBHOOK_SECRET as string;
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
    apiVersion: "2024-06-20",
  });

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(req.rawBody, sig, secret);
  } catch (e: any) {
    console.error("Webhook signature verification failed:", e?.message);
    res.status(400).send(`Webhook Error: ${e?.message}`);
    return;
  }

  try {
    switch (event.type) {
      case "payment_intent.succeeded": {
        const pi = event.data.object as Stripe.PaymentIntent;
        const orderId = (pi.metadata as any)?.orderId;
        if (orderId) {
          // Basic QR payload (use something stronger in prod)
          const qrCode = `lj:${orderId}:${pi.id}`;

          await db.collection("orders").doc(orderId).set(
            {
              status: "succeeded",
              paymentIntentId: pi.id,
              qrCode,
              updatedAt: admin.firestore.FieldValue.serverTimestamp(),
            },
            { merge: true }
          );

          // Write ledgers
          const partnerId = (pi.metadata as any)?.partnerId;
          const amount = Number(pi.amount_received ?? pi.amount);
          const platformFee = Number(pi.application_fee_amount ?? 0);
          const netToPartner = amount - platformFee;

          const batch = db.batch();
          const base = {
            orderId,
            partnerId,
            paymentIntentId: pi.id,
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
          };

          const platRef = db.collection("ledgers").doc(`${orderId}_platform`);
          batch.set(platRef, { ...base, type: "platform", amount: platformFee });

          const partRef = db.collection("ledgers").doc(`${orderId}_partner`);
          batch.set(partRef, { ...base, type: "partner", amount: netToPartner });

          await batch.commit();
        }
        break;
      }

      case "charge.refunded": {
        const ch = event.data.object as Stripe.Charge;
        const orderId = (ch.metadata as any)?.orderId || (ch.payment_intent as string | undefined);
        if (orderId) {
          await db.collection("orders").doc(orderId).set(
            {
              status: "refunded",
              updatedAt: admin.firestore.FieldValue.serverTimestamp(),
            },
            { merge: true }
          );
        }
        break;
      }

      default:
        break;
    }

    res.json({ received: true });
  } catch (err) {
    console.error("Webhook handler error:", err);
    res.status(500).send("handler-error");
  }
});
