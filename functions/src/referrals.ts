import { db, admin, functions } from "./init";

const now = () => admin.firestore.FieldValue.serverTimestamp();

/**
 * Generate referral code for user
 */
export const generateReferralCode = functions.https.onCall(async (data, ctx) => {
  const uid = ctx.auth?.uid;
  if (!uid) throw new functions.https.HttpsError("unauthenticated", "Login required");

  // Check if user already has a code
  const existing = await db.collection("referral_codes").where("uid", "==", uid).limit(1).get();
  if (!existing.empty) {
    return { code: existing.docs[0].id };
  }

  // Generate unique code
  const code = generateCode();
  await db.collection("referral_codes").doc(code).set({
    uid,
    createdAt: now(),
    uses: 0,
  });

  return { code };
});

/**
 * Apply referral code when new user signs up
 */
export const applyReferralCode = functions.https.onCall(async (data, ctx) => {
  const uid = ctx.auth?.uid;
  const { code } = data || {};
  
  if (!uid) throw new functions.https.HttpsError("unauthenticated", "Login required");
  if (!code) throw new functions.https.HttpsError("invalid-argument", "Referral code required");

  // Check if user already used a referral
  const userRef = db.collection("users").doc(uid);
  const user = await userRef.get();
  if (user.data()?.referredBy) {
    throw new functions.https.HttpsError("already-exists", "Already used a referral code");
  }

  // Get referral code
  const codeRef = db.collection("referral_codes").doc(code);
  const codeDoc = await codeRef.get();
  if (!codeDoc.exists) {
    throw new functions.https.HttpsError("not-found", "Invalid referral code");
  }

  const referrerId = codeDoc.data()!.uid;
  if (referrerId === uid) {
    throw new functions.https.HttpsError("invalid-argument", "Cannot use your own referral code");
  }

  const referrerBonus = 500; // $5.00
  const refereeBonus = 500; // $5.00

  await db.runTransaction(async (trx) => {
    // Award bonus to referrer
    const referrerWallet = db.collection("wallets").doc(referrerId);
    trx.set(referrerWallet, {
      balanceCents: admin.firestore.FieldValue.increment(referrerBonus),
    }, { merge: true });

    // Award bonus to new user
    const refereeWallet = db.collection("wallets").doc(uid);
    trx.set(refereeWallet, {
      balanceCents: admin.firestore.FieldValue.increment(refereeBonus),
    }, { merge: true });

    // Update referral code usage
    trx.update(codeRef, {
      uses: admin.firestore.FieldValue.increment(1),
    });

    // Record referral
    const referralRef = db.collection("referrals").doc();
    trx.set(referralRef, {
      referrerId,
      refereeId: uid,
      code,
      referrerBonus,
      refereeBonus,
      createdAt: now(),
    });

    // Mark user as referred
    trx.set(userRef, {
      referredBy: referrerId,
      referralCode: code,
    }, { merge: true });

    // Create transaction records
    const refTx = db.collection("wallet_tx").doc();
    trx.set(refTx, {
      type: "referral_earned",
      uid: referrerId,
      amountCents: referrerBonus,
      reason: "Friend signed up with your code!",
      refereeId: uid,
      createdAt: now(),
    });

    const reeTx = db.collection("wallet_tx").doc();
    trx.set(reeTx, {
      type: "referral_bonus",
      uid,
      amountCents: refereeBonus,
      reason: "Welcome bonus for using referral code!",
      referrerId,
      createdAt: now(),
    });
  });

  return { success: true, earned: refereeBonus };
});

/**
 * Get referral stats for user
 */
export const getReferralStats = functions.https.onCall(async (data, ctx) => {
  const uid = ctx.auth?.uid;
  if (!uid) throw new functions.https.HttpsError("unauthenticated", "Login required");

  const referrals = await db.collection("referrals").where("referrerId", "==", uid).get();
  const totalEarned = referrals.docs.reduce((sum, doc) => sum + (doc.data().referrerBonus || 0), 0);

  return {
    totalReferrals: referrals.size,
    totalEarnedCents: totalEarned,
    referrals: referrals.docs.map(d => ({
      refereeId: d.data().refereeId,
      earnedCents: d.data().referrerBonus,
      date: d.data().createdAt,
    })),
  };
});

function generateCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}
