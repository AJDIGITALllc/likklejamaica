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
exports.checkoutCreate = void 0;
const functions = __importStar(require("firebase-functions"));
const stripe_1 = __importDefault(require("stripe"));
const init_1 = require("./init");
const partners_1 = require("./partners");
const stripe = new stripe_1.default(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2024-06-20",
});
/**
 * Callable: checkoutCreate
 * Body: { dealId: string, partnerId: string }
 * - Calculates amount from deals/{dealId}.priceCents
 * - Creates destination charge to partner with application_fee_amount (rev share)
 * - Creates orders/{orderId}
 */
exports.checkoutCreate = functions.https.onCall(async (data, context) => {
    const uid = context.auth?.uid || "anon";
    const { dealId, partnerId } = (data ?? {});
    if (!dealId || !partnerId) {
        throw new functions.https.HttpsError("invalid-argument", "dealId and partnerId required");
    }
    // Read deal pricing (cents)
    const dealSnap = await init_1.db.collection("deals").doc(dealId).get();
    const amountCents = Number(dealSnap.get("priceCents") ?? 0);
    if (!amountCents || Number.isNaN(amountCents)) {
        throw new functions.https.HttpsError("failed-precondition", "Deal missing priceCents");
    }
    // Rev-share: simple 10% platform fee (adjust or move to config)
    const platformFeeCents = Math.floor(amountCents * 0.10);
    const destination = await (0, partners_1.getStripeAccountId)(partnerId);
    // Create Firestore order shell
    const orderRef = init_1.db.collection("orders").doc();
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
        createdAt: init_1.admin.firestore.FieldValue.serverTimestamp(),
    });
    return { clientSecret: intent.client_secret, orderId };
});
