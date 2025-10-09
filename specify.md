/specify
name: Likkle Jamaica
summary: Jamaica-focused deals marketplace with verified authenticity, QR redemption, and cross-border payouts.
project_type: Firebase + Expo React Native + Next.js monorepo
scope:
  - Consumer app: geo feed, categories, checkout, wallet & referrals, orders with QR
  - Merchant dashboard: KYC, deal CRUD, analytics, payout requests
  - Admin console: verification queue, moderation, payouts, fraud flags
  - Payments: Stripe Connect; Wise/JAM-DEX placeholder
acceptance_criteria:
  - Buy→QR→redeem works in pilot metros (Kingston, Mobay, Miami, NYC)
  - Merchant can create deal and see redemptions & net
  - Admin verifies merchants and executes payouts
  - Referral credit applies on first successful redemption
  - Bundles purchasable with a single QR set
tech_stack:
  - Expo + Next.js; Firebase Auth/Firestore/Functions/Storage
  - Stripe Connect, Algolia, Twilio WhatsApp, Mixpanel
non_functional:
  - p75 feed < 1.5s; checkout < 4s
  - Firestore rules least-privilege; KYC for merchants
  - 99.5% uptime target
artifacts:
  - Monorepo structure (apps/, packages/, functions/)
  - Firestore schema + indexes
  - API endpoints list
  - UI kit tokens with Jamaican palette
milestones:
  - M1: Auth + merchant KYC + deal CRUD
  - M2: Checkout + webhook + QR redemption
  - M3: Payout eligibility + transfer stub
  - M4: Referrals + basic events + Algolia search
risks:
  - Cross-border payouts, fraud, supply density
/endspecify
