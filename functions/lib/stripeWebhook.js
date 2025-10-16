"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.stripeWebhook = void 0;
const functions = __importStar(require("firebase-functions"));
const stripe_1 = __importDefault(require("stripe"));
const init_1 = require("./init");
/**
 * HTTP: stripeWebhook
 * Set STRIPE_WEBHOOK_SECRET in env.
 * Handles payment_intent.succeeded and charge.refunded
 */
exports.stripeWebhook = functions.https.onRequest(async (req, res) => {
    const sig = req.headers["stripe-signature"];
    const secret = process.env.STRIPE_WEBHOOK_SECRET;
    const stripe = new stripe_1.default(process.env.STRIPE_SECRET_KEY, {
        apiVersion: "2024-06-20",
    });
    let event;
    try {
        event = stripe.webhooks.constructEvent(req.rawBody, sig, secret);
    }
    catch (e) {
        console.error("Webhook signature verification failed:", e?.message);
        res.status(400).send(`Webhook Error: ${e?.message}`);
        return;
    }
    try {
        switch (event.type) {
            case "payment_intent.succeeded": {
                const pi = event.data.object;
                const orderId = pi.metadata?.orderId;
                if (orderId) {
                    // Basic QR payload (use something stronger in prod)
                    const qrCode = `lj:${orderId}:${pi.id}`;
                    await init_1.db.collection("orders").doc(orderId).set({
                        status: "succeeded",
                        paymentIntentId: pi.id,
                        qrCode,
                        updatedAt: init_1.admin.firestore.FieldValue.serverTimestamp(),
                    }, { merge: true });
                    // Write ledgers
                    const partnerId = pi.metadata?.partnerId;
                    const amount = Number(pi.amount_received ?? pi.amount);
                    const platformFee = Number(pi.application_fee_amount ?? 0);
                    const netToPartner = amount - platformFee;
                    const batch = init_1.db.batch();
                    const base = {
                        orderId,
                        partnerId,
                        paymentIntentId: pi.id,
                        createdAt: init_1.admin.firestore.FieldValue.serverTimestamp(),
                    };
                    const platRef = init_1.db.collection("ledgers").doc(`${orderId}_platform`);
                    batch.set(platRef, { ...base, type: "platform", amount: platformFee });
                    const partRef = init_1.db.collection("ledgers").doc(`${orderId}_partner`);
                    batch.set(partRef, { ...base, type: "partner", amount: netToPartner });
                    await batch.commit();
                }
                break;
            }
            case "charge.refunded": {
                const ch = event.data.object;
                const orderId = ch.metadata?.orderId || ch.payment_intent;
                if (orderId) {
                    await init_1.db.collection("orders").doc(orderId).set({
                        status: "refunded",
                        updatedAt: init_1.admin.firestore.FieldValue.serverTimestamp(),
                    }, { merge: true });
                }
                break;
            }
            default:
                break;
        }
        res.json({ received: true });
    }
    catch (err) {
        console.error("Webhook handler error:", err);
        res.status(500).send("handler-error");
    }
});
