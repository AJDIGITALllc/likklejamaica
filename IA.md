# Information Architecture

## Key Data Entities
- **Users (Firebase Auth)** – created via web `/auth` and mobile `/(auth)/auth` forms; no Firestore profile. 【F:apps/web/src/app/auth/page.tsx†L1-L83】【F:apps/mobile/app/(auth)/auth.tsx†L1-L24】
- **Deals (`deals` collection)** – fields include `title`, `price` (stored in cents), `active`, `merchantId`, timestamps. Populated from the mobile seller form and read by the web deals page. 【F:apps/mobile/app/merchant/new.tsx†L6-L30】【F:apps/web/src/app/deals/page.tsx†L6-L38】
- **Orders (`orders` collection)** – created by `checkoutCreate`, updated by Stripe webhooks, includes payment metadata and nested `redemption` object with QR code data. No UI consumes them yet. 【F:functions/src/index.ts†L12-L148】
- **Redemption records** – nested inside `orders.redemption` to track `code`, `qrDataUrl`, `redeemed`, and redemption audit fields updated by `redemptionVerify`. 【F:functions/src/index.ts†L73-L142】
- **Bundles (`bundles` collection)** – referenced by checkout but never defined in UI, implying planned product grouping. 【F:functions/src/index.ts†L22-L35】
- **Clips / Feeds (`clips`, `feeds/{uid}/items`)** – maintained by `rebuildFeed` but not surfaced in any client. 【F:functions/src/rebuildFeed.ts†L6-L22】

## Screen ↔ Entity CRUD Coverage
| Screen / Surface | Entity | Operation | Coverage |
| --- | --- | --- | --- |
| Web `/auth` | Users | Create/Authenticate | ✅ Email & phone sign-in/up; no profile capture. |
| Web `/deals` | Deals | Read | ✅ Reads active deals; lacks pagination, filtering, or error UI. |
| Web (missing checkout) | Orders | Create | ❌ No UI to invoke `checkoutCreate` or confirm payment. |
| Web (missing wallet) | Orders / Redemption | Read | ❌ No place to display QR codes or redemption status. |
| Mobile `/(auth)/auth` | Users | Create/Authenticate | ✅ Basic email/password auth; no MFA or profile. |
| Mobile `/merchant/new` | Deals | Create | ✅ Creates active deals tied to `merchantId`; no edit/delete. |
| Mobile (missing inventory list) | Deals | Read/Update/Delete | ❌ Cannot review or manage deals after creation. |
| Mobile customer tabs | Deals | Read | ⚠️ Placeholder tutorial; does not hit Firestore. |
| Mobile checkout (missing) | Orders | Create | ❌ No payment UI calling backend. |
| Mobile chat | — | — | ⚠️ Sends to nonexistent `logChatIntent`; no data binding. 【F:apps/mobile/app/chat/ChatScreen.tsx†L1-L20】|
| Admin app | All entities | Monitor/Moderate | ❌ Placeholder Next.js starter with no data wiring. 【F:apps/admin/src/app/page.tsx†L1-L60】|

## Relationships & Navigation Gaps
- Deals created on mobile never surface in the mobile customer feed, forcing cross-device context switching. 【F:apps/mobile/app/index.tsx†L1-L14】【F:apps/web/src/app/deals/page.tsx†L6-L38】
- Orders depend on correct `price` normalization, but the seller form writes cents while checkout multiplies by 100 again, yielding mis-priced PaymentIntents. 【F:apps/mobile/app/merchant/new.tsx†L14-L21】【F:functions/src/index.ts†L22-L45】
- Redemption flows update order status, yet no customer or seller UI reacts to redemption state changes. 【F:functions/src/index.ts†L73-L142】
