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
exports.getPartnerCarousel = exports.recordShare = exports.addReview = exports.toggleLike = exports.getReferralStats = exports.applyReferralCode = exports.generateReferralCode = exports.processScheduledNotifications = exports.schedulePushNotification = exports.awardFirstPurchaseBonus = exports.awardWelcomeBonus = exports.awardCampaignCredits = exports.walletBalance = exports.walletSpend = exports.transferCredits = exports.sendDealPush = exports.onDealCreated = exports.onOrderWrite = exports.recommendNearby = exports.stripeWebhookRevShare = exports.checkoutCreateRevShare = exports.rebuildFeed = exports.redemptionVerify = exports.stripeWebhook = exports.checkoutCreate = void 0;
const admin = __importStar(require("firebase-admin"));
const functions = __importStar(require("firebase-functions"));
const stripe_1 = __importDefault(require("stripe"));
const ulid_1 = require("ulid");
const qrcode_1 = __importDefault(require("qrcode"));
admin.initializeApp();
const db = admin.firestore();
const stripe = new stripe_1.default(process.env.STRIPE_SECRET_KEY, { apiVersion: "2024-06-20" });
// POST /api/checkout/create
exports.checkoutCreate = functions.https.onRequest(async (req, res) => {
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
        const item = snap.data();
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
    }
    catch (e) {
        console.error(e);
        res.status(500).json({ error: e.message });
        return;
    }
});
// POST /api/stripe/webhook
exports.stripeWebhook = functions.https.onRequest(async (req, res) => {
    const sig = req.headers["stripe-signature"];
    let event;
    try {
        event = stripe.webhooks.constructEvent(req.rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET);
    }
    catch (err) {
        console.error("Webhook signature verification failed.", err.message);
        res.status(400).send(`Webhook Error: ${err.message}`);
        return;
    }
    if (event.type === "payment_intent.succeeded") {
        const pi = event.data.object;
        const { userId, itemType, itemId } = (pi.metadata || {});
        const q = await db.collection("orders")
            .where("userId", "==", userId)
            .where("itemId", "==", itemId)
            .where("status", "==", "requires_payment")
            .limit(1)
            .get();
        if (!q.empty) {
            const ref = q.docs[0].ref;
            const code = (0, ulid_1.ulid)();
            const qr = await qrcode_1.default.toDataURL(code);
            await ref.update({
                status: "paid",
                paymentIntentId: pi.id,
                redemption: { code, qrDataUrl: qr, redeemed: false }
            });
        }
    }
    if (event.type === "charge.refunded") {
        const charge = event.data.object;
        const piId = typeof charge.payment_intent === "string" ? charge.payment_intent : charge.payment_intent?.id;
        if (piId) {
            const q = await db.collection("orders").where("paymentIntentId", "==", piId).limit(1).get();
            if (!q.empty)
                await q.docs[0].ref.update({ status: "refunded" });
        }
    }
    res.json({ received: true });
    return;
});
// POST /api/redemption/verify
exports.redemptionVerify = functions.https.onRequest(async (req, res) => {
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
        const order = doc.data();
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
    }
    catch (e) {
        console.error(e);
        res.status(500).json({ error: e.message });
        return;
    }
});
var rebuildFeed_1 = require("./rebuildFeed");
Object.defineProperty(exports, "rebuildFeed", { enumerable: true, get: function () { return rebuildFeed_1.rebuildFeed; } });
// Revenue-sharing functions
var checkoutCreate_1 = require("./checkoutCreate");
Object.defineProperty(exports, "checkoutCreateRevShare", { enumerable: true, get: function () { return checkoutCreate_1.checkoutCreate; } });
var stripeWebhook_1 = require("./stripeWebhook");
Object.defineProperty(exports, "stripeWebhookRevShare", { enumerable: true, get: function () { return stripeWebhook_1.stripeWebhook; } });
// Geo-targeting and smart recommendations
var geo_1 = require("./geo");
Object.defineProperty(exports, "recommendNearby", { enumerable: true, get: function () { return geo_1.recommendNearby; } });
Object.defineProperty(exports, "onOrderWrite", { enumerable: true, get: function () { return geo_1.onOrderWrite; } });
// Push notifications and wallet
var notify_1 = require("./notify");
Object.defineProperty(exports, "onDealCreated", { enumerable: true, get: function () { return notify_1.onDealCreated; } });
Object.defineProperty(exports, "sendDealPush", { enumerable: true, get: function () { return notify_1.sendDealPush; } });
var wallet_1 = require("./wallet");
Object.defineProperty(exports, "transferCredits", { enumerable: true, get: function () { return wallet_1.transferCredits; } });
Object.defineProperty(exports, "walletSpend", { enumerable: true, get: function () { return wallet_1.walletSpend; } });
Object.defineProperty(exports, "walletBalance", { enumerable: true, get: function () { return wallet_1.walletBalance; } });
// Promotional campaigns and referrals
var campaigns_1 = require("./campaigns");
Object.defineProperty(exports, "awardCampaignCredits", { enumerable: true, get: function () { return campaigns_1.awardCampaignCredits; } });
Object.defineProperty(exports, "awardWelcomeBonus", { enumerable: true, get: function () { return campaigns_1.awardWelcomeBonus; } });
Object.defineProperty(exports, "awardFirstPurchaseBonus", { enumerable: true, get: function () { return campaigns_1.awardFirstPurchaseBonus; } });
Object.defineProperty(exports, "schedulePushNotification", { enumerable: true, get: function () { return campaigns_1.schedulePushNotification; } });
Object.defineProperty(exports, "processScheduledNotifications", { enumerable: true, get: function () { return campaigns_1.processScheduledNotifications; } });
var referrals_1 = require("./referrals");
Object.defineProperty(exports, "generateReferralCode", { enumerable: true, get: function () { return referrals_1.generateReferralCode; } });
Object.defineProperty(exports, "applyReferralCode", { enumerable: true, get: function () { return referrals_1.applyReferralCode; } });
Object.defineProperty(exports, "getReferralStats", { enumerable: true, get: function () { return referrals_1.getReferralStats; } });
// Social features (likes, reviews, shares, carousel)
var social_1 = require("./social");
Object.defineProperty(exports, "toggleLike", { enumerable: true, get: function () { return social_1.toggleLike; } });
Object.defineProperty(exports, "addReview", { enumerable: true, get: function () { return social_1.addReview; } });
Object.defineProperty(exports, "recordShare", { enumerable: true, get: function () { return social_1.recordShare; } });
Object.defineProperty(exports, "getPartnerCarousel", { enumerable: true, get: function () { return social_1.getPartnerCarousel; } });
