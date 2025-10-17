# 🚀 Revenue Sharing Setup Guide - Likkle Jamaica

## Overview
Your platform now has a **complete revenue-sharing system** with automatic commission splits:
- **10% platform fee** on every sale
- **90% goes to merchants** via Stripe Connect
- Automatic ledger tracking for both platform and merchants

---

## 📋 Firebase Functions Created

### 1. `checkoutCreateRevShare`
**Purpose:** Creates Stripe payment with revenue split

**How it works:**
- Reads deal pricing from Firestore (`deals/{dealId}.priceCents`)
- Calculates 10% platform fee
- Creates Stripe PaymentIntent with `application_fee_amount` and `transfer_data`
- Writes order to Firestore with fee breakdown

**Usage from web:**
```typescript
import { getFunctions, httpsCallable } from 'firebase/functions';

const functions = getFunctions();
const createCheckout = httpsCallable(functions, 'checkoutCreateRevShare');

const { data } = await createCheckout({ 
  dealId: 'deal-1', 
  partnerId: 'merchant-uid-here'
});

const { clientSecret, orderId } = data;
// Use clientSecret with Stripe Elements
```

### 2. `stripeWebhookRevShare`
**Purpose:** Handles payment events from Stripe

**Events handled:**
- `payment_intent.succeeded` → Generates QR code, writes ledgers
- `charge.refunded` → Updates order status

**Ledger entries created:**
- `ledgers/{orderId}_platform` → Platform's 10% fee
- `ledgers/{orderId}_partner` → Merchant's 90% payout

---

## 🔧 Setup Instructions

### Step 1: Configure Stripe Environment Variables

**Already set in Replit Secrets:**
```bash
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

**For Firebase Functions:**
```bash
firebase functions:config:set \
  stripe.secret_key="sk_test_..." \
  stripe.webhook_secret="whsec_..."
```

### Step 2: Set Up Firestore Collections

**partners/{partnerId}**
```json
{
  "stripeAccountId": "acct_...",
  "name": "Scotchies Jerk Centre",
  "email": "merchant@example.com",
  "status": "active"
}
```

**deals/{dealId}**
```json
{
  "title": "Jerk Chicken Combo",
  "priceCents": 1500,
  "partnerId": "merchant-uid",
  "merchantName": "Scotchies Jerk Centre",
  "category": "Food"
}
```

### Step 3: Deploy Firebase Functions

```bash
cd functions
npm install
npm run build
firebase deploy --only functions
```

### Step 4: Configure Stripe Webhook

1. Get your Functions URL:
   ```
   https://us-central1-YOUR_PROJECT.cloudfunctions.net/stripeWebhookRevShare
   ```

2. In Stripe Dashboard:
   - Go to Developers → Webhooks
   - Click "Add endpoint"
   - Paste your function URL
   - Select events: `payment_intent.succeeded`, `charge.refunded`
   - Save and copy signing secret → Update `STRIPE_WEBHOOK_SECRET`

3. For local testing:
   ```bash
   stripe listen --forward-to http://127.0.0.1:5003/YOUR_PROJECT/us-central1/stripeWebhookRevShare
   ```

---

## 💰 Revenue Flow

```
Customer Purchase ($15.00)
         ↓
Stripe PaymentIntent
   ├─ Amount: $15.00
   ├─ Platform Fee: $1.50 (10%)
   └─ Transfer: $13.50 (90%) to merchant
         ↓
Payment succeeds → Webhook
   ├─ Order updated
   ├─ QR code generated
   ├─ Ledger (platform): +$1.50
   └─ Ledger (partner): +$13.50
```

---

## 📊 Revenue Dashboards

### Admin Dashboard (`/admin/revenue`)
- Total platform fees earned
- Fee breakdown by merchant
- Transaction statistics

### Merchant Dashboard (`/partner/revenue`)
- Total earnings (net of fees)
- Transaction history
- Payout request button

---

## 🚀 Go-Live Checklist

- [ ] Replace test Stripe keys with live keys
- [ ] Configure live webhook endpoint
- [ ] Complete Stripe Connect onboarding for merchants
- [ ] Test with small real transaction
- [ ] Implement payout workflow
- [ ] Add email notifications

---

**Your revenue-sharing system is ready! 💰🇯🇲**
