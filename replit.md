# Likkle Jamaica

## Overview

Likkle Jamaica is a mobile-first, vertical Groupon-style marketplace for authentic Jamaican deals across Jamaica and diaspora hubs. The platform connects merchants offering deals with consumers for purchase and QR code redemption. It features a bold, culturally authentic brand identity using Jamaican flag colors, supports cross-border transactions with multi-currency handling, and aims to be the go-to platform for Jamaican experiences. The project includes a consumer mobile app (Expo React Native), a consumer web app (Next.js), and an admin console (Next.js), all built within a monorepo.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Monorepo Structure
The project uses a pnpm workspace-based monorepo, separating concerns into:
- **Consumer Apps**: `apps/mobile/` (Expo React Native) and `apps/web/` (Next.js)
- **Admin Console**: `apps/admin/` (Next.js)
- **Shared Packages**: `packages/core/` (utilities) and `packages/ui/` (UI theme)
- **Backend Services**: `functions/` (Firebase Cloud Functions)

### UI/UX Decisions
The platform features a Caribbean-warm theme with colors like Irie Green (#1FA97A), Gold (#FFC247), and Deep Teal (#0B2E2A). Key UI components include:
- A hero carousel and animated partner logo marquee.
- A social feed carousel and a fixed "Ask Natty" chatbot bubble.
- A custom icon navigation bar and a seamless Likkle Jamaica pattern background.
- Professional branding with a playful green "Likkle" and yellow "JAMAiCA" logo integrated across all platforms.

### Backend Architecture
Firebase is the primary backend, providing:
- **Firestore**: NoSQL database for deals, merchants, orders, users, and transactions.
- **Cloud Functions**: Serverless functions for Stripe webhooks, QR validation, and payout processing.
- **Authentication**: Email and phone OTP-based user authentication.
- **Storage**: For merchant KYC documents and deal images.

### Data Model Design
Core collections include Users, Merchants, Deals, Bundles, Orders, QRTokens, and Payouts. Firestore indexes are optimized for geo-filtered feeds, user order history, and admin workflows.

### Payment Processing
Stripe Connect handles payment processing and merchant payouts, facilitating split payments, multi-currency support, and webhook-driven payment confirmation. The system implements a 10% platform fee with 90% going to the merchant.

### QR Redemption System
Server-verified QR codes ensure fraud prevention through real-time validation against Firestore. Each QR contains a signed, single-use token with a TTL.

### Authentication & Authorization
Firebase Authentication with email and phone OTP is used, integrated with Firestore security rules for least-privilege access.

### Multi-Application Frontend Strategy
- **Mobile**: Expo React Native with file-based routing (`expo-router`).
- **Web**: Next.js 15 with App Router and Turbopack.
- **Admin**: Separate Next.js instance.
- **Shared Code**: Firebase client initialization and theme tokens from `packages/core/` and `packages/ui/`.

### Search & Discovery
Algolia is planned for fast, typo-tolerant search with geo-filtering and faceted navigation.

### Cross-Border Considerations
The platform supports multi-currency handling (USD base, JMD/USD display with real-time FX rates) and incorporates KYC requirements for merchants.

### Key Features Implemented
- End-to-end purchase flow, merchant onboarding, and deal creation.
- AI-powered deal discovery and advanced search with filters.
- User wallet, transaction history, and QR code redemption.
- Revenue-sharing system, admin and merchant revenue dashboards.
- Geo-targeted recommendations with smart taste learning.
- Delivery integration with DoorDash and Uber Eats links.
- "New area" detection, wallet credits, push notifications via FCM, and credit transfers.
- Promotional campaigns, referral system, and welcome/first purchase bonuses.
- Social engagement features (likes, reviews, shares) and a star rating system.

## Documentation

Complete documentation available in the `docs/` folder:
- See `docs/README.md` for documentation index
- 15+ comprehensive guides covering all features
- UI enhancements, deployment, and setup instructions

## External Dependencies

- **Firebase**: Firestore, Cloud Functions, Authentication, Storage, Messaging (FCM)
- **Stripe Connect**: Payment processing, merchant payouts
- **Expo React Native**: Mobile application framework
- **Next.js**: Web application and admin console framework
- **pnpm**: Package manager for monorepo
- **Algolia**: (Planned) Search and discovery
- **DoorDash**: Delivery service integration
- **Uber Eats**: Delivery service integration
- **Wise**: (Planned) Jamaica-specific transfers