# Likkle Jamaica — Implementation Plan (MVP)

High-level timeline (weeks)
- M0 — Prep (1 week): repo, monorepo tooling, CI, env patterns, Firebase project + Stripe sandbox.
- M1 — Auth + Merchant KYC + Deal CRUD (3–4 weeks)
  - Deliverables: Firebase Auth, merchant KYC UI + storages, merchant dashboard CRUD, Firestore schema, basic rules.
  - Acceptance: merchant can register, submit KYC, create deals.
- M2 — Checkout + Webhook + QR Redemption (3–4 weeks)
  - Deliverables: consumer checkout (Stripe), order objects, Cloud Function webhooks, QR generation + merchant redemption UI.
  - Acceptance: buy→QR→redeem flow working end-to-end in staging.
- M3 — Payout Eligibility + Transfer Stub (2–3 weeks)
  - Deliverables: payout eligibility rules, merchant payouts dashboard, stubbed transfers (Stripe Connect transfer simulation).
  - Acceptance: admin can trigger payouts; merchant shows net after fees.
- M4 — Referrals + Events + Algolia Search (2–3 weeks)
  - Deliverables: referral credit logic, Mixpanel events, Algolia indexing and search UI, bundle purchase support.
  - Acceptance: referrals apply on first redemption; search latency acceptable.

Parallel tasks
- Firestore rules & security reviews (ongoing).
- CI + E2E tests (add as features complete).
- Admin console and fraud detection heuristics (start M2, continue).

Milestones & dependencies
- Stripe Connect sandbox before M2.
- Algolia indexing when M4 begins (requires stable deal schema).
- KYC validation rules defined prior to M1 sign-off.## Linked Docs
- [docs/BUILD_STATUS.md](../docs/BUILD_STATUS.md)
- [docs/DEPLOYMENT_CHECKLIST.md](../docs/DEPLOYMENT_CHECKLIST.md)
- [docs/NEXT_PHASE_PLAN.md](../docs/NEXT_PHASE_PLAN.md)
## Linked Docs
- [docs/BUILD_STATUS.md](../docs/BUILD_STATUS.md)
- [docs/DEPLOYMENT_CHECKLIST.md](../docs/DEPLOYMENT_CHECKLIST.md)
- [docs/NEXT_PHASE_PLAN.md](../docs/NEXT_PHASE_PLAN.md)
