# Likkle Jamaica — Task Breakdown (by milestone)

M0 — Prep
- Initialize pnpm monorepo, workspace packages, linting, prettierrc.
- Create Firebase project + set up emulator suite.
- Seed Stripe Connect test account and webhooks.

M1 — Auth + KYC + Deal CRUD
- Implement Firebase Auth flows (email + phone OTP).
- Merchant onboarding UI (expo + next) + upload to Firebase Storage.
- KYC fields + document upload backend: store metadata in merchants collection.
- Merchant dashboard: create/update/delete deals with validations.
- Firestore schema doc + base indexes.
- Write Firestore security rules for least privilege.

M2 — Checkout + Webhooks + QR
- Consumer deal listing UI + checkout flow (Stripe PaymentIntent).
- Order model + wallet/credits ledger.
- Cloud Function: Stripe webhook handler to create confirmed orders.
- QR generation: signed token per order (short TTL), QR image + PDF export.
- Merchant redemption UI: scan QR → verify order → mark redeemed → create payout-eligible record.
- E2E test: purchase → generate QR → redeem.

M3 — Payouts
- Payout eligibility job (cloud function cron): computes merchant balance, holds & fees.
- Admin payout UI: review & trigger Stripe Connect transfers (or stub).
- Merchant net & payout history UI.
- Audit logs for payouts.

M4 — Referrals + Search + Analytics
- Referral link generation & credit calculation on first redemption.
- Algolia indexing pipeline for deals, update on deal changes.
- Mixpanel event tracking + key event definitions.
- Bundles: purchase multiple deals as one order, QR covers bundle items.

Cross-cutting
- Implement logging/alerts (Sentry).
- CI: unit + integration tests; deploy previews.
- Monitoring: Firestore usage, costs.