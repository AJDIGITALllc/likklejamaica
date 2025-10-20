"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getStripeAccountId = getStripeAccountId;
const init_1 = require("./init");
/**
 * Look up the Stripe connected account for a partner.
 * Expects: partners/{partnerId} => { stripeAccountId: "acct_..." }
 */
async function getStripeAccountId(partnerId) {
    const snap = await init_1.db.collection("partners").doc(partnerId).get();
    const acct = snap.get("stripeAccountId");
    if (!acct)
        throw new Error(`No stripeAccountId for partner ${partnerId}`);
    return String(acct);
}
