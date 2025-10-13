import * as admin from "firebase-admin";
import * as functions from "firebase-functions";
import Stripe from "stripe";
import { ulid } from "ulid";
import QRCode from "qrcode";

admin.initializeApp();
const db = admin.firestore();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2024-06-20",
  timeout: 10000,
  maxNetworkRetries: 2
});

type CircuitState = "CLOSED" | "OPEN" | "HALF_OPEN";

interface StripeCircuit {
  state: CircuitState;
  failureCount: number;
  nextAttempt: number;
}

const STRIPE_FAILURE_THRESHOLD = 3;
const STRIPE_CIRCUIT_COOLDOWN_MS = 30_000;

class CircuitBreakerOpenError extends Error {
  constructor(public readonly retryAt: number) {
    super("stripe circuit breaker open");
  }
}

const stripeCircuit: StripeCircuit = {
  state: "CLOSED",
  failureCount: 0,
  nextAttempt: 0
};

const log = {
  info: (message: string, data?: Record<string, unknown>) => functions.logger.info(message, data),
  warn: (message: string, data?: Record<string, unknown>) => functions.logger.warn(message, data),
  error: (message: string, data?: Record<string, unknown>) => functions.logger.error(message, data)
};

async function executeStripeCall<T>(
  operationName: string,
  requestId: string,
  fn: () => Promise<T>
): Promise<T> {
  const now = Date.now();
  if (stripeCircuit.state === "OPEN") {
    if (now < stripeCircuit.nextAttempt) {
      throw new CircuitBreakerOpenError(stripeCircuit.nextAttempt);
    }
    stripeCircuit.state = "HALF_OPEN";
  }

  try {
    const result = await fn();
    stripeCircuit.failureCount = 0;
    stripeCircuit.state = "CLOSED";
    stripeCircuit.nextAttempt = 0;
    log.info("stripe_call_success", { requestId, operationName });
    return result;
  } catch (error) {
    stripeCircuit.failureCount += 1;
    stripeCircuit.nextAttempt = now + STRIPE_CIRCUIT_COOLDOWN_MS;
    stripeCircuit.state = stripeCircuit.failureCount >= STRIPE_FAILURE_THRESHOLD ? "OPEN" : "HALF_OPEN";
    log.error("stripe_call_failure", { requestId, operationName, error: (error as Error).message });
    throw error;
  }
}

const RATE_LIMIT_WINDOW_MS = 10_000;
const RATE_LIMIT_MAX_EVENTS = 20;
const MAX_BACKOFF_EXPONENT = 5;

interface RateLimitState {
  windowStart: number;
  count: number;
  violations: number;
}

const interactionRateLimit = new Map<string, RateLimitState>();

function enforceRateLimit(userId: string): { allowed: true } | { allowed: false; retryAfterMs: number } {
  const now = Date.now();
  const windowStart = Math.floor(now / RATE_LIMIT_WINDOW_MS);
  const current = interactionRateLimit.get(userId);

  if (!current || current.windowStart !== windowStart) {
    interactionRateLimit.set(userId, { windowStart, count: 1, violations: 0 });
    return { allowed: true };
  }

  if (current.count < RATE_LIMIT_MAX_EVENTS) {
    current.count += 1;
    interactionRateLimit.set(userId, current);
    return { allowed: true };
  }

  current.violations += 1;
  interactionRateLimit.set(userId, current);
  const exponent = Math.min(current.violations, MAX_BACKOFF_EXPONENT);
  const retryAfterMs = Math.pow(2, exponent) * RATE_LIMIT_WINDOW_MS;
  return { allowed: false, retryAfterMs };
}

function extractBearerToken(authorization?: string | string[]): string | null {
  if (!authorization) {
    return null;
  }
  const header = Array.isArray(authorization) ? authorization[0] : authorization;
  if (!header) {
    return null;
  }
  const parts = header.split(" ");
  if (parts.length !== 2 || parts[0].toLowerCase() !== "bearer") {
    return null;
  }
  return parts[1];
}

const ORDER_ALLOWED_TRANSITIONS: Record<string, readonly string[]> = {
  requires_payment: ["paid"],
  paid: ["redeemed", "refunded"],
  redeemed: [],
  refunded: []
};

function isTransitionAllowed(currentStatus: string, nextStatus: string): boolean {
  return ORDER_ALLOWED_TRANSITIONS[currentStatus]?.includes(nextStatus) ?? false;
}

export const ingestInteraction = functions.https.onRequest(
  async (req, res): Promise<void> => {
    const requestId = ulid();
    if (req.method !== "POST") {
      res.status(405).json({ error: "method_not_allowed" });
      return;
    }

    const token = extractBearerToken(req.headers.authorization);
    if (!token) {
      res.status(401).json({ error: "unauthenticated" });
      return;
    }

    let decodedToken: admin.auth.DecodedIdToken;
    try {
      decodedToken = await admin.auth().verifyIdToken(token);
    } catch (error) {
      log.warn("interaction_auth_failed", { requestId, error: (error as Error).message });
      res.status(401).json({ error: "invalid_token" });
      return;
    }

    const userId = decodedToken.uid;
    const requestUserId = req.body?.userId;
    if (requestUserId && requestUserId !== userId) {
      res.status(403).json({ error: "user_mismatch" });
      return;
    }

    const { eventId, eventType, payload, timestamp } = req.body || {};
    if (!eventId || !eventType) {
      res.status(400).json({ error: "missing_fields" });
      return;
    }

    const rateLimitResult = enforceRateLimit(userId);
    if (!rateLimitResult.allowed) {
      res.setHeader("Retry-After", Math.ceil(rateLimitResult.retryAfterMs / 1000).toString());
      res.status(429).json({ error: "rate_limited", retryAfterMs: rateLimitResult.retryAfterMs });
      return;
    }

    const userDoc = await db.collection("users").doc(userId).get();
    if (!userDoc.exists || userDoc.get("consent.analytics") !== true) {
      res.status(403).json({ error: "analytics_consent_required" });
      return;
    }

    const eventsCollection = db.collection("interactions").doc(userId).collection("events");
    const eventRef = eventsCollection.doc(eventId);
    let alreadyRecorded = false;

    await db.runTransaction(async (tx) => {
      const existing = await tx.get(eventRef);
      if (existing.exists) {
        alreadyRecorded = true;
        return;
      }

      tx.set(eventRef, {
        userId,
        eventId,
        eventType,
        payload: payload ?? {},
        timestamp: timestamp
          ? admin.firestore.Timestamp.fromMillis(Number(timestamp))
          : admin.firestore.FieldValue.serverTimestamp(),
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        requestId
      });
    });

    log.info("interaction_ingested", { requestId, userId, eventId, alreadyRecorded });
    res.json({ ok: true, idempotent: alreadyRecorded });
  }
);

// POST /api/checkout/create
export const checkoutCreate = functions.https.onRequest(
  async (req, res): Promise<void> => {
    const requestId = ulid();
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

      const pi = await executeStripeCall("payment_intents.create", requestId, () =>
        stripe.paymentIntents.create({
          amount,
          currency,
          metadata: { userId, itemType, itemId }
        })
      );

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

      log.info("checkout_created", { requestId, userId, orderId: orderRef.id, itemType, itemId });
      res.json({ clientSecret: pi.client_secret, orderId: orderRef.id });
      return;
    } catch (e: any) {
      if (e instanceof CircuitBreakerOpenError) {
        const retrySeconds = Math.max(0, Math.ceil((e.retryAt - Date.now()) / 1000));
        res.setHeader("Retry-After", retrySeconds.toString());
        res.status(503).json({ error: "stripe_unavailable" });
        return;
      }
      log.error("checkout_create_failed", { requestId, error: e.message });
      res.status(500).json({ error: e.message });
      return;
    }
  }
);

// POST /api/stripe/webhook
export const stripeWebhook = functions.https.onRequest(
  async (req, res): Promise<void> => {
    const requestId = ulid();
    const sig = req.headers["stripe-signature"] as string;
    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(req.rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET as string);
    } catch (err: any) {
      log.warn("stripe_webhook_signature_failed", { requestId, error: err.message });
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
        const currentStatus = q.docs[0].get("status") as string;
        if (!isTransitionAllowed(currentStatus, "paid")) {
          log.warn("order_state_transition_blocked", { requestId, from: currentStatus, to: "paid", orderId: ref.id });
        } else {
          const code = ulid();
          const qr = await QRCode.toDataURL(code);
          await ref.update({
            status: "paid",
            paymentIntentId: pi.id,
            redemption: { code, qrDataUrl: qr, redeemed: false }
          });
          log.info("order_marked_paid", { requestId, orderId: ref.id });
        }
      }
    }

    if (event.type === "charge.refunded") {
      const charge = event.data.object as Stripe.Charge;
      const piId = typeof charge.payment_intent === "string" ? charge.payment_intent : charge.payment_intent?.id;
      if (piId) {
        const q = await db.collection("orders").where("paymentIntentId", "==", piId).limit(1).get();
        if (!q.empty) {
          const ref = q.docs[0].ref;
          const currentStatus = q.docs[0].get("status") as string;
          if (!isTransitionAllowed(currentStatus, "refunded")) {
            log.warn("order_state_transition_blocked", { requestId, from: currentStatus, to: "refunded", orderId: ref.id });
          } else {
            await ref.update({ status: "refunded" });
            log.info("order_marked_refunded", { requestId, orderId: ref.id });
          }
        }
      }
    }

    res.json({ received: true });
    return;
  }
);

// POST /api/redemption/verify
export const redemptionVerify = functions.https.onRequest(
  async (req, res): Promise<void> => {
    const requestId = ulid();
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

      if (!isTransitionAllowed(order.status || "requires_payment", "redeemed")) {
        res.status(409).json({ ok: false, error: "invalid_state_transition" });
        return;
      }

      await doc.ref.update({
        status: "redeemed",
        "redemption.redeemed": true,
        "redemption.redeemedAt": admin.firestore.FieldValue.serverTimestamp(),
        "redemption.merchantId": merchantId
      });

      log.info("redemption_verified", { requestId, orderId: doc.id, merchantId });
      res.json({ ok: true, orderId: doc.id });
      return;
    } catch (e: any) {
      log.error("redemption_verify_failed", { requestId, error: e.message });
      res.status(500).json({ error: e.message });
      return;
    }
  }
);
export { rebuildFeed } from './rebuildFeed';
