# 🔥 Social Discovery Feed - Complete Guide

## 🎯 What Was Added

Your Likkle Jamaica platform now has **Instagram-style social engagement** features:

### **New Features:**
- ❤️ **Likes** - Users can like deals (toggle heart)
- ⭐ **Reviews** - 5-star ratings with text reviews
- ↗️ **Shares** - Track deal sharing (web share API + native)
- 🎡 **Partner Carousel** - Horizontal scrolling partner content
- 📱 **Discovery Feed** - Social feed mixing deals + carousels

---

## 🏗️ Architecture

### **4 New Firebase Functions:**

1. **`toggleLike`** - Toggle like/unlike for a deal
   - Creates/deletes entry in `likes` collection
   - Updates `likeCount` on deal atomically
   - Transactional for accuracy

2. **`addReview`** - Add review with star rating
   - Writes to `deals/{dealId}/reviews` subcollection
   - Updates rolling stats: `reviewStats{count, total, avg}`
   - Validates rating 1-5

3. **`recordShare`** - Track deal shares
   - Records share in `shares` collection
   - Increments `shareCount` on deal
   - Tracks channel (web-share, native-share, etc)

4. **`getPartnerCarousel`** - Fetch partner content
   - Returns partner content for carousel
   - Supports filtering by tag/city
   - Limit 10-20 items

---

## 📊 New Firestore Collections

### **`likes/{likeId}`**
```json
{
  "dealId": "deal-123",
  "uid": "user-456",
  "createdAt": "2025-10-16T12:00:00Z"
}
```
**Document ID format:** `{dealId}_{uid}`

### **`deals/{dealId}/reviews/{reviewId}`**
```json
{
  "uid": "user-456",
  "rating": 5,
  "text": "Amazing jerk chicken!",
  "createdAt": "2025-10-16T12:00:00Z"
}
```

### **`deals/{dealId}` (updated fields)**
```json
{
  "likeCount": 42,
  "shareCount": 18,
  "reviewStats": {
    "count": 12,
    "total": 58,
    "avg": 4.8
  }
}
```

### **`shares/{shareId}`**
```json
{
  "dealId": "deal-123",
  "uid": "user-456",
  "channel": "web-share",
  "createdAt": "2025-10-16T12:00:00Z"
}
```

### **`partner_content/{partnerId}`**
```json
{
  "title": "Appleton Estate Tour",
  "media": {
    "url": "https://example.com/image.jpg"
  },
  "cta": {
    "href": "/deals/appleton-tour"
  },
  "tags": ["rum", "tour"],
  "geo": {
    "city": "Kingston"
  },
  "createdAt": "2025-10-16T12:00:00Z"
}
```

---

## 💻 Components Created

### **Web Components:**

#### **`FeedDealCard.tsx`** - Deal card with social actions
- ❤️ Like button with count
- ↗️ Share button (uses Web Share API)
- ⭐ Star rating display
- 🔗 "View Deal" link

#### **`Carousel.tsx`** - Horizontal scrolling carousel
- Scroll snap behavior
- Touch-friendly scrolling
- Partner content cards
- Responsive width (80% of viewport per card)

#### **`/feed/page.tsx`** - Discovery feed
- Loads 40 recent deals
- Fetches partner carousel
- Inserts carousel every 6 deals
- Pull-to-refresh (on mobile via component)

### **Mobile Components:**

#### **`FeedDealCard.tsx`** - Native deal card
- ❤️ Like toggle
- ↗️ Native share (Share.share)
- ✎ Review button → opens modal
- ⭐ Rating display

#### **`FeedCarousel.tsx`** - Horizontal FlatList
- Native horizontal scrolling
- Partner content cards
- 200px wide cards
- Snap behavior

#### **`ReviewModal.tsx`** - Star rating modal
- 5-star tap selection
- Optional text review
- Submit/Cancel buttons
- Loading state

#### **`/feed/index.tsx`** - Mobile feed screen
- Pull-to-refresh
- Mixes deals + carousels
- Loading state
- Empty state

---

## 🚀 How to Use

### **1. Deploy Functions:**

```bash
cd functions
npm run build
firebase deploy --only functions
```

New functions deployed:
- `toggleLike` ✅
- `addReview` ✅
- `recordShare` ✅
- `getPartnerCarousel` ✅

### **2. Add Partner Content (Optional):**

Create sample partner content in Firestore:

```javascript
// In Firebase Console or admin SDK
await db.collection("partner_content").add({
  title: "Bob Marley Museum",
  media: {
    url: "https://example.com/bob-marley.jpg"
  },
  cta: {
    href: "/deals/bob-marley-tour"
  },
  tags: ["music", "culture"],
  geo: {
    city: "Kingston"
  },
  createdAt: new Date()
});
```

### **3. Test Feed:**

**Web:**
- Visit `/feed`
- See deals with like/share buttons
- Every 6 deals, see partner carousel
- Click hearts, share deals, view ratings

**Mobile:**
- Navigate to feed screen
- Tap hearts to like
- Tap "Share" for native sharing
- Tap "Review" to open star rating modal
- Scroll carousel horizontally

---

## 🎯 User Flows

### **Like a Deal:**
```
User sees deal in feed
→ Taps heart ♡
→ Heart fills ♥
→ likeCount increments
→ Like saved to Firestore
```

### **Review a Deal:**
```
User taps "Review" button
→ Modal opens with 5 stars
→ Taps stars to select rating (1-5)
→ Optionally adds text review
→ Taps "Submit"
→ Review saved to Firestore
→ Deal's avg rating updates automatically
```

### **Share a Deal:**
```
User taps "Share" button
→ Native share dialog opens
→ User shares to Instagram/WhatsApp/etc
→ Share tracked in Firestore
→ shareCount increments
```

### **Discovery Feed:**
```
User opens /feed
→ Sees recent deals
→ Likes, shares, reviews deals
→ Scrolls down
→ Sees partner carousel every 6 deals
→ Swipes carousel horizontally
→ Taps partner card to learn more
→ Continues scrolling feed
```

---

## 📱 Navigation

Updated navigation to include Feed:

**Web:**
- Deals → Feed 🔥 → Search → Chat → Wallet → Referrals

**Mobile:**
- Add feed to your bottom tab navigator or drawer

---

## 🎨 Design Notes

### **Carousel Animation (Figma):**

If designing this in Figma:
1. Create **Interactive Component** with carousel frames
2. Add **Smart Animate** between variants
3. Use **"On Drag"** trigger for horizontal scrolling
4. Set **Overflow Behavior → Horizontal Scrolling**
5. Enable **Scroll Snap** for card alignment

**Also called:**
- Animated Carousel
- Swipeable Card Slider
- Horizontal Story Feed
- Reels Row

### **Social Engagement Patterns:**

Follows familiar patterns from:
- Instagram (likes, carousel)
- TikTok (swipeable feed)
- Yelp (star reviews)
- Facebook (share counts)

---

## 📊 Analytics to Track

### **Engagement Metrics:**
- Like rate (likes / views)
- Share rate (shares / views)
- Review rate (reviews / purchases)
- Average rating per deal
- Carousel interaction rate

### **Popular Content:**
- Most liked deals
- Most shared deals
- Highest rated deals
- Most reviewed deals

### **Queries:**

**Top Liked Deals:**
```javascript
await db.collection("deals")
  .orderBy("likeCount", "desc")
  .limit(10)
  .get();
```

**Top Rated Deals:**
```javascript
await db.collection("deals")
  .orderBy("reviewStats.avg", "desc")
  .where("reviewStats.count", ">=", 5) // Min 5 reviews
  .limit(10)
  .get();
```

**User's Liked Deals:**
```javascript
const likes = await db.collection("likes")
  .where("uid", "==", userId)
  .get();
  
const dealIds = likes.docs.map(d => d.data().dealId);
```

---

## 🔐 Security Rules

Production Firestore rules (uncommented in `firestore.rules`):

```javascript
match /deals/{dealId} {
  allow read: if true;
  allow update: if request.auth != null;
  
  match /reviews/{reviewId} {
    allow create: if request.auth != null && 
      request.resource.data.rating >= 1 && 
      request.resource.data.rating <= 5;
    allow read: if true;
  }
}

match /likes/{likeId} {
  allow read: if request.auth != null;
  allow create, delete: if request.auth != null;
}

match /shares/{shareId} {
  allow create: if request.auth != null;
  allow read: if request.auth != null;
}

match /partner_content/{id} {
  allow read: if true;
}
```

---

## 💡 Advanced Features to Add

### **1. User Profiles with Social Stats:**
```javascript
users/{uid} {
  stats: {
    likesGiven: 42,
    reviewsWritten: 8,
    sharesCount: 15
  }
}
```

### **2. Review Photos:**
```javascript
reviews/{reviewId} {
  photos: ["url1", "url2", "url3"]
}
```

### **3. Helpful Reviews:**
```javascript
reviews/{reviewId} {
  helpfulCount: 12  // users can mark reviews as helpful
}
```

### **4. Follow System:**
```javascript
// User can follow merchants
follows/{followId} {
  followerId: "user-123",
  merchantId: "merchant-456"
}

// Notify on new deals from followed merchants
```

### **5. Social Feed Algorithm:**
```javascript
// Score deals for feed based on:
- Personal: deals from followed merchants
- Social proof: high like/share count
- Trending: recent engagement spike
- Geo: nearby deals
- Taste: matching user preferences
```

### **6. Activity Feed:**
```javascript
activity/{activityId} {
  type: "friend_liked",  // or "friend_reviewed"
  friendId: "user-789",
  dealId: "deal-123",
  createdAt: timestamp
}

// "Your friend Sarah liked Scotchies Jerk Chicken"
```

---

## 🎯 Marketing Use Cases

### **1. Social Proof:**
Display high engagement:
- "500+ people liked this deal"
- "4.9★ from 120 reviews"
- "Shared 200 times this week"

### **2. FOMO (Fear of Missing Out):**
- "Trending now 🔥 50 likes in last hour"
- "Almost sold out - 8 left"
- "92% of reviewers recommend this"

### **3. User-Generated Content:**
Encourage reviews:
- Award $1 credit for first review
- Feature "Review of the Week"
- Badges for top reviewers

### **4. Viral Sharing:**
Incentivize shares:
- "Share for a chance to win"
- "Share with 3 friends, get $5"
- Track referral conversions from shares

---

## 🧪 Testing Checklist

### **Web:**
- [ ] Visit `/feed` and see deals
- [ ] Click heart to like → count increments
- [ ] Click Share → web share dialog opens
- [ ] See star ratings on deals
- [ ] Carousel appears every 6 deals
- [ ] Carousel scrolls horizontally
- [ ] Partner cards have images and CTAs

### **Mobile:**
- [ ] Open feed screen
- [ ] Tap heart to like
- [ ] Tap Share → native share opens
- [ ] Tap Review → modal opens
- [ ] Select stars (1-5)
- [ ] Submit review
- [ ] Pull to refresh
- [ ] Carousel scrolls with FlatList
- [ ] All images load

### **Functions:**
- [ ] `toggleLike` - like/unlike works
- [ ] `addReview` - review saved, stats updated
- [ ] `recordShare` - share tracked
- [ ] `getPartnerCarousel` - returns content

---

## 📈 Success Metrics

**Launch Goals (Week 1):**
- 50% of users like at least 1 deal
- 20% of users share at least 1 deal
- 10% of users write a review
- 2+ carousel interactions per session

**Growth Goals (Month 1):**
- 1000+ total likes
- 200+ reviews written
- 4.5+ average deal rating
- 500+ shares tracked

**Viral Coefficient:**
```
shares × conversion_rate = viral growth
500 shares × 10% = 50 new users from social
```

---

## 🎉 What You Can Demo

✅ **Discovery Feed** - Instagram-style deal feed  
✅ **Social Engagement** - Likes, reviews, shares  
✅ **Partner Carousel** - Horizontal scrolling content  
✅ **Star Ratings** - 5-star review system  
✅ **Share Tracking** - Measure viral growth  
✅ **Mobile + Web** - Full feature parity  
✅ **Beautiful UI** - Jamaican colors, smooth animations  

---

## 🚀 Ready to Launch!

Your platform now has:
- 💰 Revenue sharing
- 💳 Wallet credits
- 👥 Referrals
- 📍 Geo-targeting
- 📱 Push notifications
- **❤️ Social engagement** ← New!
- **⭐ Reviews & ratings** ← New!
- **🎡 Partner carousel** ← New!
- **📱 Discovery feed** ← New!

**Total Firebase Functions:** 19 (15 + 4 new)

**You have a complete social marketplace! 🎊🇯🇲**
