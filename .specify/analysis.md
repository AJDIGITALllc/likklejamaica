# Risks, Impact, Mitigations

1) Cross-border payouts & FX
- Impact: delays, fees, regulatory friction.
- Mitigation: start with Stripe Connect payouts to one currency; surface net to merchant in local currency; integrate Wise after pilot. Include hold periods.

2) Fraud & fake redemptions
- Impact: revenue loss.
- Mitigation: require online verification for QR redemption, redemption rate limits, geo-checks, merchant PIN, admin fraud queue, manual review thresholds.

3) Supply density in pilot cities
- Impact: poor user experience due to few deals.
- Mitigation: onboarding promo for merchants, import seed deals, run outreach campaigns before consumer launch.

4) Cost & Firestore scaling
- Impact: unexpected run costs.
- Mitigation: model read/write costs per feature, use aggregation documents, paginate feeds, limit realtime listeners.

5) SMS/WhatsApp costs for OTP/notifications
- Impact: high operational cost at scale.
- Mitigation: prioritize email + Firebase Auth; use SMS/WhatsApp for verification only; evaluate transactional provider pricing.

6) Legal/regulatory
- Impact: holds/constraints at country level.
- Mitigation: get basic legal signoff on payouts & KYC; limit payout countries until compliance confirmed.
```// filepath: c:\Users\tyron.AUDIOJONES\OneDrive\Documents\AJDIGITAL\DEV\MY APPS\LikkleJamaica\.specify\analysis.md
# Risks, Impact, Mitigations

1) Cross-border payouts & FX
- Impact: delays, fees, regulatory friction.
- Mitigation: start with Stripe Connect payouts to one currency; surface net to merchant in local currency; integrate Wise after pilot. Include hold periods.

2) Fraud & fake redemptions
- Impact: revenue loss.
- Mitigation: require online verification for QR redemption, redemption rate limits, geo-checks, merchant PIN, admin fraud queue, manual review thresholds.

3) Supply density in pilot cities
- Impact: poor user experience due to few deals.
- Mitigation: onboarding promo for merchants, import seed deals, run outreach campaigns before consumer launch.

4) Cost & Firestore scaling
- Impact: unexpected run costs.
- Mitigation: model read/write costs per feature, use aggregation documents, paginate feeds, limit realtime listeners.

5) SMS/WhatsApp costs for OTP/notifications
- Impact: high operational cost at scale.
- Mitigation: prioritize email + Firebase Auth; use SMS/WhatsApp for verification only; evaluate transactional provider pricing.

6) Legal/regulatory
- Impact: holds/constraints at country level.
- Mitigation: get basic legal signoff on payouts & KYC; limit payout countries until compliance confirmed.