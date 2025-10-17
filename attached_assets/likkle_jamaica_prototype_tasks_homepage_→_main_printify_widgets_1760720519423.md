# Goal
Integrate all prototype components and deployment instructions into one consolidated build spec for the **Likkle Jamaica Investor Prototype**.

---

## Components Included
1. **Global Button Component** — brand-styled reusable button.
2. **Creator Feed Implementation Guide** — step-by-step feed integration and testing.
3. **Creator Feed README** — production-ready reference.
4. **Homepage + Printify + Widget Plan** — full prototype execution.

---

## 1️⃣ Global Button Component
```tsx
// components/Button.tsx
export default function Button({
  label = "Shop Now",
  onClick,
  className = "",
}: {
  label?: string;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button onClick={onClick} className={`lj-btn ${className}`}>
      {label}
    </button>
  );
}

/* globals.css — Likkle Jamaica global button */
.lj-btn {
  padding: 1.1em 2em;
  border: 2px solid #000000;
  font-size: 15px;
  color: #000000;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s;
  border-radius: 12px;
  background-color: #FFD34F; /* gold */
  font-weight: bolder;
  box-shadow: 0 2px 0 2px #000000;
}

.lj-btn:before {
  content: "";
  position: absolute;
  width: 100px;
  height: 120%;
  background-color: #187A3C; /* green */
  top: 50%;
  transform: skewX(30deg) translate(-150%, -50%);
  transition: all 0.5s;
}

.lj-btn:hover {
  background-color: #000000; /* black */
  color: #FFFFFF; /* white */
  box-shadow: 0 2px 0 2px #187A3C;
}

.lj-btn:hover::before {
  transform: skewX(30deg) translate(150%, -50%);
  transition-delay: 0.1s;
}

.lj-btn:active {
  transform: scale(0.95);
}
```

---

## 2️⃣ Creator Feed Implementation Guide
### Environment Setup
```bash
NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/audiojones
```
Ensure ImageKit webhook works on Replit.

### File Structure
```
apps/web/
├── lib/imagekit.ts
├── components/CreatorFeed.tsx
├── components/CarouselDesktop.tsx
├── components/Button.tsx
├── app/feed/page.tsx
└── app/page.tsx
```

### Tailwind Config
```ts
export default {
  theme: {
    extend: {
      padding: { safe: 'env(safe-area-inset-bottom)' }
    }
  }
}
```

### Run and Verify
- `/` responsive homepage
- `/feed` vertical creator feed

Confirm:
- Swipe up/down → next/previous
- Swipe left → merchant CTA
- Autoplay/pause video correctly
- Buttons route properly

### Replace Mock Data
```ts
const mockFeedItems = [{
  id: "1",
  mediaPath: "/lj/seed/patty.mp4",
  mediaType: "video",
  caption: "Fresh Jamaican Patties!",
  merchantName: "Kingston Bites",
  ctaUrl: "/merchants/kingston-bites",
}];
```

### Integrate Button
```tsx
<Button label="Shop Now" onClick={() => window.location.href = item.ctaUrl} />
```

---

## 3️⃣ Creator Feed README (summary)
### Overview
- Full-screen 9:16 vertical feed for mobile
- 3-card carousel for desktop
- Merchant CTAs, swipe gestures, video autoplay, analytics hooks

### Acceptance
- Swipe UP/DOWN changes post
- Swipe LEFT opens merchant URL
- Autoplay on view, pause off-screen
- Shop Now always routes to `ctaUrl`
- TypeScript strict mode passes

### Production Steps
1. Replace mock data with API.
2. Connect analytics.
3. Add sponsored post support.
4. Add rate limiting for gestures.

---

## 4️⃣ Homepage, Search Bar, Printify & Widget Plan
### Add Global Search Bar
Add a simple responsive search bar to the homepage hero section to let users find merchants, deals, or experiences.

```tsx
// components/SearchBar.tsx
export default function SearchBar({ placeholder = "Search Likkle Jamaica...", onSearch }: { placeholder?: string; onSearch?: (query: string) => void }) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const query = (e.currentTarget.elements.namedItem('search') as HTMLInputElement).value;
    onSearch?.(query);
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center w-full max-w-xl mx-auto mt-4 bg-white rounded-full shadow-md overflow-hidden">
      <input
        type="text"
        name="search"
        placeholder={placeholder}
        className="flex-grow px-4 py-3 text-black focus:outline-none"
      />
      <button type="submit" className="px-6 py-3 bg-[#187A3C] text-white font-bold hover:bg-[#FFD34F] hover:text-black transition-all">Search</button>
    </form>
  );
}
```

**Integration Example:**
```tsx
import SearchBar from "@/components/SearchBar";

<section className="hero bg-black text-white py-12 text-center">
  <h1 className="font-anton text-4xl mb-4">Discover the Best of Jamaica</h1>
  <SearchBar onSearch={(query) => console.log('Searching for:', query)} />
</section>
```

**Design Notes:**
- Uses brand colors: green (#187A3C) and gold (#FFD34F).
- Full-width on mobile, max-width 600px center-aligned on desktop.
- Can later connect to merchant API or Firestore collection for live search results.

---

## 4️⃣ Homepage, Printify & Widget Plan
### Promote /enhanced → main
- Backup `page.tsx` → `_page.legacy.tsx`
- Move `enhanced/page.tsx` → `page.tsx`

### Printify Embed (prototype)
```tsx
export default function PrintifyEmbed({ url }: { url: string }) {
  return (
    <section className="w-full">
      <iframe src={url} className="w-full" style={{height:"1600px", border:0}} title="Likkle Jamaica Merch" />
      <div className="p-3 text-center"><a className="underline" href={url} target="_blank">Open merch store</a></div>
    </section>
  );
}
```

### Common Ninja Embed
```tsx
export default function CommonNinjaEmbed({ widgetId }: { widgetId: string }) {
  return (
    <section className="w-full">
      <script async src="https://cdn.commonninja.com/sdk/latest/commonninja.js"></script>
      <div className="commonninja_component" data-cid={widgetId} />
    </section>
  );
}
```

### Widget Schema (future)
Firestore collection `widgets` → `{ id, type, title, props, order, active }`.
Supports `carousel`, `deal-grid`, `map`, `video-feed`, `embed`.

### Vertical Feed MVP
- Local data array
- 9:16 media from ImageKit `/lj/seed/`
- Swipe up/down → post, left → merchant

---

## 5️⃣ QA Checklist
- Lighthouse ≥ 80 performance
- Correct 9:16 crop
- No 404 or console errors
- Replit build succeeds

---

## 6️⃣ Delivery for Investors
- Live demo URL
- README + Loom walkthrough
- Screens of hero, merch, feed, widgets

---

## Environment Summary
- `IMAGEKIT_PUBLIC_KEY`
- `IMAGEKIT_PRIVATE_KEY`
- `IMAGEKIT_URL_ENDPOINT`
- `NEXT_PUBLIC_PRINTIFY_POPUP_URL`
- `PRINTIFY_API_KEY`
- `PRINTIFY_SHOP_ID`

---

**Outcome:** unified, investor-ready build with functional homepage, Printify merch section, custom widgets, and Creator Feed.

