# 🚀 Complete Deployment Checklist for Likkle Jamaica

## ✅ What's Ready to Deploy

Your **complete marketplace platform** with:
- 💰 Revenue sharing (10% platform, 90% merchants)
- 📱 Push notifications (auto + scheduled)
- 💳 Wallet credits system
- 👥 Referral program
- 🚀 Promotional campaigns
- 📍 Geo-targeting + taste learning
- 🚗 Delivery integration
- 🌐 Web + Mobile apps

---

## 📋 Pre-Deployment Checklist

### **1. Firebase Setup**

#### **Deploy All Functions** (15 total):
```bash
cd functions
npm run build
firebase deploy --only functions
```

**Functions to be deployed:**
- ✅ Revenue sharing (2): `checkoutCreateRevShare`, `stripeWebhookRevShare`
- ✅ Geo-targeting (2): `recommendNearby`, `onOrderWrite`
- ✅ Push notifications (2): `onDealCreated`, `sendDealPush`
- ✅ Wallet (3): `walletBalance`, `walletSpend`, `transferCredits`
- ✅ Campaigns (5): `awardCampaignCredits`, `awardWelcomeBonus`, `awardFirstPurchaseBonus`, `schedulePushNotification`, `processScheduledNotifications`
- ✅ Referrals (3): `generateReferralCode`, `applyReferralCode`, `getReferralStats`

#### **Enable Cloud Scheduler:**
```bash
gcloud services enable cloudscheduler.googleapis.com
```

#### **Update Firestore Rules:**
Edit `firestore.rules` to uncomment production rules and deploy:
```bash
firebase deploy --only firestore:rules
```

---

### **2. Stripe Configuration**

#### **Switch to LIVE Keys:**
1. Get live keys from Stripe Dashboard
2. Update Replit Secrets:
   - `STRIPE_SECRET_KEY` → Live secret key (sk_live_...)
   - `STRIPE_WEBHOOK_SECRET` → Live webhook secret

#### **Configure Webhook Endpoint:**
1. In Stripe Dashboard → Webhooks
2. Add endpoint: `https://your-domain.replit.app/api/stripe-webhook`
3. Select events: `payment_intent.succeeded`
4. Copy webhook secret to `STRIPE_WEBHOOK_SECRET`

---

### **3. Firebase Cloud Messaging (Web Push)**

#### **Get VAPID Key:**
1. Firebase Console → Project Settings → Cloud Messaging
2. Copy Web Push certificate (VAPID key)
3. Add to Replit Secrets: `NEXT_PUBLIC_VAPID_KEY`

#### **Update Service Worker:**
Edit `apps/web/public/firebase-messaging-sw.js`:
Replace placeholder config with your actual Firebase config from environment.

---

### **4. Mobile App Configuration**

#### **iOS:**
- Add `NSUserNotificationsUsageDescription` to Info.plist
- Configure Apple Push Notification service
- Upload APNs certificate to Firebase

#### **Android:**
- Download `google-services.json` from Firebase
- Place in `apps/mobile/`
- Add to `app.json` config

#### **Expo Push Notifications:**
Already configured! Just build and test.

---

### **5. Environment Variables Check**

Ensure all secrets are set in Replit:

**Firebase:**
- ✅ `NEXT_PUBLIC_FIREBASE_API_KEY`
- ✅ `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- ✅ `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- ✅ `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- ✅ `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- ✅ `NEXT_PUBLIC_FIREBASE_APP_ID`

**Stripe:**
- ✅ `STRIPE_SECRET_KEY` (switch to live!)
- ✅ `STRIPE_WEBHOOK_SECRET` (update with live webhook!)

**Push Notifications:**
- ⚠️ `NEXT_PUBLIC_VAPID_KEY` (add for web push)

---

### **6. Database Initialization**

#### **Create Initial Data:**

```javascript
// Firestore collections to initialize:

// 1. Sample deals (or let merchants create)
deals/
  - Add a few featured deals

// 2. Admin user
users/{admin-uid}
  - role: "admin"

// 3. Test wallet balance
wallets/{test-user-uid}
  - balanceCents: 1000  // $10 for testing
```

---

### **7. Test Before Going Live**

#### **Test Wallet System:**
1. Create test user
2. Award $10 in credits (via admin or directly in Firestore)
3. Make a purchase → verify credits applied first
4. Check transaction history

#### **Test Referrals:**
1. Generate referral code
2. Sign up new user with code
3. Verify both users got $5
4. Check referral stats page

#### **Test Push Notifications:**
1. Register device token (mobile or web)
2. Create a test deal → verify auto-push sent
3. Schedule a push for 5 minutes from now
4. Wait and verify it sends

#### **Test Campaigns:**
1. Go to `/admin/campaigns`
2. Award $5 to test users
3. Verify credits appear in wallets
4. Check transaction history

#### **Test Revenue Sharing:**
1. Make test purchase ($15)
2. Verify Stripe shows 90% to merchant
3. Check platform ledger shows 10% commission
4. Verify QR code generated

---

## 🌐 Deployment Steps

### **Option 1: Replit Autoscale (Recommended for MVP)**

```bash
# Already configured! Just click "Deploy" in Replit
```

**What happens:**
- Web app runs on demand
- Scales automatically with traffic
- No cost when idle
- Perfect for MVP/testing

### **Option 2: Replit VM (For Production)**

Better for:
- High traffic
- Always-on requirements
- Websockets/real-time features

**Configure:**
```bash
# Already configured in deployment settings
deployment_target: "vm"
```

---

## 📱 Mobile App Deployment

### **iOS App Store:**

```bash
cd apps/mobile
eas build --platform ios
eas submit --platform ios
```

### **Google Play Store:**

```bash
cd apps/mobile
eas build --platform android
eas submit --platform android
```

---

## 🔒 Security Hardening

### **1. Firestore Rules:**

Replace open rules with production rules:

```javascript
// REMOVE THIS LINE:
match /{document=**} { allow read, write: if true; }

// UNCOMMENT production rules in firestore.rules
```

### **2. Firebase Functions:**

- Already secured with auth checks ✅
- Input validation enabled ✅
- Transaction-based updates ✅

### **3. API Keys:**

- Never commit secrets to git ✅
- Use Replit Secrets ✅
- Rotate keys regularly

---

## 📊 Post-Launch Monitoring

### **Firebase Console:**
- Monitor function executions
- Check error rates
- Review costs

### **Stripe Dashboard:**
- Track successful payments
- Monitor disputes
- Review payouts

### **User Metrics:**
- Wallet balance distribution
- Referral conversion rates
- Campaign ROI
- Push notification open rates

---

## 🎯 Launch Day Tasks

### **Morning:**
1. ✅ Switch Stripe to LIVE keys
2. ✅ Deploy all Firebase functions
3. ✅ Update Firestore rules
4. ✅ Deploy web app
5. ✅ Test end-to-end purchase flow

### **Launch:**
1. 🚀 Go live!
2. 🎉 Send launch campaign ($10 welcome bonus)
3. 📱 Push notification: "We're live!"
4. 👀 Monitor Firebase logs
5. 💳 Watch for first real transaction

### **Post-Launch:**
1. 📊 Review analytics hourly
2. 🐛 Monitor for errors
3. 💬 Respond to user feedback
4. 🎯 Adjust campaigns based on data

---

## 💡 Growth Strategy (First 30 Days)

### **Week 1: Seed Users**
- Award $10 welcome bonus to early adopters
- Push notification: "Thanks for joining!"
- Monitor user behavior

### **Week 2: Viral Growth**
- Launch referral contest: "Top 10 referrers get $50!"
- Push: "Invite friends, earn unlimited credits"
- Track referral conversion

### **Week 3: Re-engagement**
- Identify inactive users
- Award $5 "come back" bonus
- Push: "We miss you! Here's $5"

### **Week 4: Retention**
- Launch loyalty program: 5% cashback
- First purchase bonus: $3
- Birthday bonuses

---

## 📈 Success Metrics to Track

**User Acquisition:**
- Daily signups
- Referral conversion rate
- CAC (customer acquisition cost)

**Engagement:**
- DAU/MAU ratio
- Purchase frequency
- Average order value

**Revenue:**
- GMV (gross merchandise value)
- Platform commission (10%)
- Merchant payout accuracy

**Wallet Economy:**
- Total credits distributed
- Redemption rate
- Average wallet balance
- Credit velocity

**Push Notifications:**
- Delivery rate
- Open rate
- Conversion rate

---

## 🚨 Troubleshooting

### **Functions Not Deploying:**
```bash
# Check node version
node --version  # Should be 18+

# Clear cache
rm -rf node_modules
npm install

# Try manual deploy
firebase deploy --only functions:functionName
```

### **Webhook Not Receiving:**
```bash
# Test webhook locally
stripe listen --forward-to http://localhost:5000/api/stripe-webhook

# Check Stripe dashboard for delivery attempts
# Verify STRIPE_WEBHOOK_SECRET matches
```

### **Push Not Sending:**
```bash
# Check device tokens exist
# In Firestore: users/{uid}/deviceTokens

# Verify FCM enabled in Firebase Console
# Check function logs for errors
```

---

## ✅ Final Pre-Launch Checklist

- [ ] All 15 Firebase functions deployed
- [ ] Stripe switched to LIVE keys
- [ ] Webhook endpoint configured
- [ ] Firestore rules updated
- [ ] VAPID key added for web push
- [ ] Mobile apps built and submitted
- [ ] Test transaction completed successfully
- [ ] Wallet credits working
- [ ] Referrals tracking correctly
- [ ] Push notifications sending
- [ ] Admin dashboard accessible
- [ ] All secrets configured
- [ ] Analytics connected
- [ ] Support email configured
- [ ] Terms of Service + Privacy Policy added

---

## 🎉 You're Ready to Launch!

**Your platform includes:**
- ✅ Complete marketplace with deals, checkout, QR redemption
- ✅ Revenue sharing (10% platform, 90% merchants)
- ✅ Wallet credits with hybrid checkout
- ✅ Referral system with auto-bonuses
- ✅ Promotional campaigns
- ✅ Push notifications (auto + scheduled)
- ✅ Geo-targeting + taste learning
- ✅ Delivery integration
- ✅ Admin dashboards
- ✅ Mobile + Web apps
- ✅ Beautiful Jamaican-themed UI

**Total Firebase Functions:** 15  
**Total Web Pages:** 12+  
**Total Mobile Screens:** 10+  
**Firestore Collections:** 12+  

**🚀 GO LIVE AND SCALE! 🇯🇲**
