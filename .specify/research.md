# research.md — Resolved clarifications (Phase 0)

1) Launch metros
- Decision: Kingston, Montego Bay, Miami, New York City.
- Rationale: Matches target diaspora hubs + local supply; balances domestic and US markets for payouts testing.
- Alternatives: Start only Jamaica cities (smaller scope) — rejected to test cross-border flows early.

2) Currency handling
- Decision: Canonical accounting currency = USD; display by locale (JMD/ USD) with real-time FX for UX. Charges in user-selected currency via Stripe where supported; platform books in USD.
- Rationale: Stripe handles multicurrency; USD reduces reconciliation complexity across countries.
- Alternatives: Canonical JMD — increases payout complexity for US transactions.

3) Merchant KYC requirements
- Decision: MVP fields: business name, business type, contact person, phone, email, country, tax id (if available), ID document (photo), proof of business address (utility bill). Optional: bank account (for Stripe Connect).
- Rationale: Minimal to satisfy fraud checks and onboarding; defer deeper KYC to later.
- Alternatives: Full identity verification provider (Jumio) — high cost for MVP.

4) Payout partner & timeline
- Decision: Stripe Connect primary for MVP (Express accounts + transfers). Wise integration planned post-pilot as a separate payout adapter.
- Rationale: Stripe provides Connect + sandbox + webhooks; simplifies immediate payouts.
- Alternatives: Start with Wise first — more integration effort and regulatory checks.

5) Refunds & disputes
- Decision: Support full refunds via Stripe; platform records refund events and marks order/ledger. Chargebacks handled via admin queue and audit logs.
- Rationale: Stripe handles chargeback resolution; keep platform flow simple.
- Alternatives: Manual refunds only — poor UX.

6) QR redemption offline
- Decision: Require online verification for MVP (merchant app must be online).
- Rationale: Simpler fraud prevention and single source of truth for redemption; offline support deferred.
- Alternatives: Signed offline tokens + sync — added complexity and replay risks.

7) Promo stacking
- Decision: No stacking by default; define explicit stacking rules per deal (merchant flag).
- Rationale: Predictable revenue math; easy to extend.
- Alternatives: Allow stacking by default — complex accounting.

8) Legal / compliance
- Decision: Obtain basic legal checklist before merchant payouts (terms, KYC consent, tax reporting placeholder). Limit payout countries to supported Stripe countries initially.
- Rationale: Reduces regulatory risk.
- Alternatives: Full legal integration per country — out of scope for MVP.

9) Analytics events spec
- Decision: Core events: deal_view, deal_click, checkout_initiated, payment_succeeded, order_issued, qr_generated, qr_redeemed, referral_claimed, merchant_kyc_submitted, merchant_kyc_verified, payout_initiated, payout_completed, refund_processed.
- Rationale: Covers acquisition → conversion → fulfillment → payouts.
- Alternatives: More granular events — add as needed.

Summary: All NEEDS CLARIFICATION items resolved for Phase 1 design.