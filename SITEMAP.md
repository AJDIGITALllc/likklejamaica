# Role-based Sitemap

## Web
| Role | Path / Surface | Purpose | Status |
| --- | --- | --- | --- |
| Visitor | `/` (Home placeholder) | Static landing stub with no nav or content. | Exists (placeholder only). |
| Visitor, Customer | `/auth` | Email/password + phone OTP auth form. | Exists. |
| Visitor, Customer | `/deals` | Lists active deals with title and price. | Exists (read-only). |
| Customer | _Checkout flow_ | Trigger checkoutCreate and collect payment. | Missing. |
| Customer | _Orders / QR wallet_ | View QR codes generated after payment. | Missing. |
| Customer | _Support contact_ | Contact/help surface. | Missing. |
| Seller | _Merchant onboarding & dashboard_ | KYC, deal management, redemption stats. | Missing. |
| Admin | _Admin console_ | Moderation, payouts, analytics. | Missing (admin app is boilerplate). |

## Mobile (Expo)
| Role | Route | Purpose | Status |
| --- | --- | --- | --- |
| Visitor | `/` | Landing stub with links to auth and merchant deal creation. | Exists (placeholder). |
| Visitor, Customer | `/(auth)/auth` | Email/password auth. | Exists. |
| Customer | `/(tabs)/index` | Starter home tutorial (not business content). | Exists (irrelevant). |
| Customer | `/(tabs)/explore` | Starter placeholder. | Exists (irrelevant). |
| Customer | `/chat/ChatScreen` | GiftedChat UI sending to missing `logChatIntent` function. | Exists (backend missing). |
| Customer | _Deal feed_ | Browse deals, view detail. | Missing. |
| Customer | _Checkout & payment_ | Invoke Stripe, handle client secret, confirm order. | Missing. |
| Customer | _Order history / QR wallet_ | Show QR redemption state. | Missing. |
| Customer | _Support_ | Contact options. | Missing. |
| Seller | `/merchant/new` | Create deal (title, price). | Exists. |
| Seller | _KYC onboarding_ | Collect documents and business info. | Missing. |
| Seller | _Deal list & edits_ | Manage live/expired deals. | Missing. |
| Seller | _Orders/redemptions dashboard_ | Monitor redemption and status. | Missing. |
| Seller | _Payout setup & history_ | Connect Stripe, view payouts. | Missing. |
| Admin | _Native admin tooling_ | None provided in mobile app. | Missing. |
