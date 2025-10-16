# Likkle Jamaica

## Overview

Likkle Jamaica is a vertical Groupon-style marketplace for authentic Jamaican deals across Jamaica and diaspora hubs (Kingston, Montego Bay, Miami, NYC). It's a mobile-first platform built as a monorepo with three applications: a consumer mobile app (Expo React Native), a consumer web app (Next.js), and an admin console (Next.js). The system enables merchants to create and manage deals, consumers to purchase and redeem them via QR codes, and admins to verify merchants and manage payouts.

The platform emphasizes cultural authenticity with a bold, quirky brand identity using Jamaican flag colors (green, yellow, black) and supports cross-border transactions with multi-currency handling.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

### Logo & Branding Integration (October 16, 2025)
- **Status**: ✅ Complete - Professional brand identity across all platforms
- **Logo Design**: Playful green "Likkle" with palm tree, yellow "JAMAiCA"
- **Web Integration**: Navigation bar (top-left), favicon, social media previews
- **Mobile Integration**: App icon, splash screen, navigation header
- **Design Principles**: Industry-standard placement, responsive sizing, consistent brand colors

### Vercel to Replit Migration (October 13, 2025)
- **Status**: ✅ Complete - App running successfully on Replit
- **Environment**: Testing/Sandbox mode (team validation phase)
- **Next Phase**: Production credentials for go-to-market launch

**Migration Changes:**
1. Configured Next.js apps to bind to 0.0.0.0:5000 for Replit compatibility
2. Set up pnpm package manager and installed all dependencies
3. Created TypeScript config for packages/core with bundler module resolution
4. Fixed Firebase emulator ports (Auth: 9100, Firestore: 8085)
5. Configured deployment for autoscale production hosting
6. Secured environment variables in Replit Secrets (Firebase + Stripe)

**Testing Environment:**
- ✅ Stripe: Using **TEST keys** (sk_test_*)
- ✅ Firebase: Connected with emulators for local testing
- ✅ Web App: Running at http://localhost:5000
- ✅ All secrets: Stored securely in Replit environment

### Geo-Targeting & Smart Recommendations (October 16, 2025)
- **Status**: ✅ Complete - Intelligent location-based personalization
- **New Features**:
  1. **Geo-Targeted Nudges**: Location-based deal recommendations within 15km radius
  2. **Smart Targeting**: Automatic taste preference learning from purchase history
  3. **Delivery Integration**: Pickup, DoorDash, and Uber Eats buttons on deal cards
  4. **"New Area" Detection**: Welcome messages when users travel to new cities
  5. **Personalized Scoring**: Deals ranked by distance + taste preference overlap

**Firebase Functions:**
- `recommendNearby` - Callable function for geo recommendations with taste scoring
- `onOrderWrite` - Firestore trigger to auto-update user taste preferences from orders

**Web Components:**
- `GeoNudge.tsx` - Location-based recommendation card on homepage
- `DealActions.tsx` - Delivery/pickup buttons with DoorDash/Uber Eats links

**Mobile Components:**
- `GeoNudge.tsx` - Native Expo component with GPS-based recommendations
- Uses `expo-location` package for location permissions

**Firestore Schema Additions:**
- `deals/{dealId}` → Added `tags[]`, `geo{lat,lng}`, `delivery{pickup,providers[]}`
- `users/{uid}` → Added `homeCity`, `lastCity`
- `users/{uid}/prefs/taste` → Auto-maintained from order history
- `orders/{orderId}` → Include `tags[]` and `city` for learning

### MVP Prototype Build (October 16, 2025)
- **Status**: ✅ Complete - Ready for team presentation
- **Features Delivered**:
  1. **Homepage**: Mobile-responsive navigation with Jamaican flag colors (green/yellow/black), hero section with bold branding
  2. **Browse Deals**: 10 mock Jamaican deals with enhanced cards, images, pricing, and discount badges
  3. **Deal Detail Pages**: Full deal pages with pricing, "What's Included", "How It Works", purchase flow, and related deals
  4. **AI Chat Assistant**: Conversational deal finder with "Wah Gwaan!" greeting, quick action buttons, and intelligent responses for food, experiences, locations
  5. **User Profile/Wallet**: Order history with QR codes, wallet balance, referral credits, transaction history, payment methods, settings
  6. **Advanced Search**: Real-time search with category filters (Food, Experiences, Retail, Events) and location filters (Kingston, Montego Bay, Miami, etc.)
  7. **Mobile-Responsive Design**: All pages optimized for mobile, tablet, and desktop

**Mock Data Includes:**
- Authentic Jamaican brands: Scotchies, Golden Krust, Appleton Estate, Café Blue, Bob Marley Museum, Devon House, Walkerswood
- Categories: Food, Experiences, Retail, Events
- Locations: Kingston, Montego Bay, Ocho Rios, Miami, St. Elizabeth
- Pricing: $8 - $150 range with 25-43% discounts
- Sample order history with active/redeemed QR codes
- Wallet system with mock transactions and referral credits

**Pages Built:**
- `/` - Homepage with hero and featured deals
- `/deals` - Browse all deals with filters
- `/deals/[id]` - Individual deal detail pages
- `/checkout/[dealId]` - Stripe checkout flow with QR code generation
- `/chat` - AI chat assistant for deal discovery
- `/profile` - User profile, wallet, order history
- `/search` - Advanced search with filters
- `/merchant` - Merchant dashboard for creating/managing deals
- `/admin/revenue` - **NEW:** Admin dashboard for platform earnings
- `/partner/revenue` - **NEW:** Merchant earnings and payout requests
- `/auth` - Authentication (ready for Firebase)

**Firebase Functions:**
- `checkoutCreateRevShare` - Creates Stripe payment with 10% platform fee and 90% to merchant
- `stripeWebhookRevShare` - Handles payment success, generates QR codes, writes ledger entries
- `partners.getStripeAccountId` - Looks up merchant's connected Stripe account
- Automatic ledger tracking for platform and partner revenue

**Complete Features:**
- ✅ End-to-end purchase flow (browse → detail → checkout → QR code)
- ✅ Merchant onboarding and deal creation
- ✅ AI-powered deal discovery
- ✅ User wallet and transaction history
- ✅ Advanced search and filtering
- ✅ Mobile-responsive across all pages
- ✅ Stripe test mode integration
- ✅ QR code redemption system
- ✅ **Revenue-sharing system** with automatic commission splits (10% platform fee)
- ✅ **Admin revenue dashboard** to track platform earnings
- ✅ **Merchant revenue dashboard** to view earnings and request payouts
- ✅ **Geo-targeted recommendations** based on location + taste preferences
- ✅ **Smart taste learning** from purchase history (automatic tag collection)
- ✅ **Delivery integration** with DoorDash and Uber Eats direct links
- ✅ **"New area" detection** for travelers
- ✅ **Wallet credits system** with hybrid checkout (credits first, then Stripe)
- ✅ **Push notifications** via FCM - auto-notify users about new deals
- ✅ **Credit transfers** between users (referral system ready)
- ✅ **Promotional campaigns** with admin dashboard for awarding credits
- ✅ **Referral system** with unique codes, tracking, and $5 bonuses
- ✅ **Scheduled push notifications** with 5-minute cron processing
- ✅ **Transaction history** pages for web and mobile
- ✅ **Welcome bonus** ($5 auto on signup) and **first purchase bonus** ($3)
- ✅ **Social engagement** (likes, reviews, shares) with Instagram-style interactions
- ✅ **Discovery feed** with horizontal partner carousel
- ✅ **Star rating system** (5-star reviews with rolling averages)

## System Architecture

### Monorepo Structure
The project uses a pnpm workspace-based monorepo with three main application categories:
- **Consumer Apps**: Mobile (Expo) at `apps/mobile/` and Web (Next.js) at `apps/web/`
- **Admin Console**: Next.js application at `apps/admin/`
- **Shared Packages**: Core utilities at `packages/core/` and UI theme at `packages/ui/`
- **Backend Services**: Firebase Cloud Functions at `functions/`

This structure allows code sharing while maintaining separation of concerns between consumer-facing apps and administrative tools.

### Firebase Backend Architecture
**Decision**: Use Firebase as the primary backend platform  
**Rationale**: Provides integrated authentication, real-time database, serverless functions, and file storage without managing infrastructure. Reduces operational overhead for a marketplace MVP.  
**Components**:
- **Firestore**: NoSQL document database for deals, merchants, orders, users, and transactions
- **Cloud Functions**: Serverless backend for Stripe webhooks, QR validation, payout processing
- **Authentication**: Email and phone OTP-based user authentication
- **Storage**: Merchant KYC document uploads and deal images
- **Emulators**: Local development environment configured for auth, firestore, and functions

### Data Model Design
**Core Collections**:
- **Users**: User profiles with wallet balances and referral codes
- **Merchants**: Business profiles with KYC status, Stripe account linkage, and verification state
- **Deals**: Individual offers with pricing, inventory, location, and time constraints
- **Bundles**: Multi-deal packages with aggregated pricing
- **Orders**: Purchase records linking users to deals/bundles with QR tokens
- **QRTokens**: Signed redemption tokens with TTL and consumption tracking
- **Payouts**: Merchant earnings with fee calculations and transfer status

**Key Indexes** (defined in `firestore.indexes.json`):
- Deals by active status, city, theme, and end date (for geo-filtered feeds)
- Orders by userId and createdAt (for user order history)
- Merchants by status and city (for admin verification workflows)

### Payment Processing Architecture
**Decision**: Stripe Connect for payment processing and merchant payouts  
**Rationale**: Handles complex marketplace payment flows including split payments, multi-currency support, and compliance requirements. Provides webhook infrastructure for async payment confirmation.  
**Flow**:
1. Consumer checkout creates Stripe PaymentIntent via Cloud Function
2. Frontend collects payment using Stripe.js client
3. Webhook confirms payment and creates order in Firestore
4. QR code generated and stored with order
5. Merchant redemption validates QR and updates order status
6. Payout eligibility calculated based on redeemed orders minus platform fees

### QR Redemption System
**Decision**: Server-verified QR codes with online validation  
**Rationale**: Prevents fraud by requiring real-time verification against Firestore. Each QR contains a signed token that can only be consumed once.  
**Implementation**: Cloud Function generates unique QR tokens using ULID, stores them with TTL, and validates merchant authority during redemption. Supports bundle redemption with single QR covering multiple items.

### Authentication & Authorization
**Decision**: Firebase Authentication with email and phone OTP  
**Rationale**: Multi-factor authentication improves security for financial transactions. Firebase Auth integrates seamlessly with Firestore security rules.  
**Security**: Firestore rules enforce least-privilege access - users only read/write their own orders, merchants only manage their deals, admins have elevated permissions for verification and payout workflows.

### Multi-Application Frontend Strategy
**Mobile**: Expo React Native with file-based routing (expo-router)  
**Web**: Next.js 15 with App Router and Turbopack for fast development  
**Admin**: Separate Next.js instance to isolate administrative features  
**Shared Code**: Firebase client initialization and theme tokens exported from `packages/core/` and `packages/ui/`

**Rationale**: Expo provides cross-platform mobile development with native performance. Next.js offers server-side rendering and static generation for SEO and performance. Shared packages prevent code duplication while allowing each app to optimize for its platform.

### Search & Discovery
**Decision**: Algolia for deal search (planned integration per spec)  
**Rationale**: Provides fast, typo-tolerant search with geo-filtering and faceted navigation. Indexing pipeline updates on deal CRUD operations.  
**Alternative Considered**: Firestore queries alone - rejected due to limited full-text search and complex filtering requirements.

### Cross-Border Considerations
**Currency Handling**: Base accounting in USD, display in user locale (JMD/USD) with real-time FX rates  
**Payouts**: Stripe Connect primary with planned Wise integration for Jamaica-specific transfers  
**Compliance**: KYC requirements for merchants include business documentation and tax ID collection

### Development Workflow
**Local Development**: Firebase emulators for auth, Firestore, and functions with hot reload  
**Package Management**: pnpm workspaces for efficient dependency management across monorepo  
**Build Tools**: Turbopack (Next.js) and Metro (Expo) for fast builds  
**TypeScript**: Strict mode enabled across all packages for type safety