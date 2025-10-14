# Likkle Jamaica Build Status

_Last updated: 2025-10-14 12:19 UTC_

## Current Branch Snapshot
- **Branch:** `work`
- **Latest commit:** `02e4195` – "feat(chat): add GiftedChat screen + link from home" (merged Oct 13 2025) introducing the Expo chat screen stub and navigation link from the home view.

## Progress by Surface Area

### Consumer Mobile App (`apps/mobile`)
- ✅ Firebase auth emulator wiring with email/password flows (`/(auth)/auth.tsx`).
- ✅ Basic merchant deal creation form writing to `deals` collection (`/merchant/new.tsx`).
- ✅ GiftedChat screen that logs intents through callable function (`/chat/ChatScreen.tsx`).
- ⚠️ Home screen is still a simple developer menu, not production UX (`app/index.tsx`).
- ❌ No geo feed, deal discovery, checkout, wallet, referrals, or order history screens yet.
- ❌ No QR redemption flow or deep linking.

### Consumer Web App (`apps/web`)
- ✅ Firestore-backed `/deals` page listing active deals.
- ✅ Auth playground covering email/password and phone OTP flows against emulator.
- ⚠️ Landing page (`page.tsx`) is still placeholder copy.
- ❌ No checkout UI, order confirmation, QR display, profile, or referral experiences.

### Merchant/Admin Web Apps
- ⚠️ Merchant dashboard folder exists only as boilerplate (no custom routes/components yet).
- ❌ Admin Next.js app remains the default template with no verification/payout tooling.

### Firebase Backend (`functions/src`)
- ✅ Cloud Function endpoints for checkout intent creation, Stripe webhook handling, redemption verification, and feed rebuild stub.
- ⚠️ Stripe integration still uses placeholder secrets/environment; no Guardrails (auth/validation) around HTTP endpoints.
- ⚠️ `rebuildFeed` references `clips` data that is not yet produced by any app surface.
- ❌ No Wise/JAM-DEX payout logic, fraud scoring, or notification hooks yet.

### Shared Packages (`packages/*`)
- ✅ `@lj/core` exposes Firebase app bootstrap for web clients.
- ✅ `@lj/ui` centralizes color tokens for the Jamaican palette.
- ⚠️ No shared types/models; need consolidation of Firestore schemas.

### Firebase Config
- Firestore security rules are open (`allow read, write: if true`) for emulator only – production lockdown outstanding.
- Indexes defined for deals, orders, merchants collections but corresponding queries not yet implemented across apps.

## What Remains for Dev Completion
- Build full consumer journey: geo feed, category filters, deal detail, checkout w/ Stripe client integration, wallet/referrals, QR redemption scanner and order history.
- Implement merchant dashboard for onboarding/KYC, deal CRUD management, redemption analytics, and payout requests.
- Create admin console for verification queues, moderation, fraud review, and payout execution.
- Harden backend: auth middleware for HTTPS functions, payout pipelines (Stripe Connect + Wise/JAM-DEX placeholders), webhook secret storage, metrics/logging.
- Finalize Firestore security rules and data modeling (deals, bundles, orders, merchants, feeds, referrals).
- Integrate Algolia search, Twilio WhatsApp notifications, and Mixpanel analytics per spec.
- Build referral credit application logic and UI surfaces (consumer + merchant reporting).
- Add bundle purchasing + QR sets and redemption validation tooling.
- Polish UI/UX using shared design tokens across web/mobile, add navigation shells and theming.

## Last Meaningful Change
- Merge commit `02e4195` (Oct 13 2025): brought in chat prototype by adding a GiftedChat screen and linking it from the mobile home menu. No subsequent feature work has landed since that merge.

## Suggested Next Steps
1. Replace placeholder home/landing screens with navigation scaffolding that reflects planned flows.
2. Flesh out deal discovery (Firestore queries, Algolia integration) and checkout front-end to align with backend endpoints.
3. Stand up merchant/admin web apps with authentication gates and basic dashboard pages.
4. Lock down Firebase security rules and wire CI checks for lint/tests.
5. Document environment variables/secrets required for Stripe + Firebase deployment.
