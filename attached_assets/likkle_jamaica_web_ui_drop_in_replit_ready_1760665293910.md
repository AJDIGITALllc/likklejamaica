# Likkle Jamaica – Web UI Drop‑In (Replit Ready)

This one‑paste guide gives you everything to wire the new UI (hero carousel, animated partner logo marquee, social 9:16 video carousel, chatbot bubble, Caribbean icon set, copy) into a Next.js app on **Replit**. You’ll upload the ZIPs you shared; paths below assume a Next.js App Router project.

---

## 0) Prereqs
- Node 18+ (Replit image is fine) and **pnpm**.
- Next.js 14/15 with App Router (`/app`).
- Tailwind (optional but recommended). If you don’t use Tailwind, keep the CSS modules included here.

```bash
# in Replit shell
npm i -g pnpm
pnpm i
```

---

## 1) Folder Layout (where to unpack your ZIPs)
Upload each ZIP in Replit, then unzip and move to these locations:

```
public/
  assets/
    hero/                      <-- Likkle_Jamaica_Hero_Carousel.zip (JPG/PNG/WEBP)
    partners/                  <-- Likkle_Jamaica_Partner_Logos.zip (SVG/PNG)
    products/                  <-- Likkle_Jamaica_Product_Image_Mockups.zip
    videos/                    <-- Likkle_Jamaica_Vertical_Videos.zip (mp4/webm 9:16)
    icons/                     <-- Likkle__Jamaica_Icons_Folder.zip (SVG)
    merch/                     <-- Lickle_Jamaica_Merch_Mockups.zip
    wallpaper/likkle-wall.png  <-- seamless wallpaper you selected
  natty-avatar.svg             <-- chatbot avatar (from icons or custom)
```

**Replit shell helper** (adjust names if needed):
```bash
unzip Likkle_Jamaica_Hero_Carousel.zip -d public/assets/hero
unzip Likkle_Jamaica_Partner_Logos.zip -d public/assets/partners
unzip Likkle_Jamaica_Product_Image_Mockups.zip -d public/assets/products
unzip Likkle_Jamaica_Vertical_Videos.zip -d public/assets/videos
unzip Likkle__Jamaica_Icons_Folder.zip -d public/assets/icons
unzip Lickle_Jamaica_Merch_Mockups.zip -d public/assets/merch
```

---

## 2) Theme Tokens (Caribbean‑warm, not tied to any brand)
Create `styles/theme.css`:
```css
:root{
  --irie-green:#1FA97A;   /* seafoam/plantain */
  --irie-gold:#FFC247;    /* sunshine */
  --irie-red:#E44F3B;     /* scotch bonnet */
  --irie-deep:#0B2E2A;    /* deep teal */
  --irie-sand:#F6F0E6;    /* warm sand */
}
body{background:var(--irie-sand); color:#121212;}
```
Add to your root layout (e.g., `app/layout.tsx`):
```tsx
import "@/styles/theme.css";
```

Optional subtle background: in your root `<body>` style add `background-image:url('/assets/wallpaper/likkle-wall.png'); background-size: 400px; opacity: 0.98;`.

---

## 3) Components
Create all files below. If you don’t use `@/` import alias, switch to relative `../../` paths.

### 3.1 HeroCarousel (16:9 images)
`components/HeroCarousel.tsx`
```tsx
"use client";
import { useEffect, useState } from "react";
import styles from "./HeroCarousel.module.css";

const slides = [
  "/assets/hero/hero1.jpg",
  "/assets/hero/hero2.jpg",
  "/assets/hero/hero3.jpg",
  "/assets/hero/hero4.jpg",
];

export default function HeroCarousel(){
  const [i,setI]=useState(0);
  useEffect(()=>{ const t=setInterval(()=>setI(p=> (p+1)%slides.length), 5000); return ()=>clearInterval(t); },[]);
  return (
    <section className={styles.wrap}>
      {slides.map((src,idx)=> (
        <img key={src} src={src} alt="Likkle Jamaica hero" className={idx===i? styles.slideActive: styles.slide} />
      ))}
      <div className={styles.copyBox}>
        <h1>Find your local Jamaica—anywhere.</h1>
        <p>Deals, eats & experiences with big Irie vibes. Welcome home.</p>
      </div>
    </section>
  );
}
```
`components/HeroCarousel.module.css`
```css
.wrap{position:relative; aspect-ratio:16/9; width:100%; max-width:1200px; margin:0 auto; overflow:hidden; border-radius:16px;}
.slide{position:absolute; inset:0; width:100%; height:100%; object-fit:cover; opacity:0; transform:scale(1.05); transition:opacity .8s ease, transform .8s ease;}
.slideActive{opacity:1; transform:scale(1);}
.copyBox{position:absolute; left:0; right:0; bottom:0; padding:24px; background:linear-gradient(180deg, transparent, rgba(0,0,0,.55)); color:white;}
.copyBox h1{font-size:clamp(24px,3.5vw,44px); margin:0 0 6px;}
.copyBox p{opacity:.95;}
```

### 3.2 PartnerLogoMarquee (animated logos)
`components/PartnerLogoMarquee.tsx`
```tsx
"use client";
import styles from "./PartnerLogoMarquee.module.css";

const logos = [
  "/assets/partners/logo1.svg",
  "/assets/partners/logo2.svg",
  "/assets/partners/logo3.svg",
  "/assets/partners/logo4.svg",
  "/assets/partners/logo5.svg",
];

export default function PartnerLogoMarquee(){
  const row = [...logos, ...logos]; // seamless loop
  return (
    <div className={styles.shell}>
      <div className={styles.track}>
        {row.map((src, idx)=> (
          <img key={idx} src={src} alt="partner" className={styles.logo}/>
        ))}
      </div>
    </div>
  );
}
```
`components/PartnerLogoMarquee.module.css`
```css
.shell{overflow:hidden; padding:12px 0; background:white; border-radius:12px; border:1px solid #eee;}
.track{display:flex; gap:56px; width:max-content; animation:scroll 30s linear infinite; align-items:center;}
.logo{height:42px; width:auto; filter:grayscale(100%); opacity:.8; transition:filter .2s, opacity .2s;}
.logo:hover{filter:none; opacity:1;}
@keyframes scroll{ from{transform:translateX(0)} to{transform:translateX(-50%)} }
```

### 3.3 SocialFeedCarousel (9:16 video stories)
`components/SocialFeedCarousel.tsx`
```tsx
"use client";
import { useRef, useState } from "react";
import styles from "./SocialFeedCarousel.module.css";

const vids = [
  { src:"/assets/videos/patties.mp4", title:"Fresh patties, daily" },
  { src:"/assets/videos/jerk_combo.mp4", title:"Jerk combo smoke‑up" },
  { src:"/assets/videos/river_tour.mp4", title:"River lime day trip" },
  { src:"/assets/videos/museum.mp4", title:"Reggae culture walk" },
];

export default function SocialFeedCarousel(){
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active,setActive]=useState(0);
  const snap = (idx:number)=>{ setActive(idx); wrapRef.current?.children[idx]?.scrollIntoView({ behavior:"smooth", inline:"center" }); };
  return (
    <section>
      <div className={styles.row} ref={wrapRef}>
        {vids.map((v,idx)=> (
          <figure key={v.src} className={`${styles.card} ${idx===active? styles.cardActive:""}`} onClick={()=>snap(idx)}>
            <video src={v.src} playsInline muted loop autoPlay className={styles.media}/>
            <figcaption>{v.title}</figcaption>
          </figure>
        ))}
      </div>
      <div className={styles.pips}>
        {vids.map((_,i)=>(
          <button key={i} aria-label={`Go to item ${i+1}`} className={i===active? styles.dotActive: styles.dot} onClick={()=>snap(i)} />
        ))}
      </div>
    </section>
  );
}
```
`components/SocialFeedCarousel.module.css`
```css
.row{display:flex; gap:16px; overflow-x:auto; scroll-snap-type:x mandatory; padding:8px 2px;}
.card{flex:0 0 auto; width:260px; aspect-ratio:9/16; position:relative; border-radius:18px; overflow:hidden; scroll-snap-align:center; border:2px solid transparent;}
.cardActive{border-color:var(--irie-gold);}
.media{width:100%; height:100%; object-fit:cover;}
figcaption{position:absolute; left:0; right:0; bottom:0; color:white; background:linear-gradient(180deg, transparent, rgba(0,0,0,.6)); padding:8px 10px; font-weight:600;}
.pips{display:flex; justify-content:center; gap:8px; margin-top:8px;}
.dot,.dotActive{width:8px; height:8px; border-radius:999px; background:#c9c9c9; border:none}
.dotActive{background:var(--irie-deep)}
```

### 3.4 Chatbot Bubble (Natty)
`components/ChatbotBubble.tsx`
```tsx
"use client";
import styles from "./ChatbotBubble.module.css";

export default function ChatbotBubble(){
  return (
    <button className={styles.fab} onClick={()=> window.location.href = "/chat"}>
      <img src="/natty-avatar.svg" alt="Chat with Natty"/>
      <span>Ask Natty</span>
    </button>
  );
}
```
`components/ChatbotBubble.module.css`
```css
.fab{position:fixed; right:16px; bottom:16px; display:flex; align-items:center; gap:10px; padding:10px 14px; background:var(--irie-green); color:white; border:none; border-radius:999px; box-shadow:0 6px 20px rgba(0,0,0,.2);}
.fab img{width:28px; height:28px; border-radius:999px; background:white; padding:2px}
.fab:hover{filter:brightness(1.05)}
```

### 3.5 IconBar (uses your SVG set)
`components/IconBar.tsx`
```tsx
const items = [
  { name:"Home",    src:"/assets/icons/home.svg" },
  { name:"Deals",   src:"/assets/icons/deals.svg" },
  { name:"Food",    src:"/assets/icons/food.svg" },
  { name:"Vibes",   src:"/assets/icons/vibes.svg" },
  { name:"Nearby",  src:"/assets/icons/nearby.svg" },
];
export default function IconBar(){
  return (
    <nav style={{display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap", padding:"8px 0"}}>
      {items.map(it=> (
        <div key={it.name} style={{display:"flex", gap:8, alignItems:"center", padding:"8px 10px", background:"white", borderRadius:12, border:"1px solid #eee"}}>
          <img src={it.src} alt={it.name} width={22} height={22}/>
          <span>{it.name}</span>
        </div>
      ))}
    </nav>
  );
}
```

---

## 4) Home Page wiring
`app/page.tsx`
```tsx
import HeroCarousel from "@/components/HeroCarousel";
import PartnerLogoMarquee from "@/components/PartnerLogoMarquee";
import SocialFeedCarousel from "@/components/SocialFeedCarousel";
import ChatbotBubble from "@/components/ChatbotBubble";
import IconBar from "@/components/IconBar";

export default function Home(){
  return (
    <main style={{padding:"16px 16px 80px"}}>
      <HeroCarousel/>
      <div style={{height:18}}/>
      <IconBar/>
      <div style={{height:12}}/>
      <PartnerLogoMarquee/>
      <div style={{height:12}}/>
      <h2 style={{fontSize:22, color:"var(--irie-deep)"}}>Fresh in your area</h2>
      <SocialFeedCarousel/>
      <ChatbotBubble/>
    </main>
  );
}
```

---

## 5) Copy (warm, Irie, inviting)
Use anywhere in hero or sections:
- **Headline:** *“Find your local Jamaica—anywhere.”*
- **Sub:** *“From patties to river limes, discover deals, eats, and vibes near you.”*
- **CTA:** *“See deals near me”* / *“Taste the island today”* / *“Book a vibes run”*
- **Benefits list:** *Local & authentic • Support small businesses • Irie rewards*
- **Empty state:** *“No deals yet—Natty’s hunting fresh finds in your parish.”*

---

## 6) 16:9 Midjourney Prompts (Hero Carousel)
Paste these exactly; **do not** include any unrelated brand colors.

1. **Jerk Smoke at Sunset**
```
Caribbean street food scene at golden hour, jerk chicken on charcoal grill, dramatic smoke drifting, palm silhouettes, shallow depth of field, warm sunlight flares, candid documentary vibe, handheld look, 16:9, high detail, natural color grade, subtle grain
```
2. **Bakery Morning Rush**
```
Small Jamaican bakery counter stacked with fresh beef patties and coco bread, steam rising, friendly vendor smiling, soft window light, inviting warm tones, lifestyle photography aesthetic, 16:9, crisp yet natural
```
3. **River Lime Day**
```
Friends by a clear Caribbean river, colorful towels, cooler, laughter, natural rocks and bamboo, candid travel photography, vibrant but realistic colors, 16:9, shallow depth of field
```
4. **Reggae Night Market**
```
Open‑air night market with string lights, small craft stalls, reggae posters, people browsing, moody cinematic contrast but real, 16:9, handheld street photo style
```
5. **Island Breakfast**
```
Ackee and saltfish with festival and plantains on a rustic wooden table, overhead soft light, fresh herbs, food magazine style, 16:9, true‑to‑life colors
```

*(Generate 4–6 images; place into `public/assets/hero/` and update `slides` array.)*

---

## 7) Optional: Basic route for `/chat`
`app/chat/page.tsx`
```tsx
export default function Chat(){
  return (
    <main style={{maxWidth:680, margin:"40px auto", background:"white", padding:16, borderRadius:12}}>
      <h1>Natty</h1>
      <p>Ask me where to find the best patties or river limes near you.</p>
      {/* Hook your chat UI here later */}
    </main>
  );
}
```

---

## 8) Run
```bash
pnpm dev
# Open the Replit webview
```

---

## 9) Troubleshooting
- **Images not loading** → confirm they live under `public/…` and paths start with `/assets/...`.
- **Styling missing** → ensure `import "@/styles/theme.css";` is in `app/layout.tsx` and CSS module imports match.
- **Marquee too fast/slow** → tweak `animation:scroll 30s linear infinite;` in `PartnerLogoMarquee.module.css`.

---

## 10) What to swap later
- Connect the social carousel cards to Firestore/Feed.
- Replace `/chat` stub with your real chat surface.
- Add geo‑targeted sections (e.g., “Near Half‑Way‑Tree”).

---

**You’re set.** Upload your ZIPs, paste these files, update image filenames, and run. Big Irie vibes. 🌴🔥

