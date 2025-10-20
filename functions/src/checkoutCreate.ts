import * as functions from "firebase-functions";
import Stripe from "stripe";
import { admin, db } from "./init";
import { getStripeAccountId } from "./partners";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2024-06-20",
});

/**
 * Callable: checkoutCreate
 * Body: { dealId: string, partnerId: string }
 * - Calculates amount from deals/{dealId}.priceCents
 * - Creates destination charge to partner with application_fee_amount (rev share)
 * - Creates orders/{orderId}
 */
export const checkoutCreateHandler = async (data: any, context: functions.https.CallableContext) => {
  const uid = context.auth?.uid || "anon";
  const { dealId, partnerId } = (data ?? {}) as {
    dealId: string;
    partnerId: string;
  };
  if (!dealId || !partnerId) {
    throw new functions.https.HttpsError("invalid-argument", "dealId and partnerId required");
  }

  // Read deal pricing (cents)
  const dealSnap = await db.collection("deals").doc(dealId).get();
  const amountCents = Number(dealSnap.get("priceCents") ?? 0);
  if (!amountCents || Number.isNaN(amountCents)) {
    throw new functions.https.HttpsError("failed-precondition", "Deal missing priceCents");
  }

  // Rev-share: simple 10% platform fee (adjust or move to config)
  const platformFeeCents = Math.max(1, Math.floor(amountCents * 0.10));
  const destination = await getStripeAccountId(partnerId);

  // Create Firestore order shell
  const orderRef = db.collection("orders").doc();
  const orderId = orderRef.id;

  const intent = await stripe.paymentIntents.create({
    amount: amountCents,
    currency: "usd",
    automatic_payment_methods: { enabled: true },
    application_fee_amount: platformFeeCents,
    transfer_data: { destination },
    metadata: { orderId, partnerId, uid, dealId },
  });

  await orderRef.set({
    id: orderId,
    uid,
    partnerId,
    dealId,
    amount: amountCents,
    platformFee: platformFeeCents,
    netToPartner: amountCents - platformFeeCents,
    status: "created",
    paymentIntentId: intent.id,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
  });

  return { clientSecret: intent.client_secret, orderId };
};

export const checkoutCreate = functions.https.onCall(checkoutCreateHandler);
