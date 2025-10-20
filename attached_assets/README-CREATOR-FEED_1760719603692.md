# Creator Feed - Production Implementation

## Overview
Full-screen vertical feed (9:16) for mobile with horizontal carousel for desktop. Merchants CTAs, swipe gestures, video autoplay, and analytics hooks.

## File Structure
```
apps/web/
├── lib/
│   └── imagekit.ts              # ImageKit URL builder
├── components/
│   ├── CreatorFeed.tsx          # Mobile vertical feed
│   └── CarouselDesktop.tsx      # Desktop 3-card carousel
├── app/
│   ├── page.tsx                 # Homepage (responsive)
│   └── feed/
│       └── page.tsx             # Dedicated feed page
└── types/
    └── feed.ts                  # Type exports
```

## Setup

1. **Environment Variables**
```bash
cp .env.example .env.local
# Edit .env.local with your ImageKit endpoint
NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your-id
```

2. **Dependencies (should already be installed)**
- Next.js 14
- React 18
- Tailwind CSS
- TypeScript
- react-player

3. **Run Development Server**
```bash
npm run dev
# or
pnpm dev
```

## Usage

### FeedItem Type
```typescript
type FeedItem = {
  id: string;
  mediaPath: string;        // ImageKit path
  mediaType: "video"|"image";
  caption?: string;
  merchantName: string;
  ctaUrl: string;           // Merchant URL
  tags?: string[];
  createdAt?: number;
}
```

### Analytics Hooks
```typescript
<CreatorFeed
  items={items}
  onView={(itemId) => {/* track impression */}}
  onClickShop={(itemId) => {/* track button click */}}
  onSwipeLeft={(itemId) => {/* track swipe gesture */}}
/>
```

## Acceptance Tests

### Mobile (< 768px)
- ✅ Swipe UP/DOWN changes posts
- ✅ Swipe LEFT navigates to merchant URL
- ✅ Videos autoplay when visible
- ✅ Videos pause when scrolled away
- ✅ "Shop Now" button always visible
- ✅ Button routes to correct `ctaUrl`
- ✅ Keyboard arrows work (Up/Down/Left)
- ✅ Safe area padding on iOS

### Desktop (≥ 768px)
- ✅ Shows 3-card horizontal carousel
- ✅ Videos play on hover
- ✅ Each card has "Shop Now" button
- ✅ Button routes to merchant URL
- ✅ Pagination controls if > 3 items

### Both Platforms
- ✅ ImageKit URLs constructed via `ik()` helper
- ✅ Analytics callbacks fire correctly
- ✅ Disabled state when `ctaUrl` missing
- ✅ Accessibility: aria-labels, role="button"
- ✅ TypeScript strict mode passes

## Key Features

### Gesture Detection
- Touch swipe with velocity threshold
- Debounced (300ms) to prevent double-triggers
- Prioritizes horizontal swipes for merchant nav

### Video Optimization
- IntersectionObserver for autoplay control
- Lazy loading with prefetch
- Muted autoplay (browser policy compliance)
- SSR-safe dynamic import

### Performance
- Prefetch next item media when idle
- ImageKit transformations for optimal size
- Lightweight state management (useState only)

### iOS Support
- Safe area insets (notch/home indicator)
- `pb-safe` utility class
- Proper touch event handling

## Production Checklist

- [ ] Replace mock data with real API/CMS
- [ ] Connect analytics callbacks to service (PostHog/Mixpanel/GA4)
- [ ] Add error boundaries
- [ ] Implement skeleton loaders
- [ ] Add offline support (service worker)
- [ ] Test on iOS Safari (touch gestures)
- [ ] Test on Android Chrome (swipe behavior)
- [ ] Verify merchant URL validation
- [ ] Add rate limiting for swipes
- [ ] Implement image/video CDN optimization
- [ ] Add A/B testing framework
- [ ] Monitor Core Web Vitals

## Troubleshooting

**Videos not playing:**
- Check ImageKit URL is correct
- Verify video format is supported (MP4/WebM)
- Check browser autoplay policies

**Swipe not working:**
- Ensure touch events aren't blocked by parent
- Check debounce threshold (300ms)
- Verify swipe distance > 50px

**Desktop carousel not showing:**
- Confirm viewport width ≥ 768px
- Check CSS class `hidden md:block`

**Shop Now button disabled:**
- Verify `ctaUrl` is not empty string
- Check URL format (must include protocol)

## Next Steps

1. **Backend Integration**
   - Replace mock data with API endpoint
   - Add pagination for large feeds
   - Implement real-time updates

2. **Analytics Enhancement**
   - Track scroll depth
   - Measure time per item
   - A/B test CTA button styles

3. **Monetization**
   - Add sponsored posts
   - Implement affiliate tracking
   - Revenue attribution per merchant

---

Built with Audio Jones Brand OS principles: deterministic, automated, scalable.
