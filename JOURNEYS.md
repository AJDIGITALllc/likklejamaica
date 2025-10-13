# Journey Maps

## Customer: Sign up → Browse → Checkout → QR Redemption → Support
| Step | Goal | UI Surface | Data Read/Write | Events & Integrations | Error Handling |
| --- | --- | --- | --- | --- | --- |
| Sign up | Create an account to access deals. | Web `/auth` email/OTP form; Mobile `/(auth)/auth` email form. 【F:apps/web/src/app/auth/page.tsx†L1-L83】【F:apps/mobile/app/(auth)/auth.tsx†L1-L24】 | Firebase Auth create/sign-in; no Firestore profile. | None beyond Firebase Auth SDK. | Inline error strings rendered under inputs; no global toasts. 【F:apps/web/src/app/auth/page.tsx†L30-L79】【F:apps/mobile/app/(auth)/auth.tsx†L11-L22】 |
| Browse | Discover available deals. | Web `/deals` list; no mobile equivalent (tabs are template). 【F:apps/web/src/app/deals/page.tsx†L6-L38】【F:apps/mobile/app/(tabs)/index.tsx†L1-L64】 | Reads `deals` collection filtered by `active`. | Firestore client query. | Loading and empty states provided; no retry or error path. 【F:apps/web/src/app/deals/page.tsx†L12-L38】 |
| Checkout | Pay for a deal and create order. | **Missing** on both web & mobile; would need UI to call `/api/checkout/create`. | Intended to read deal/bundle, create `orders`, initiate Stripe PaymentIntent. 【F:functions/src/index.ts†L12-L55】 | Stripe PaymentIntent via `checkoutCreate`. | Backend returns JSON errors, but no client surface to display them. |
| QR Redemption | Access QR code after payment for in-store redemption. | **Missing** customer wallet screen; QR stored in `orders.redemption`. | Order document updated to `status: paid` with `redemption` payload after webhook. 【F:functions/src/index.ts†L73-L105】 | Stripe webhook + QRCode generation. | No UI; redemption errors handled only in API. |
| Support | Resolve purchase issues. | **Missing** support/help UI across web & mobile. | Would require read/write to support tickets; not implemented. | None. | None. |

## Seller: Onboard (KYC) → Create Deal → Orders/Redemptions → Payouts
| Step | Goal | UI Surface | Data Read/Write | Events & Integrations | Error Handling |
| --- | --- | --- | --- | --- | --- |
| Onboard (KYC) | Verify merchant identity. | **Missing** across web/mobile; no forms or document upload. | Would write merchant profile / Stripe Connect accounts (not present). | None implemented. | None. |
| Create Deal | Publish an offer. | Mobile `/merchant/new` simple form; no web dashboard. 【F:apps/mobile/app/merchant/new.tsx†L6-L30】 | Writes to `deals` with price (cents), merchantId, timestamps. | Firestore `addDoc`; relies on Firebase Auth current user. | Displays success or error string via `msg` state; no validation. 【F:apps/mobile/app/merchant/new.tsx†L11-L29】 |
| Orders / Redemptions | Track purchases and redemptions. | **Missing** seller view; would read `orders` filtered by merchantId/redemption state. | Backend updates `orders` via webhook/redemption API. 【F:functions/src/index.ts†L73-L148】 | Stripe webhook, Redemption verify HTTP function. | API returns JSON errors, but no UI to show them. |
| Payouts | Review balance and trigger payouts. | **Missing**; no integration with Stripe Connect UI. | Would read aggregated order data; not present. | None. | None. |

## Admin: Dashboards → Moderation → Refunds → Analytics
| Step | Goal | UI Surface | Data Read/Write | Events & Integrations | Error Handling |
| --- | --- | --- | --- | --- | --- |
| Dashboards | Monitor platform health. | Admin Next.js app is default starter with no data. 【F:apps/admin/src/app/page.tsx†L1-L60】 | None wired. | None. | None. |
| Moderation | Approve merchants/deals. | **Missing** UI; no queues. | Would interact with `deals`, `merchants`; absent. | None. | None. |
| Refunds | Process and track refunds. | No UI; only webhook flips order status to `refunded`. 【F:functions/src/index.ts†L96-L103】 | `orders` updates via Stripe `charge.refunded`. | Stripe webhook consumer. | No client surfaces to alert admin/customer. |
| Analytics | Review performance metrics. | **Missing**; no charts or exports. | Would aggregate across orders/deals. | None. | None. |
