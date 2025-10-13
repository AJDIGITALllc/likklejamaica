# Next Phase Plan — Likkle Jamaica

## Sprint Goal (Next 2 Weeks)
Establish end-to-end MVP flows for chat assistance and checkout so testers can discover a deal, pay, and redeem using a single Firebase project across web and mobile.

## Sprint Backlog
| Task | Priority | Estimate | Notes |
| --- | --- | --- | --- |
| Ship `logChatIntent` callable + chat transcript persistence | P1 | 3 days | Implement callable in Functions, write emulator tests, and hydrate GiftedChat with stored history. |
| Build shared feed service + web/mobile UI list | P1 | 4 days | Create Firestore queries/hooks, render feed cards, and wire `rebuildFeed` trigger for admins. |
| Implement checkout client flow (web + Expo) | P1 | 5 days | Add Stripe Elements/Expo confirmPayment, surface QR redemption details, and update order status polling. |
| Normalize pricing + currency handling | P1 | 1 day | Use consistent cents-based schema and update checkout calculation to prevent overcharges. |
| Harden auth UX + Recaptcha typing | P2 | 2 days | Fix TypeScript `RecaptchaVerifier` typing, add loading states, and document emulator login presets. |
| Consolidate Firebase deploy workflow | P2 | 1 day | Remove duplicate GitHub Actions, add lint/build steps for web + mobile. |

## Cross-Surface Integration
- **Shared config:** Extract Firebase emulator/production endpoints into a common package consumed by web, mobile, and functions.
- **Order lifecycle:** Emit Firestore events (e.g., `orders` updates) on webhook success and subscribe from clients for realtime status.
- **Testing:** Add stripe-cli webhook replay scripts and Expo/Next e2e smoke tests targeting emulators.

## Definition of Done
- Mobile and web can send chat messages and receive stored replies without errors.
- Checkout completes in emulator mode with QR code surfaced to user and redemption verified.
- CI runs lint + type-check + function build before deploying to Firebase.

## Risks & Mitigations
- **Stripe secrets drift:** Store webhook/secret keys in `.env.local` templates and GitHub secrets; add validation script in CI.
- **Firestore cost growth:** Implement pagination/limits on feed queries and add indexes during backlog tasks.
- **Auth friction:** Provide pre-configured emulator accounts and document phone auth setup to speed QA.
