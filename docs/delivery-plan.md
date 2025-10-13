# Likkle Jamaica Delivery Plan

## Objectives
- Deliver a lovable pilot that validates deal discovery, purchase, and redemption flows across web and mobile.
- Equip merchants and admins with the tooling required for onboarding, moderation, and payouts.
- Establish quality, analytics, and compliance foundations to iterate safely.

## Workstream Roadmap

### 1. Consumer Web Experience (Next.js)
**Goal:** Replace placeholders with the geo-targeted discovery and purchase flows outlined in the spec.

| Phase | Focus | Key Tasks |
| --- | --- | --- |
| Sprint 1 | Landing & Navigation | Build branded landing page, category navigation, and feature highlights. Implement Firebase-hosted CMS for hero content. |
| Sprint 2 | Deal Feed | Implement geo-aware feed with filtering, sorting, and deal detail modals. Integrate Algolia for search-as-you-type. |
| Sprint 3 | Checkout & Wallet | Add cart/checkout UI leveraging Stripe Checkout. Surface referral wallet balance and redemption history. |
| Sprint 4 | Post-Purchase | Render order history with QR codes, redemption instructions, and support links. Hook into Mixpanel events. |

**Dependencies:** Stripe integration, Firestore deal schema, Mixpanel instrumentation.

### 2. Mobile App (Expo / React Native)
**Goal:** Give consumers parity with web while keeping merchant flows optimized for on-the-go usage.

- Implement tabbed navigation (Discover, Wallet, Orders, Profile).
- Reuse Algolia-powered feed components tailored for mobile cards.
- Embed QR code scanner for redemption confirmations.
- Expand merchant area with analytics snapshots and deal performance charts.
- Add offline caching for deal browsing using React Query + AsyncStorage.

**Validation:** User walkthroughs in Kingston and Miami pilot groups.

### 3. Merchant Dashboard Enhancements
**Goal:** Move beyond simple deal creation to full lifecycle management.

- KYC Workflow: Collect business documents, store in Firebase Storage, trigger admin review queue.
- Deal Management: Draft/publish states, bulk editing, schedule-based activation.
- Analytics: Revenue, redemption, and referral metrics using Firestore aggregations + scheduled Cloud Functions.
- Payout Requests: Initiate Stripe Connect or Wise payouts, track status, show ledger view.

**Dependencies:** Admin verification tooling, payments integration, Firestore security rules.

### 4. Admin Console Build-Out (Next.js)
**Goal:** Equip internal team with moderation, verification, and payout controls.

- Authentication & Roles: Gate admin app behind Firebase custom claims; enforce least-privilege rules.
- Merchant Verification Queue: Surface KYC submissions with approval/denial actions and audit logging.
- Deal Moderation: Review flagged deals (automated or user-reported) with state transitions and notes.
- Payout Oversight: Dashboard of pending payouts, risk flags, and transfer logs.
- Reporting: Exportable CSV summaries, Mixpanel funnels, and anomaly alerts.

### 5. Backend & Infrastructure
**Goal:** Harden Firebase + Functions architecture for production readiness.

- Firestore Rules: Implement role-based access aligned with consumer/merchant/admin flows.
- Cloud Functions: Payment webhooks, redemption validation, referral crediting, fraud monitoring.
- Scheduled Jobs: Daily settlement summaries, expired deal cleanup, notification dispatch.
- Environment Management: `.env.example`, emulator parity scripts, staged deployments via Firebase Hosting & Functions.
- Observability: Integrate Firebase Monitoring, set up Sentry for frontends, centralize alerts.

### 6. Payments & Financial Operations
**Goal:** Enable compliant, traceable money movement.

- Stripe Connect onboarding for merchants with Jamaican banking support.
- Implement voucher/bundle logic and single-QR multi-redemption tracking.
- Placeholder for Wise/JAM-DEX payout flows with clear toggles per region.
- Automated reconciliation between Stripe events and Firestore ledgers.
- Financial reporting dashboards for GMV, net revenue, and outstanding liabilities.

### 7. Data, Analytics, and Growth
**Goal:** Instrument key funnels and activate referral levers.

- Mixpanel event taxonomy covering browse, purchase, redeem, referral invite, payout.
- Firebase Remote Config for experiment toggles (e.g., featured deals, referral prompts).
- Referral system: invite codes, credit application, fraud guardrails.
- Email & Push Automations: Welcome, expiring deal reminders, post-redemption surveys.

### 8. Quality Assurance & Operations
**Goal:** Maintain reliability and compliance while scaling.

- Automated Testing: Unit (Jest), integration (React Testing Library), end-to-end (Playwright/Detox).
- CI/CD: GitHub Actions for lint/test/build, deployment gates requiring approvals.
- Security & Compliance: Pen-test checklist, data retention policies, audit logging.
- Support Playbook: Notion/Intercom integration, escalation workflows, FAQ content.

## Timeline Assumptions
- Bi-weekly sprints with dual-track discovery (research/design) feeding development.
- Prioritize admin & payments before scaling consumer marketing to ensure operational readiness.
- Conduct pilot launch after completing Sprints 1–3 and Admin Phase 1, followed by iterative enhancements.

## Next Immediate Steps
1. Confirm MVP scope with stakeholders and lock milestone KPIs.
2. Stand up design system components aligned with `@lj/ui` tokens for reuse across web/mobile.
3. Draft detailed technical specs for checkout, KYC, and admin moderation flows.
4. Establish baseline automated tests and CI pipeline to safeguard upcoming work.

