# Likkle Jamaica — Build Status

## Phase Summary
- **Current phase:** MVP integration. Backend checkout and redemption flows are deployed, web/mobile shells exist, and Firebase emulators are wired up, but feature work still needs cross-surface integration and polish before pilot release.

## Implemented Features
- **Firebase Functions backend**
  - Payment intent creation with order scaffolding via `checkoutCreate` (Stripe + Firestore). 
  - Stripe webhook handling that issues QR redemption codes and updates refunds. 
  - Redemption verification endpoint for merchants.
  - Feed rebuild HTTP endpoint for targeted refreshes.
- **Web app foundation**
  - Auth screen supporting email/password and phone OTP sign-in against Firebase emulators.
  - Shared Firebase client bootstrapping for web via `@lj/core` package.
- **Mobile app foundation (Expo)**
  - Home shortcuts into auth, merchant deal creation, and chat flows.
  - Auth screen with basic credential management.
  - Merchant flow to create deals in Firestore.
  - Chat screen using GiftedChat wired to callable function stub and Firebase auth context.
- **DevOps / Tooling**
  - Firebase emulator suite configured for auth, Firestore, and functions.
  - GitHub Actions workflows prepared for Firebase deploys.

## Pending Tasks
- Implement callable `logChatIntent` (or equivalent) on Firebase Functions so the mobile chat screen no longer targets a missing backend.
- Build the actual consumer feed UI on web/mobile and connect it to Firestore/feed function output.
- Deliver checkout UI that consumes the `checkoutCreate` API and handles client secret confirmation on web/mobile.
- Finalize Stripe webhook handling for all required events (e.g., fulfillment, Connect onboarding) and add tests.
- Resolve TypeScript typing gaps (e.g., RecaptchaVerifier ref initialization) to restore clean builds.
- Replace placeholder Firebase config/env wiring and align emulator ports between web/mobile and `firebase.json`.
- Define Firestore security rules beyond the emulator-only open rules.

## Tech Debt / Fixes
- Align deal pricing units: mobile merchant flow stores cents while the checkout function multiplies by 100 again, causing 10,000× payment amounts.
- Remove duplicate `Link` import/comment stub in the Expo home screen.
- Harden Firebase client packages by externalizing secrets and documenting environment variable expectations.
- Create backend support for chat intents and persistence before releasing the GiftedChat UI.
- Tighten Stripe webhook secret management and add retry/error logging.
- Lock emulator host/port constants in one shared package to avoid drift between surfaces.

## Deployment Readiness
- **Functions:** TypeScript build + QR redemption deployed; Stripe secret + webhook secret must be present in environment at deploy time.
- **Web:** Next.js 15 Turbopack build runs but requires remaining TypeScript fixes and environment variables for Firebase to succeed.
- **Mobile:** Expo CLI setup with dependencies installed; needs backend callable coverage and environment config before testflight builds.
- **CI/CD:** Two Firebase deploy workflows exist; consolidate to a single maintained pipeline and add web/mobile build checks.
- **Environments:** Firebase emulator config checked in; document `.env` requirements for local dev and staging.

## Next 3 Development Milestones
| Milestone | Priority | Estimate | Summary |
| --- | --- | --- | --- |
| Implement chat intent callable + persistence (Firestore/Functions) and connect GiftedChat UI end-to-end | P1 | 3 days | Deliver server function, message storage, and emulator tests so chat stops calling a missing endpoint. |
| Build checkout surfaces (web + mobile) with Stripe confirmation and order tracking | P1 | 1 week | Create UI flows that call `checkoutCreate`, confirm payments, and surface QR/order status to users and merchants. |
| Harden auth + config (Recaptcha typing, shared env tooling, Firestore rules) | P2 | 4 days | Fix TypeScript blockers, centralize Firebase config, and replace open Firestore rules to prepare for pilot release. |
