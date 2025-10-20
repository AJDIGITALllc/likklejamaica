import { db } from "./init";

/**
 * Look up the Stripe connected account for a partner.
 * Expects: partners/{partnerId} => { stripeAccountId: "acct_..." }
 */
export async function getStripeAccountId(partnerId: string): Promise<string> {
  const snap = await db.collection("partners").doc(partnerId).get();
  const acct = snap.get("stripeAccountId");
  if (!acct) throw new Error(`No stripeAccountId for partner ${partnerId}`);
  return String(acct);
}
