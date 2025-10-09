# data-model.md — Entities & relationships

1) User
- id (uid), name, email, phone, locale, createdAt, walletBalance (ref)
- relationships: can place Orders, own Referrals

2) Merchant
- id, ownerUserId, businessName, country, address, taxId?, status (pending/verified/rejected), kyc: {documents[], submittedAt, reviewedAt, reviewerId}, stripeAccountId?, payoutCurrency, createdAt
- relationships: owns Deals, receives Payouts

3) Deal
- id, merchantId, title, description, category, priceAmount, priceCurrency, originalPrice, inventory (qty or unlimited), startAt, endAt, terms, images[], isBundle (bool), bundleItems[] (dealId, quantity)
- validation: priceAmount >= 0, startAt < endAt

4) Bundle
- id, merchantId, name, items: [{dealId, qty}], bundlePrice, currency

5) Order
- id, userId, merchantId, items: [{dealId, qty, unitPrice}], totalAmount, currency, status (created → paid → issued → redeemed → refunded → disputed), paymentIntentId, qrTokenId, createdAt, paidAt, redeemedAt
- transitions: created -> paid (on Stripe success) -> issued (QR generated) -> redeemed (merchant redemption) ...

6) QRToken
- id, orderId, token (signed string), ttlSeconds, issuedAt, consumedAt, consumedBy (merchantId), status (active/consumed/expired)

7) Wallet & LedgerEntry
- walletId, userId, balance (currency), ledgerEntries: [{type: credit/debit, amount, source (referral, refund, payout), createdAt, meta}]

8) Referral
- id, referrerUserId, code, referredUserId?, status (pending/credited), rewardAmount, rewardedAt, rules (first_redemption_only)

9) Review
- id, orderId, userId, merchantId, rating, text, createdAt

10) Event (analytics)
- id, name, properties, userId?, createdAt

11) Payout
- id, merchantId, amount, currency, feeAmount, status (pending/queued/sent/failed), stripeTransferId?, createdAt, processedAt, periodStart, periodEnd

12) AuditLog
- id, actorId, action, targetType, targetId, payload, createdAt

Indexes & patterns
- Deals: index by location, category, startAt, endAt for feed queries.
- Orders: index by merchantId + status for redemption workflows.
- Payouts: index by merchantId + status.

Security/validation rules summary
- Only merchant.owner can create/update their deals.
- Order write only from payment webhook (server-side).
- QR consumption only allowed by verified merchant role and must validate token server-side.