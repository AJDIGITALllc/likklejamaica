# MVP Acceptance Checklist

Functional
- [ ] Merchant registration + KYC: merchants can submit KYC and status tracked.
- [ ] Deal CRUD: merchant can create/edit/delete deals; changes reflect in consumer feed.
- [ ] Purchase flow: user can checkout with card and get an order + QR.
- [ ] Redeem flow: merchant scans QR and redemption is validated → order marked redeemed.
- [ ] Referral credit: referrer receives credit only after first successful redemption.
- [ ] Bundles: user can buy a bundle; single QR redeems multiple items.
- [ ] Admin flows: admin can verify merchant, view disputes, trigger payout stubs.

Non-functional / Ops
- [ ] p75 feed < 1.5s (measured in staging with representative dataset).
- [ ] Checkout < 4s on mobile 4G (measure PaymentIntent init + UI).
- [ ] Firestore rules enforce least privilege (security review passed).
- [ ] Secrets not checked into repo; CI uses secret manager.
- [ ] Monitoring & error reporting configured (Sentry + logs).

Tests
- [ ] E2E test: buy→QR→redeem in staging per pilot city.
- [ ] Unit tests for payout eligibility logic.
- [ ] Integration tests for Stripe webhooks.