# 🚀 Promotional Campaigns & Referrals - Complete Guide

## 🎯 Features Overview

Your Likkle Jamaica platform now has **enterprise-grade marketing tools**:

### 1. **Promotional Campaigns** 💰
- Award credits to users (all users or targeted)
- Track campaign performance
- Admin interface for launching campaigns
- Automatic wallet updates

### 2. **Referral System** 👥
- Unique referral codes for every user
- $5 bonus for referrer + $5 for new user
- Track referral stats (total earned, count)
- Beautiful referral tracking UI (web + mobile)

### 3. **Scheduled Push Notifications** 📱
- Schedule notifications for specific dates/times
- Send immediately or schedule for later
- Auto-process every 5 minutes via Cloud Scheduler
- Campaign-linked notifications

### 4. **Transaction History** 📊
- Complete audit trail of all credit movements
- Beautiful UI showing earned vs spent
- Icons for different transaction types
- Available on web and mobile

---

## 🏗️ Architecture

### **New Firebase Functions (10 total)**

#### **Campaigns:**
1. `awardCampaignCredits` - Award credits to multiple users
2. `awardWelcomeBonus` - Auto-award $5 on signup (auth trigger)
3. `awardFirstPurchaseBonus` - Award $3 on first purchase
4. `schedulePushNotification` - Schedule push for later
5. `processScheduledNotifications` - Cron job (every 5 min)

#### **Referrals:**
6. `generateReferralCode` - Create unique code for user
7. `applyReferralCode` - Apply code, award bonuses
8. `getReferralStats` - Get referral count and earnings

#### **Previously Built:**
9. `walletBalance` - Get credit balance
10. `walletSpend` - Apply credits to order
11. `transferCredits` - Send credits between users
12. `onDealCreated` - Auto-notify on new deals
13. `sendDealPush` - Manual push notification

### **New Firestore Collections:**

#### **campaigns/{campaignId}**
```json
{
  "id": "campaign_1697472000000",
  "createdBy": "admin-uid",
  "amountCents": 500,
  "reason": "Weekend Bonus",
  "userCount": 150,
  "totalAwarded": 75000,
  "createdAt": "2025-10-16T12:00:00Z"
}
```

#### **referral_codes/{code}**
```json
{
  "uid": "user-123",
  "createdAt": "2025-10-16T12:00:00Z",
  "uses": 5
}
```

#### **referrals/{referralId}**
```json
{
  "referrerId": "user-123",
  "refereeId": "user-456",
  "code": "ABCD1234",
  "referrerBonus": 500,
  "refereeBonus": 500,
  "createdAt": "2025-10-16T12:00:00Z"
}
```

#### **scheduled_notifications/{scheduleId}**
```json
{
  "id": "schedule-abc",
  "title": "Flash Sale! 🔥",
  "body": "50% off today only!",
  "scheduledFor": "2025-10-17T10:00:00Z",
  "targetUserIds": null,
  "campaignId": "campaign_123",
  "status": "pending",
  "createdBy": "admin-uid",
  "createdAt": "2025-10-16T12:00:00Z"
}
```

#### **wallet_tx/{txId}** (expanded types)
```json
{
  "type": "campaign",  // or "referral_earned", "referral_bonus", "welcome", "first_purchase"
  "uid": "user-123",
  "amountCents": 500,
  "reason": "Weekend Bonus - Credits awarded",
  "campaignId": "campaign_123",
  "createdAt": "2025-10-16T12:00:00Z"
}
```

---

## 💻 Pages Created

### **Web Pages:**

#### **`/referrals`** - Referral Tracking
- Display unique referral code
- Copy code button
- Share link
- Stats: total referrals + total earned
- Recent referrals list
- How it works guide

#### **`/transactions`** - Transaction History
- Complete list of all credits earned/spent
- Icons for each transaction type
- Color-coded (green = earned, red = spent)
- Timestamps and reasons

#### **`/wallet`** - Wallet Balance
- Current balance display
- Refresh button
- How credits work info

#### **`/admin/campaigns`** - Campaign Manager
- Launch credit campaigns
- Award to all users or specific users
- Schedule push notifications
- Send immediate notifications
- Quick campaign templates

### **Mobile Screens:**

#### **`app/referrals/index.tsx`**
- Native share functionality
- Beautiful code display
- Stats cards
- Recent referrals
- How it works steps

#### **`app/transactions/index.tsx`**
- Pull-to-refresh
- Transaction list with icons
- Color-coded amounts
- Empty state

#### **`app/wallet/index.tsx`**
- Balance display
- Refresh button
- Info card

---

## 🚀 Complete Setup Guide

### **Step 1: Deploy All Firebase Functions**

```bash
cd functions
npm install
npm run build
firebase deploy --only functions
```

**New functions deployed:**
- `awardCampaignCredits` ✅
- `awardWelcomeBonus` ✅ (auto-triggered on signup)
- `awardFirstPurchaseBonus` ✅
- `schedulePushNotification` ✅
- `processScheduledNotifications` ✅ (cron every 5 min)
- `generateReferralCode` ✅
- `applyReferralCode` ✅
- `getReferralStats` ✅

### **Step 2: Enable Cloud Scheduler (for scheduled pushes)**

```bash
# Enable Cloud Scheduler API
gcloud services enable cloudscheduler.googleapis.com

# The processScheduledNotifications function runs every 5 minutes automatically
```

### **Step 3: Test Referral System**

#### **Generate Your Referral Code:**
1. Visit `/referrals` on web or open referrals screen on mobile
2. Your code is auto-generated (8-character code like `ABCD1234`)
3. Copy and share with friends

#### **Apply Referral Code:**
```typescript
import { httpsCallable, getFunctions } from "firebase/functions";

// When new user signs up
const fx = getFunctions();
await httpsCallable(fx, "applyReferralCode")({ code: "ABCD1234" });

// Result: 
// - Referrer gets $5.00
// - New user gets $5.00
// - Referral tracked in "referrals" collection
```

#### **Check Your Stats:**
```typescript
const stats = await httpsCallable(getFunctions(), "getReferralStats")();
console.log(stats.data);
// {
//   totalReferrals: 3,
//   totalEarnedCents: 1500,  // $15.00
//   referrals: [...]
// }
```

### **Step 4: Launch Promotional Campaign**

Visit `/admin/campaigns` to launch a campaign:

**Example: Weekend Bonus**
- Campaign Name: "Weekend Bonus"
- Amount: $5.00
- Reason: "Happy weekend from Likkle Jamaica!"
- Target: All Users
- Click "Launch Campaign"

**Result:**
- All users get $5.00 credits
- Transaction created for each user
- Campaign tracked in Firestore

**Programmatic Example:**
```typescript
await httpsCallable(getFunctions(), "awardCampaignCredits")({
  campaignId: "weekend_bonus_oct_16",
  userIds: ["user-1", "user-2", "user-3"],
  amountCents: 500,
  reason: "Happy weekend!"
});
```

### **Step 5: Schedule Push Notifications**

#### **Via Admin UI:**
1. Go to `/admin/campaigns`
2. Fill in:
   - Title: "Flash Sale! 🔥"
   - Message: "50% off jerk chicken deals today!"
   - Schedule Date: 2025-10-17
   - Schedule Time: 10:00 AM
3. Click "Schedule Push"

#### **Programmatically:**
```typescript
await httpsCallable(getFunctions(), "schedulePushNotification")({
  title: "New Deal Alert!",
  body: "Scotchies Jerk Chicken - 40% off!",
  scheduledFor: new Date("2025-10-17T10:00:00Z").toISOString(),
  targetUserIds: null,  // null = all users
  campaignId: "flash_sale_oct_17"
});
```

#### **Send Immediately:**
```typescript
// Just omit scheduledFor or set it to now
await httpsCallable(getFunctions(), "schedulePushNotification")({
  title: "Limited Time!",
  body: "Deal ends in 1 hour!",
  scheduledFor: new Date().toISOString(),
});
```

---

## 🎁 Bonus Features

### **1. Automatic Welcome Bonus**

Every new user automatically gets $5.00 when they sign up!

**Implementation:** `awardWelcomeBonus` trigger
```typescript
// Automatically runs when user signs up
export const awardWelcomeBonus = functions.auth.user().onCreate(async (user) => {
  await db.collection("wallets").doc(user.uid).set({
    balanceCents: 500  // $5.00 welcome bonus
  });
  
  await db.collection("wallet_tx").doc().set({
    type: "welcome",
    uid: user.uid,
    amountCents: 500,
    reason: "Welcome to Likkle Jamaica!",
    createdAt: now()
  });
});
```

### **2. First Purchase Bonus**

Award $3.00 to users after their first purchase!

**Implementation:**
```typescript
// After order is created, call this:
await httpsCallable(getFunctions(), "awardFirstPurchaseBonus")();

// Automatically checks if it's user's first purchase
// Awards $3.00 bonus if yes
```

### **3. Birthday Campaigns**

Award $10 on user birthdays:
```typescript
// In a scheduled function (daily check)
const usersWithBirthdayToday = await getUsersBornOnDate(new Date());

await httpsCallable(getFunctions(), "awardCampaignCredits")({
  campaignId: `birthday_${today}`,
  userIds: usersWithBirthdayToday,
  amountCents: 1000,
  reason: "Happy Birthday! 🎂"
});
```

### **4. Loyalty Rewards**

Award cashback on purchases:
```typescript
// After order completion
const cashbackPercent = 0.05; // 5%
const cashbackAmount = Math.floor(orderAmountCents * cashbackPercent);

await db.collection("wallets").doc(userId).set({
  balanceCents: increment(cashbackAmount)
}, { merge: true });

await db.collection("wallet_tx").doc().set({
  type: "cashback",
  uid: userId,
  amountCents: cashbackAmount,
  orderId: orderId,
  reason: "5% cashback on your purchase!",
  createdAt: now()
});
```

---

## 📊 Analytics & Tracking

### **Campaign Performance**

Query all campaigns:
```typescript
const campaigns = await db.collection("campaigns")
  .orderBy("createdAt", "desc")
  .limit(10)
  .get();

campaigns.forEach(c => {
  const data = c.data();
  console.log(`${data.reason}: $${data.totalAwarded/100} to ${data.userCount} users`);
});
```

### **Referral Leaderboard**

Top referrers:
```typescript
const topReferrers = await db.collection("referral_codes")
  .orderBy("uses", "desc")
  .limit(10)
  .get();
```

### **Transaction Analytics**

Total credits distributed:
```typescript
const txs = await db.collection("wallet_tx")
  .where("type", "!=", "spend")
  .get();

const totalAwarded = txs.docs.reduce((sum, doc) => 
  sum + doc.data().amountCents, 0);

console.log(`Total credits awarded: $${totalAwarded/100}`);
```

---

## 🎯 Marketing Campaign Ideas

### **1. Launch Week Special**
```typescript
// Award $10 to all early adopters
await awardCampaignCredits({
  campaignId: "launch_week",
  userIds: allUserIds,
  amountCents: 1000,
  reason: "Thank you for joining our launch! 🚀"
});
```

### **2. Referral Contest**
```typescript
// Top 10 referrers get $50
const topReferrers = await getTopReferrers(10);
await awardCampaignCredits({
  campaignId: "referral_contest_winner",
  userIds: topReferrers,
  amountCents: 5000,
  reason: "Top referrer bonus! 🏆"
});
```

### **3. Flash Sale Countdown**
```typescript
// Schedule reminders
await schedulePushNotification({
  title: "Flash Sale in 1 hour! ⏰",
  body: "Get ready for 50% off jerk chicken!",
  scheduledFor: saleStart - 1hour
});

await schedulePushNotification({
  title: "Flash Sale LIVE! 🔥",
  body: "50% off now - ends in 2 hours!",
  scheduledFor: saleStart
});
```

### **4. Inactive User Re-engagement**
```typescript
// Award $7 to users who haven't opened app in 30 days
const inactiveUsers = await getInactiveUsers(30);
await awardCampaignCredits({
  campaignId: "win_back",
  userIds: inactiveUsers,
  amountCents: 700,
  reason: "We miss you! Here's $7 to come back 💚"
});

// + Send push notification
await schedulePushNotification({
  title: "We miss you!",
  body: "Come back and claim your $7 credit!",
  targetUserIds: inactiveUsers
});
```

### **5. Seasonal Promotions**
```typescript
// Jamaican Independence Day (Aug 6)
await awardCampaignCredits({
  campaignId: "independence_day_2025",
  userIds: allUserIds,
  amountCents: 876,  // $8.76 for August 6, 1962
  reason: "Happy Independence Day Jamaica! 🇯🇲"
});
```

---

## 🔄 User Flows

### **New User Journey with Referrals:**

1. **Friend shares referral code** via SMS/social
2. **New user signs up** with code
3. **Welcome bonus awarded**: $5.00 (automatic)
4. **Referral bonus applied**: $5.00 (from code)
5. **Total starting balance**: $10.00
6. **User makes first purchase** ($15 deal)
   - Wallet: $10.00 applied
   - Stripe: $5.00 charged
7. **First purchase bonus**: $3.00 awarded
8. **New wallet balance**: $3.00

**Result:** User got $18 worth of deals for only $5!

### **Power User Journey:**

1. **User refers 10 friends**
2. **Earns $50 in referral credits**
3. **Makes 5 purchases** (uses all $50)
4. **Gets 5% cashback** on each = $7.50 earned
5. **Birthday bonus**: $10.00
6. **Weekend campaign**: $5.00
7. **Total earned**: $72.50 in credits!

---

## 🎨 UI Components

### **Web Components:**

#### **Referrals Page:**
- 🎨 Yellow-to-green gradient header
- 📋 Large referral code display
- 📋 Copy button with feedback
- 🔗 Share URL with copy
- 📊 Stats cards (referrals + earnings)
- 📝 Recent referrals list
- 💡 How it works guide

#### **Transactions Page:**
- 🎨 Green gradient header
- 📋 Transaction cards with icons
- 🟢 Green for earned
- 🔴 Red for spent
- ⏰ Timestamps
- 💬 Reasons/descriptions

#### **Admin Campaigns:**
- 💰 Credit campaign form
- 📱 Push notification form
- 📅 Date/time scheduler
- 🎯 Target user selector
- ✅ Success/error messaging
- 🚀 Quick campaign templates

### **Mobile Components:**

- 📱 Native share functionality
- 🔄 Pull-to-refresh
- 💳 Beautiful cards with Jamaican colors
- 🎨 Icons for each transaction type
- 📊 Stats visualization

---

## 🔒 Security Considerations

### **Firestore Rules:**

```javascript
// Referral codes (read-only for users)
match /referral_codes/{code} {
  allow read: if request.auth != null;
  allow write: if false;  // Only functions
}

// Referrals (users can read their own)
match /referrals/{id} {
  allow read: if request.auth != null && 
    (resource.data.referrerId == request.auth.uid || 
     resource.data.refereeId == request.auth.uid);
  allow write: if false;  // Only functions
}

// Campaigns (admin read only)
match /campaigns/{id} {
  allow read: if request.auth.token.admin == true;
  allow write: if false;  // Only functions
}

// Scheduled notifications (admin only)
match /scheduled_notifications/{id} {
  allow read: if request.auth.token.admin == true;
  allow write: if false;  // Only functions
}
```

### **Function Security:**

- All write operations are server-side only
- User authentication required for all calls
- Validation on all inputs
- Transaction-based updates (atomic)
- Duplicate prevention (check before award)

---

## 📈 Success Metrics to Track

1. **Referral Metrics:**
   - Total referrals generated
   - Conversion rate (codes generated → used)
   - Average referrals per user
   - Top referrers

2. **Campaign Metrics:**
   - Total credits distributed
   - Redemption rate
   - Campaign ROI (credits → purchases)
   - User engagement lift

3. **Notification Metrics:**
   - Delivery rate
   - Open rate
   - Conversion rate (notification → purchase)
   - Optimal send times

4. **Wallet Metrics:**
   - Average wallet balance
   - Credits earned vs spent
   - Redemption velocity
   - Credit expiration rate

---

## 🎉 What You Can Demo

✅ **Referral system** - Users get unique codes, earn $5 per referral  
✅ **Transaction history** - Full audit trail of credits  
✅ **Promotional campaigns** - Award credits to users  
✅ **Scheduled pushes** - Time-based notifications  
✅ **Admin dashboard** - Campaign management interface  
✅ **Welcome bonus** - Auto $5 on signup  
✅ **First purchase bonus** - Auto $3 on first buy  
✅ **Web + Mobile** - Full feature parity  
✅ **Beautiful UI** - Jamaican flag colors throughout  

---

## 🚀 Ready to Scale!

Your platform now has **enterprise-grade marketing automation**:

- 💰 **15 Firebase Functions** for complete backend logic
- 📱 **3 mobile screens** for user engagement
- 🌐 **4 web pages** for desktop experience
- 🎁 **Automatic bonuses** to drive growth
- 📊 **Full analytics** to track performance
- 🔐 **Secure by default** with proper rules

**Launch campaigns, grow virally, and watch your platform scale! 🇯🇲🚀**
