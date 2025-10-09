# Likkle Jamaica — Spec & Build Doc (Spec‑Kit Ready)

A vertical Groupon-style marketplace for authentic Jamaican deals across Jamaica and diaspora hubs. Mobile-first. Firebase + Expo/Next.js stack. This document is structured to be plug‑and‑play for GitHub Spec‑Kit and handoff to engineering.

---

## Firebase Configuration Example

When including Firebase initialization in this project, always **use placeholder keys** and keep real credentials private. Example snippet for documentation purposes only:

```js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
```

Store actual values in your `.env.local` file, not in public repositories.

---

## 0) Brand + Identity

- **Product name:** Likkle Jamaica
- **Tone:** Bold, quirky, trustworthy, culturally authentic
- **Primary palette:**
  - Green `#007847`
  - Yellow `#FED100`
  - Black `#000000`
  - White `#FFFFFF`
  - Accent Red `#D32F2F`
- **Usage:**
  - Buttons: Green `#007847` (hover `#006400`)
  - Banners/Badges: Yellow `#FED100` on black text
  - Nav: Black `#000000` with white text
  - Alerts/limited: Red `#D32F2F`
- **Logo (Ideogram prompt):**
  > bold quirky **Caribbean-style logo design** for **“Likkle Jamaica”**, featuring a lively **hand-painted street-sign aesthetic** inspired by **Jamaican dancehall posters** and **market art**. Use **bold lettering**, slightly imperfect brush texture, and playful rhythm in composition. Color palette Green `#007847`, Yellow `#FED100`, Black `#000000`, White `#FFFFFF`, with **accents red **``. Include subtle island elements (palm leaf, sun burst, vinyl record, or jerk pan smoke), **no flag icon**. Background clean white or off-white. Style: vibrant, bold, quirky, tropical, authentic, urban Caribbean energy, street art meets tech startup. Typography: chunky sans/brush, slight tilt/curve baseline. Variants: (1) flat vector on white, (2) 3D embossed on black, (3) minimal icon “LJ” + palm silhouette.

---

## 1) Idea Validation (SOP Step 1)

**Problem**

- Discovery of authentic Jamaican deals is fragmented and generic. Merchants lack targeted promo tools.

**Target audience**

- Diaspora in US/UK/CA (Miami, NYC, Toronto, London). Tourists to JA. Local residents. Merchants across food, beauty, tours, events.

**Core value**

- Curated Jamaica-only deals with verified authenticity and smooth redemption. Merchant self-serve promos with cross‑border payouts.

**Differentiators**

- Authenticity badge + culture scoring, bundles by season/events, diaspora graph, merchant wallet with JMD/USD payouts, cultural UX.

**Revenue**

- 15–25% commission on redeemed deals, featured placement fees, merchant Pro subscription, event ticket fees, hotel/tour affiliate.

**Risks & mitigations**

- Cold start → anchor metros & festivals. Payout compliance → Stripe Connect + Wise/JAM‑DEX. Fraud → staged payouts & KYC.

**90–180 day success metrics**

- 500 merchants, 25k MAUs, 8k buyers, ≥30% 60‑day repeat, CAC ≤ \$6, take rate ≥ 18%, refund ≤ 3%, NPS ≥ 45.

---

## 2) Market Research (SOP Step 2)

**Trends**: diaspora commerce growth, vertical marketplaces outperform generalists, wallets rising in JA, seasonal event spikes.

**Personas**

- Diaspora Explorer, Local Hustler (merchant), Tourist Seeker, Festival Organizer.

**Demand signals**

- High search interest for Jamaican restaurants/experiences; EatOkra scale as a proxy; SMEs desire digital channels.

**TAM** (directional)

- Diaspora trip spend ≈ \$4.8B/yr; domestic leisure ≈ \$600M; global deals market ≈ \$13B; initial serviceable ≈ \$250M Jamaica-related.

---

## 3) Competitive Analysis (SOP Step 3)

**Direct**: Groupon, EatOkra, Caribshopper, Island Routes, TripAdvisor/Yelp, BookMe Caribbean.

**Gaps we fill**: Authenticity filter, Jamaica‑centric bundles, cross‑border payouts, referral loops, cultural UX, event integration.

**Positioning**: Groupon + EatOkra + Eventbrite, localized for Jamaica & diaspora.

**SWOT**: Strength—focus, demand, low direct competition. Weak—cold start, payouts. Opp—JTB & influencers. Threat—copycats, policy.

---

## 4) Schema Mapping (SOP Step 4)

**Entities**: User, Merchant, Deal, Bundle, Order, Review, Event, Wallet, Referral.

**Key relationships**: Merchant has many Deals/Events. Order ties User↔Deal/Bundle with QR redemption and payout ledger. Reviews are post‑redemption only.

**User Flow**

- Buyer: geo feed → select → Stripe/Apple Pay → QR → redeem → review → referral credit.
- Merchant: sign up/KYC → create deal → set payouts → track analytics → request payout.

---

## 5) MVP + Monetization + Feature Outline (SOP Step 5)

**MVP Objectives**: validate discovery→purchase→redemption→payout loop in pilot cities (Kingston, Montego Bay, Miami, NYC).

**Features**

- Consumer: geo feed, categories, QR redemption, wallet + referrals, reviews, authenticity badge.
- Merchant: signup/KYC, deal CRUD, analytics, payout requests.
- Admin: verification queue, deal moderation, payouts, fraud flags.
- Payments: Stripe Connect; Wise/JAM‑DEX placeholder; anti‑fraud with basic heuristics.
- Events: basic listing + ticket bundles.

**Monetization**: commission 15–25%, featured slots, Pro subscription, ticket fees, affiliates.

**Launch sequence**: onboard 100 merchants → WhatsApp/IG “Taste of Likkle Jamaica” → 1,000 initial users → iterate referral and merchant tools.

---

## 6) Build Prompt (SOP Step 6) — Replit/Firebase Ready

(Existing details remain unchanged)

