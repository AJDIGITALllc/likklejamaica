# 💳 Wallet & Push Notifications Setup Guide

## Overview
Your platform now has a **complete wallet credits system** and **push notifications**:
- 💰 **Wallet credits** - Users can earn and spend credits
- 📱 **Push notifications** - Notify users about new deals
- 🔄 **Hybrid checkout** - Use wallet credits first, then Stripe
- 🎁 **Referral credits** - Transfer credits between users

---

## 🎯 Features Implemented

### 1. **Wallet Credits System**

**Firebase Functions:**
- `walletBalance` - Get user's credit balance
- `walletSpend` - Apply credits to an order
- `transferCredits` - Send credits to another user

**Firestore Collections:**
- `wallets/{uid}` → `{ balanceCents: number }`
- `wallet_tx/{txId}` → Transaction history

**Flow:**
```
User earns credits (referral/promo)
         ↓
Credits stored in wallets/{uid}
         ↓
At checkout: walletSpend() called
         ↓
Credits deducted, remaining paid with Stripe
```

### 2. **Push Notifications (FCM)**

**Firebase Functions:**
- `onDealCreated` - Auto-sends push when merchant creates deal
- `sendDealPush` - Manual push notification to specific user

**Device Token Storage:**
- `users/{uid}/deviceTokens/{token}` → FCM/Expo tokens

**Platforms:**
- ✅ **Mobile**: Expo push notifications
- ✅ **Web**: Firebase Cloud Messaging (FCM)

### 3. **Hybrid Checkout**

**Helper function:** `payWithWalletFirst()`
- Checks wallet balance
- Applies available credits
- Returns remaining amount for Stripe

**Example:**
- Deal price: $15.00
- Wallet balance: $5.00
- Wallet used: $5.00
- Stripe charges: $10.00 (remaining)

---

## 📊 Firestore Schema

### **wallets/{uid}**
```json
{
  "balanceCents": 500  // $5.00 in credits
}
```

### **wallet_tx/{txId}**
```json
{
  "type": "transfer",  // or "spend"
  "fromUid": "user-1",
  "toUid": "user-2",
  "amountCents": 500,
  "createdAt": "2025-10-16T12:00:00Z"
}
```

### **users/{uid}/deviceTokens/{token}**
```json
{
  "platform": "ios",  // or "android", "web"
  "createdAt": 1697472000000
}
```

---

## 💻 Components Created

### **Mobile (Expo)**

**`apps/mobile/app/wallet/index.tsx`**
- Beautiful wallet screen
- Shows balance in green
- Refresh button
- Info about how credits work
- Pull-to-refresh support

**`apps/mobile/lib/notifications.ts`**
- `registerPushToken()` - Registers device for push notifications
- Uses Expo Notifications API
- Stores token in Firestore

**`apps/mobile/hooks/useRegisterPushOnLogin.ts`**
- Auto-registers for push on login
- Hook to use in your app root

### **Web (Next.js)**

**`apps/web/src/app/wallet/page.tsx`**
- Wallet balance page
- Refresh balance button
- Info cards
- Jamaican flag colors (green/yellow/black)

**`apps/web/src/lib/walletCheckout.ts`**
- `payWithWalletFirst()` - Hybrid checkout helper
- Use wallet credits before Stripe

**`apps/web/src/lib/fcm.ts`**
- `registerWebPushToken()` - Registers web browser for FCM
- Foreground message handler

**`apps/web/public/firebase-messaging-sw.js`**
- Service worker for background notifications

---

## 🚀 Setup Instructions

### Step 1: Deploy Firebase Functions

```bash
cd functions
npm install
npm run build
firebase deploy --only functions
```

New functions deployed:
- `onDealCreated` - Auto-push on new deals
- `sendDealPush` - Manual push sending
- `walletBalance` - Get balance
- `walletSpend` - Apply credits to order
- `transferCredits` - Send credits to friends

### Step 2: Configure Mobile App for Push

**Update `apps/mobile/app.json`:**
```json
{
  "expo": {
    "ios": {
      "infoPlist": {
        "NSUserNotificationsUsageDescription": "We'll notify you about nearby Jamaican deals!"
      }
    },
    "android": {
      "permissions": ["POST_NOTIFICATIONS"],
      "googleServicesFile": "./google-services.json"
    },
    "notification": {
      "icon": "./assets/notification-icon.png",
      "color": "#007847"
    }
  }
}
```

**Add to your mobile app root/layout:**
```tsx
import { useRegisterPushOnLogin } from "./hooks/useRegisterPushOnLogin";

export default function RootLayout() {
  useRegisterPushOnLogin(); // Auto-register on login
  
  return (
    // your layout
  );
}
```

### Step 3: Configure Web for FCM (Optional)

**Get VAPID key from Firebase Console:**
1. Go to Project Settings → Cloud Messaging
2. Copy Web Push certificate (VAPID key)
3. Add to environment: `NEXT_PUBLIC_VAPID_KEY=...`

**Register after login:**
```typescript
import { registerWebPushToken } from "@/lib/fcm";

// After user signs in:
await registerWebPushToken(process.env.NEXT_PUBLIC_VAPID_KEY);
```

### Step 4: Give Users Initial Credits

**Award credits manually:**
```typescript
import { getFirestore, doc, setDoc } from "firebase/firestore";

const db = getFirestore();
await setDoc(doc(db, "wallets", userId), {
  balanceCents: 1000  // Give user $10.00 in credits
}, { merge: true });
```

**Or via Cloud Function:**
```typescript
// In Firebase Console or admin SDK
admin.firestore().collection("wallets").doc(userId).set({
  balanceCents: 1000
}, { merge: true });
```

---

## 🧪 Testing

### Test Wallet System:

1. **Give yourself credits:**
```javascript
// In Firebase Console → Firestore
wallets/your-user-id → { balanceCents: 1000 }
```

2. **Check balance on web:**
   - Visit `/wallet`
   - Should show $10.00

3. **Check balance on mobile:**
   - Open wallet screen
   - Should show $10.00

4. **Test hybrid checkout:**
```typescript
import { payWithWalletFirst } from "@/lib/walletCheckout";

// In your checkout flow:
const totalCents = 1500; // $15.00
const { remaining, walletUse } = await payWithWalletFirst(orderId, totalCents);

console.log(`Wallet used: $${walletUse/100}`);
console.log(`Remaining for Stripe: $${remaining/100}`);

if (remaining > 0) {
  // Create Stripe payment for remaining amount
}
```

5. **Verify transaction:**
   - Check `wallet_tx` collection for spend record
   - Check `wallets/{uid}` → balance should be reduced

### Test Push Notifications:

1. **Mobile - Register device:**
```typescript
// Should auto-register on login via useRegisterPushOnLogin hook
// Check Firestore: users/{uid}/deviceTokens should have a token
```

2. **Create a test deal:**
```javascript
// In Firebase Console → Firestore
deals/test-deal-123 → {
  title: "Test Jerk Chicken Deal",
  subtitle: "Limited time offer!",
  priceCents: 1500
}
```

3. **Check notifications:**
   - `onDealCreated` trigger should fire
   - All users with device tokens get notified
   - Check mobile device for notification

4. **Send manual notification:**
```typescript
import { httpsCallable, getFunctions } from "firebase/functions";

await httpsCallable(getFunctions(), "sendDealPush")({
  title: "Special Deal!",
  body: "Check out Scotchies today!",
  toUid: "target-user-id"
});
```

---

## 📱 User Flows

### **Earning Credits**

**Referral Program:**
```typescript
// When new user signs up with referral code
const referrerId = getReferrerFromCode(referralCode);

// Give both users bonus credits
await admin.firestore().collection("wallets").doc(referrerId).set({
  balanceCents: admin.firestore.FieldValue.increment(500) // $5
}, { merge: true });

await admin.firestore().collection("wallets").doc(newUserId).set({
  balanceCents: 500 // $5 welcome bonus
}, { merge: true });
```

**Promotional Credits:**
```typescript
// Award bonus on first purchase
if (isFirstPurchase) {
  await admin.firestore().collection("wallets").doc(userId).set({
    balanceCents: admin.firestore.FieldValue.increment(300) // $3 bonus
  }, { merge: true });
}
```

### **Spending Credits**

**Integrated Checkout:**
```typescript
async function checkout(dealId: string, totalCents: number) {
  const orderId = generateOrderId();
  
  // Step 1: Apply wallet credits
  const { remaining, walletUse } = await payWithWalletFirst(orderId, totalCents);
  
  console.log(`Applied $${walletUse/100} from wallet`);
  
  // Step 2: Charge remaining with Stripe
  if (remaining > 0) {
    const paymentIntent = await createStripePayment(orderId, remaining);
    // ... proceed with Stripe checkout
  } else {
    // Fully paid with credits!
    await completeOrder(orderId);
  }
}
```

### **Push Notification Flow**

**Automatic:**
1. Merchant creates new deal
2. `onDealCreated` trigger fires
3. Function fetches all user device tokens
4. Sends push to all users (or filter by geo/preferences)

**Manual:**
1. Admin decides to send promotion
2. Calls `sendDealPush` function
3. Specifies user ID, title, body
4. User receives notification

---

## 🎨 UI Screenshots (What You Built)

### **Mobile Wallet Screen:**
- Green header "My Wallet"
- Large balance display: $10.00
- Yellow refresh button
- Info card with credit benefits
- Pull-to-refresh support

### **Web Wallet Page:**
- Green gradient header
- Huge balance: $10.00
- Yellow refresh button
- Bullet points explaining credits
- "Coming Soon" card for future features

---

## 🔐 Security Rules

**Production Firestore Rules:**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Device tokens (user owns their tokens)
    match /users/{uid}/deviceTokens/{token} {
      allow read: if request.auth != null && request.auth.uid == uid;
      allow write: if request.auth != null && request.auth.uid == uid;
    }
    
    // Wallet balances (server-only writes)
    match /wallets/{uid} {
      allow read: if request.auth != null && request.auth.uid == uid;
      allow write: if false; // Only Cloud Functions can modify
    }
    
    // Wallet transactions
    match /wallet_tx/{id} {
      allow read: if request.auth != null;
      allow write: if false; // Only Cloud Functions
    }
  }
}
```

---

## 📈 Next Steps

### **Wallet Enhancements:**
1. **Transaction history page** - Show all credits earned/spent
2. **Referral system** - Generate codes, track referrals
3. **Bonus campaigns** - Award credits for milestones
4. **Expiration dates** - Credits expire after X days
5. **Admin credits manager** - Award credits manually

### **Push Notification Enhancements:**
1. **Geo-filtered pushes** - Only notify nearby users
2. **Preference-based** - Match push to user taste
3. **Scheduled pushes** - Send at optimal times
4. **Rich notifications** - Images and action buttons
5. **Analytics** - Track open rates and conversions

### **Integration:**
1. **Combine with revenue share** - Credits from merchant cashback
2. **Loyalty program** - Earn 1% back on purchases
3. **Friend transfers** - Send credits to friends UI
4. **Gift cards** - Purchase credit packages

---

## 🌟 What You Can Demo

✅ **Wallet system** - Users have credit balances  
✅ **Hybrid checkout** - Credits applied before Stripe  
✅ **Push notifications** - Auto-notify on new deals  
✅ **Mobile & Web** - Works on both platforms  
✅ **Transfer credits** - Send to friends (function ready)  
✅ **Transaction tracking** - Full audit trail  

---

## 🎁 Example Promotional Campaigns

### **Welcome Bonus:**
```typescript
// Give new users $5
await setDoc(doc(db, "wallets", newUserId), {
  balanceCents: 500
});
```

### **First Purchase Bonus:**
```typescript
// After first order
await updateDoc(doc(db, "wallets", userId), {
  balanceCents: increment(300) // +$3
});
```

### **Referral Campaign:**
```typescript
// Referrer gets $5, new user gets $5
const batch = writeBatch(db);
batch.set(doc(db, "wallets", referrerId), 
  { balanceCents: increment(500) }, { merge: true });
batch.set(doc(db, "wallets", newUserId), 
  { balanceCents: 500 });
await batch.commit();
```

---

**Your wallet & notifications system is ready! Give users credits and watch engagement soar! 💰📱🇯🇲**
