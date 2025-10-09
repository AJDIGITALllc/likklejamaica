# quickstart.md — dev quickstart (MVP)

Prereqs
- Node 18+, pnpm, Firebase CLI, Expo CLI, Docker (optional for emulators)
- Stripe account (test) and webhook secret
- Google account for Firebase

Steps (repo root)
1. Install
   pnpm install

2. Setup env
   - Copy .env.example → .env.local in each app and functions
   - Fill FIREBASE_PROJECT, STRIPE_SECRET, STRIPE_WEBHOOK_SECRET, NEXT_PUBLIC_STRIPE_KEY, EXPO_* keys

3. Start Firebase emulators
   firebase emulators:start --only auth,firestore,functions --project=likkle-jamaica-local

4. Run functions (watch)
   pnpm --filter functions dev

5. Run web
   pnpm --filter web dev

6. Run mobile (Expo)
   pnpm --filter mobile start

7. Subscribe Stripe webhook in test:
   stripe listen --forward-to localhost:5001/<project>/us-central1/stripeWebhook

8. Run E2E (when implemented)
   pnpm test:e2e

Notes
- Keep secrets out of repo; use emulator for local dev; use Stripe test keys.