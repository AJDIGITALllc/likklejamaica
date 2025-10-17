# 🎬 Partner Content Setup - Images & Videos

## 📸 **Media Assets Added**

You've uploaded **11 amazing pieces of content** for your discovery feed:

### **Images (7):**
1. **IMG_9634.png** - Festival crowd selfie (vibrant, social)
2. **IMG_9631.png** - Street vendor with customer (authentic)
3. **IMG_9632.png** - Market food exchange (community)
4. **IMG_9633.png** - Baker with pastries (professional)
5. **IMG_9630.png** - Produce vendor (farm fresh)
6. **IMG_9628.png** - Jerk chicken plate (mouthwatering)
7. **IMG_9629.png** - Outdoor dining scene (lifestyle)

### **Videos (4):**
1. **Young_vendor_slicing_*.mp4** - Vendor in action
2. **A_handheld_vertical_*_ioza7.mp4** - Food prep/cooking
3. **A_handheld_vertical_*_kk2yh.mp4** - Market walkthrough
4. **download_*.mp4** - Promotional content

---

## 🚀 **How to Add to Your Feed**

### **Option 1: Automated Script (Recommended)**

I've created a seed script that adds all your content to Firestore:

```bash
# 1. Get Firebase Admin SDK service account key
# Go to Firebase Console → Project Settings → Service Accounts
# Click "Generate New Private Key" → Save as serviceAccountKey.json

# 2. Install Firebase Admin (if not already)
npm install firebase-admin

# 3. Run the seed script
node scripts/seed-partner-content.js
```

**This will create 11 partner_content documents:**
- 7 image-based cards
- 4 video-based cards
- All with proper titles, CTAs, tags, and geo-targeting

---

### **Option 2: Firebase Console (Manual)**

Add each item manually in Firebase Console:

1. Go to **Firestore Database**
2. Create collection: `partner_content`
3. Add documents with this structure:

```javascript
{
  id: "festival-vibes",
  title: "Festival Vibes 🎉",
  subtitle: "Join the celebration",
  media: {
    type: "image",  // or "video"
    url: "/attached_assets/IMG_9634_1760630435013.png",
    thumbnail: "/path/to/thumb.png"  // for videos only
  },
  cta: {
    text: "Explore Events",
    href: "/deals?category=events"
  },
  tags: ["events", "culture", "music"],
  geo: {
    city: "Kingston",
    lat: 18.0179,
    lng: -76.8099
  },
  createdAt: [timestamp],
  active: true
}
```

---

## 📊 **Content Strategy**

### **Your 11 Partner Cards:**

| Card | Type | Focus | CTA |
|------|------|-------|-----|
| Festival Vibes | Image | Events | Explore Events |
| Street Food Paradise | Image | Food | Find Street Food |
| Market Fresh Deals | Image | Produce | Shop Local |
| Bakery Delights | Image | Desserts | View Bakeries |
| Farm Produce | Image | Retail | Shop Produce |
| Jerk Chicken Special | Image | Signature Dish | Get Jerk Chicken |
| Island Dining | Image | Lifestyle | Find Restaurants |
| Vendor Spotlight | Video | Stories | Watch More |
| Behind the Scenes | Video | Cooking | Explore More |
| Market Tour | Video | Shopping | Shop Now |
| Likkle Jamaica Stories | Video | Brand | Learn More |

---

## 🎨 **Feed Display Logic**

### **Current Carousel Behavior:**
```javascript
// In /feed page
- Load 40 deals
- Fetch partner carousel content
- Insert carousel every 6 deals

// Result:
Deal 1-6
→ [Carousel: Festival Vibes, Street Food, Market Fresh, ...]
Deal 7-12
→ [Carousel: scrolls horizontally]
Deal 13-18
...
```

### **Video Cards:**
Videos will display with:
- Thumbnail image (fallback)
- Play button overlay
- Tap to view full video
- Autoplay on scroll (optional)

---

## 🎯 **Content Placement Examples**

### **Example Feed Session:**

```
User opens /feed
↓
Sees 6 deals (Scotchies, Golden Krust, etc.)
↓
[CAROUSEL APPEARS]
→ Swipes right: Festival Vibes 🎉
→ Swipes right: Street Food Paradise 🍲
→ Swipes right: Jerk Chicken Special 🔥
→ Taps "Get Jerk Chicken" → /deals?tags=jerk
↓
Continues scrolling 6 more deals
↓
[CAROUSEL APPEARS AGAIN]
→ Now shows: Vendor Spotlight 🎬 (VIDEO)
→ Taps to play → watches vendor slice fruit
→ Inspired to make a purchase!
```

---

## 🔥 **Advanced Features to Add**

### **1. Video Autoplay on Scroll**

```javascript
// In Carousel component
<video
  src={content.media.url}
  autoPlay={inView}  // When visible
  muted
  loop
  playsInline
/>
```

### **2. Engagement Tracking**

Track carousel interactions:
```javascript
// When user taps carousel card
await recordCarouselClick({
  contentId: 'festival-vibes',
  userId: currentUser.uid,
  cta: '/deals?category=events'
});
```

### **3. A/B Testing**

Test different content:
```javascript
// Show different carousels to different users
const variant = userId % 2 === 0 ? 'images' : 'videos';
const content = await getCarousel({ type: variant });
```

### **4. Personalization**

Show relevant content:
```javascript
// Filter by user's city
const content = await getCarousel({ 
  city: userLocation.city,
  tags: userPreferences.tags 
});
```

---

## 📱 **Mobile Video Support**

### **For Expo/React Native:**

```javascript
// Install expo-av for video playback
import { Video } from 'expo-av';

<Video
  source={{ uri: content.media.url }}
  style={styles.video}
  resizeMode="cover"
  shouldPlay={focused}
  isLooping
  isMuted
/>
```

### **For Web:**

```javascript
// Use HTML5 video element
<video
  src={content.media.url}
  poster={content.media.thumbnail}
  controls
  className="w-full h-48 object-cover rounded-lg"
/>
```

---

## 🎬 **Content Guidelines**

### **Image Best Practices:**
✅ **Vertical format** (9:16 or 4:5) - mobile-first  
✅ **High resolution** - 1080px+ width  
✅ **Authentic moments** - real people, real food  
✅ **Vibrant colors** - match Jamaican flag theme  
✅ **Action shots** - people interacting, not posed  

### **Video Best Practices:**
✅ **Short clips** - 5-15 seconds max  
✅ **Vertical format** - 9:16 for mobile  
✅ **No audio required** - many watch muted  
✅ **Hook in 1 second** - grab attention fast  
✅ **Clear CTA** - where to go next  

---

## 📈 **Success Metrics**

### **Track These KPIs:**

**Engagement:**
- Carousel view rate (% of users who see it)
- Swipe rate (% who interact)
- Click-through rate (% who tap CTA)
- Video completion rate (% who watch full video)

**Conversions:**
- Deals viewed from carousel
- Purchases from carousel traffic
- Revenue attributed to carousel

**Queries:**

```javascript
// Most effective content
db.collection('carousel_clicks')
  .where('timestamp', '>', thirtyDaysAgo)
  .orderBy('conversions', 'desc')
  .limit(10);

// Video vs Image performance
const imageClicks = await getClicksByType('image');
const videoClicks = await getClicksByType('video');
const winner = videoClicks > imageClicks ? 'video' : 'image';
```

---

## 🚀 **Deployment Checklist**

- [ ] Upload all images/videos to Firebase Storage or CDN
- [ ] Update URLs in partner_content documents
- [ ] Test carousel on web (/feed)
- [ ] Test carousel on mobile
- [ ] Verify video playback
- [ ] Check image loading speed
- [ ] Test CTAs link to correct pages
- [ ] Enable analytics tracking
- [ ] Monitor performance

---

## 💡 **Content Ideas for Future**

### **Video Series:**
1. **"Meet the Merchant"** - 30sec vendor interviews
2. **"Dish of the Day"** - Food prep videos
3. **"Market Walks"** - POV shopping tours
4. **"Customer Reviews"** - User testimonials
5. **"Behind the Scenes"** - Kitchen/prep areas

### **Image Campaigns:**
1. **"Fan Favorites"** - User-submitted food photos
2. **"Throwback Thursday"** - Historical Jamaican culture
3. **"New This Week"** - Fresh deal announcements
4. **"Staff Picks"** - Curated recommendations
5. **"Local Heroes"** - Feature small businesses

---

## 🎉 **Your Content is Ready!**

**You have:**
✅ 7 stunning images of Jamaican culture/food  
✅ 4 engaging videos showing real experiences  
✅ Automated seed script to add to Firestore  
✅ Complete carousel system (web + mobile)  
✅ Smart geo-targeting and tagging  

**Run the seed script and your feed comes alive! 🔥🇯🇲**

---

## 🔗 **Quick Links**

- **Seed Script:** `scripts/seed-partner-content.js`
- **Feed Page:** `/feed` (web) or feed screen (mobile)
- **Carousel Component:** `Carousel.tsx` / `FeedCarousel.tsx`
- **Partner Content Function:** `getPartnerCarousel`
- **Media Assets:** `attached_assets/` folder

**Your discovery feed is now a visual powerhouse! 🚀📱🎬**
