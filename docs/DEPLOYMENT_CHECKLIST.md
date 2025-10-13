# Deployment Checklist — Likkle Jamaica

## Prerequisites
- Install **pnpm 9** and Node.js 22 to match CI runners.
- Authenticate with Firebase (`firebase login`) and Stripe CLI (`stripe login`).
- Ensure `firebase-tools` and `stripe` CLIs are available in your PATH.

## Environment Variables
Create `.env.local` files for each surface with the following keys:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=likklejamaica-299d0
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
```

- Mirror the Firebase config in `apps/mobile/app/config/constants.ts` or replace it with imports from a shared package.
- Store `FIREBASE_TOKEN` and Stripe secrets in GitHub Actions secrets for automated deploys.

## Local Emulator Workflow
1. Run `pnpm install` at the repo root.
2. In `/functions`, install deps (`pnpm install`) and build once (`pnpm run build`).
3. Start emulators: `pnpm --filter @lj/functions dev` (runs auth, Firestore, functions per `firebase.json`).
4. Launch web app: `pnpm --filter @lj/web dev` (ensure emulator ports match the web Firebase client config).
5. Launch mobile app: `pnpm --filter @lj/mobile start` and connect Expo client; confirm emulator URLs in config.
6. Use `stripe listen --forward-to localhost:5003/likklejamaica-299d0/us-central1/stripeWebhook` to forward webhook events.

## Pre-Deploy QA
- Run lint/type-check for functions, web, and mobile surfaces.
- Verify Stripe webhook handler against a successful payment + refund in emulators.
- Confirm orders written by `checkoutCreate` have correct `amount` fields and redemption codes.
- Smoke test chat callable once implemented; ensure no missing function errors in Expo logs.

## Production Deploy Steps
1. Set `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` as environment config (`firebase functions:config:set`).
2. Deploy Firestore rules/indexes and functions: `npx firebase-tools deploy --only functions,firestore` (same command GitHub Actions uses).
3. Tag the release in git and update CHANGELOG/BUILD_STATUS.
4. Monitor Firebase console logs and Stripe dashboard for failures; roll back if webhook errors spike.

## CI/CD Follow-Up
- Consolidate `.github/workflows/deploy.yml` and `firebase-deploy.yml` into a single maintained workflow.
- Add web (`pnpm --filter @lj/web build`) and mobile (`expo-doctor` or `pnpm --filter @lj/mobile lint`) checks before deploy jobs.
- Configure status badges to surface latest deploy state in README or dashboard docs.
