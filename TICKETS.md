# Actionable Tickets

## MVP Plan
1. Ship customer checkout & wallet surfaces on web to unlock purchase-to-QR loop. 【F:functions/src/index.ts†L12-L105】
2. Replace mobile tutorial tabs with deal feed + checkout to cover on-the-go buyers. 【F:apps/mobile/app/(tabs)/index.tsx†L1-L64】
3. Deliver merchant redemption scanner and pricing normalization so sellers can trust payouts. 【F:apps/mobile/app/merchant/new.tsx†L14-L29】【F:functions/src/index.ts†L22-L142】
4. Stand up an admin console to oversee approvals and refunds before scaling pilots. 【F:apps/admin/src/app/page.tsx†L1-L60】

## Backlog
- [P1][Web] Customer checkout & wallet surfaces
  - Context: Web app lacks UI to call `checkoutCreate`, confirm Stripe PaymentIntent, or display resulting QR codes for orders. See gap notes in [SITEMAP](./SITEMAP.md) and [WEBHOOK_MATRIX](./WEBHOOK_MATRIX.md).
  - Acceptance Criteria:
    - Given a signed-in user on `/checkout`, when they select an active deal and submit payment, then the app calls `/api/checkout/create`, handles client secret confirmation, and persists order status locally.
    - Given Stripe confirms the payment, when the webhook updates the order, then the customer can view a QR code and status on `/orders/[orderId]`.
    - Given an error response from the function, when checkout fails, then the user sees an inline error with retry guidance.

- [P1][Mobile] Customer deal feed & checkout
  - Context: Mobile tabs render Expo tutorial instead of Firestore deals, and there is no checkout path. Refer to [SITEMAP](./SITEMAP.md) and [IA](./IA.md).
  - Acceptance Criteria:
    - Given a signed-in customer, when they open the Home tab, then they see a Firestore-backed list of active deals with price and merchant summary.
    - Given a deal is selected, when the user taps Checkout, then the app initiates the Stripe flow (using `checkoutCreate`) and stores order metadata for later retrieval.
    - Given no deals are available, when the query returns empty, then an empty state with refresh action is shown.

- [P1][Mobile] Merchant redemption scanner
  - Context: Merchants cannot redeem QR codes even though `redemptionVerify` exists. Documented in [JOURNEYS](./JOURNEYS.md) and [WEBHOOK_MATRIX](./WEBHOOK_MATRIX.md).
  - Acceptance Criteria:
    - Given a merchant is signed in, when they open the redemption screen, then the camera scanner reads a QR code and extracts the order code.
    - Given the code is valid and unredeemed, when the app POSTs to `/api/redemption/verify`, then the merchant sees a success confirmation with order summary.
    - Given the code is invalid or already redeemed, when the API returns an error, then the merchant sees an error state with next steps.

- [P1][Functions] Normalize pricing between seller UI and checkout
  - Context: Seller form stores cents while `checkoutCreate` multiplies by 100 again, causing 100× charge. See [IA](./IA.md) and [GAP_REPORT](./GAP_REPORT.md).
  - Acceptance Criteria:
    - Given a new deal is created at $12.00, when checkout runs, then the Stripe PaymentIntent amount equals 1200 (USD cents).
    - Given legacy deals exist with cents pricing, when migration runs, then stored values are corrected or handled defensively in checkout.
    - Given invalid price input, when seller submits, then validation prevents saving malformed amounts.

- [P1][Admin] Replace starter admin shell with operational console
  - Context: Admin Next.js app is still the boilerplate and lacks dashboards/moderation. See [SITEMAP](./SITEMAP.md) and [JOURNEYS](./JOURNEYS.md).
  - Acceptance Criteria:
    - Given an admin signs in, when they load the dashboard, then they see key metrics (orders today, pending verifications) pulled from Firestore.
    - Given deals require approval, when an admin reviews a queue, then they can approve/reject with audit logging.
    - Given refunds occur, when an admin inspects an order, then refund status (`refunded`) is visible alongside transaction metadata.

- [P2][Mobile] Wire chat intent logging
  - Context: Chat screen calls undefined `logChatIntent`. See [GAP_REPORT](./GAP_REPORT.md).
  - Acceptance Criteria:
    - Given a message is sent, when the callable function succeeds, then the UI confirms delivery and logs the intent document.
    - Given the callable is missing or errors, when the user sends a message, then the UI shows an error toast instead of silently failing.
    - Given no network, when a user tries to send, then the message is queued or failure is surfaced.

- [P2][Web/Mobile] Customer support entry points
  - Context: No support or help CTA exists across clients. Refer to [JOURNEYS](./JOURNEYS.md).
  - Acceptance Criteria:
    - Given a signed-in user, when they seek help, then both web and mobile offer a Support entry linking to FAQs/contact.
    - Given a support request is submitted, when stored, then the team receives necessary metadata (userId, orderId, message).
    - Given there are no FAQs configured, when the page loads, then an informative empty state prompts contacting support.
