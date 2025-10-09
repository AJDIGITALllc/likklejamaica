# Likkle Jamaica — Clarifications & Assumptions

Open questions
- Launch metros: confirm initial pilot cities (assume: Kingston, Montego Bay, Miami, NYC).
- Currency handling: base currency JMD vs display/local conversion for USD — who bears FX/display rules?
- Merchant KYC requirements: which documents/fields are mandatory at launch?
- Payout partner: Stripe Connect primary; confirm timeline for Wise/JAM-DEX integration.
- Refunds & disputes: policy and flow for partial/full refunds and chargeback handling.
- QR redemption offline: support for offline merchant scanning or must be online?
- Promo stacking: can vouchers/shop discounts stack with bundle purchases?
- Legal/compliance: any specific Jamaican fintech/reg requirements to consider?
- Analytics events spec: required event list and key properties (for Mixpanel).

Assumptions
- Pilot markets: Kingston, Montego Bay, Miami, NYC.
- Authentication: Firebase Auth (email + phone OTP).
- Primary payouts via Stripe Connect; Wise as later partner — funds flow via platform with hold period.
- Firestore is the canonical datastore; Cloud Functions handle webhooks, QR validation, payouts.
- Secrets live in env files / secrets manager (no repo secrets).
- English only at MVP.
- QR redemption requires online verification (to simplify fraud mitigations).