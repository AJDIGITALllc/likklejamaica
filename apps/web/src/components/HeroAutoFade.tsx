"use client";
import { useEffect, useRef, useState } from "react";

const SLIDE_MS = 6000;
const FADE_MS = 600;

const slides = [
  { type: "image", src: "/hero/3d-logo.png", alt: "Likkle Jamaica 3D Logo" },
  { type: "image", src: "/hero/patties.png", alt: "Jamaican beef patties" },
  { type: "image", src: "/hero/festival.png", alt: "Reggae festival crowd" },
  { type: "image", src: "/hero/cliff-dive.png", alt: "Rick's Cafe cliff dive" },
  { type: "image", src: "/hero/river-tour.png", alt: "Bamboo rafting in Jamaica" },
  { type: "image", src: "/hero/scotch-bonnet.png", alt: "Scotch bonnet peppers" },
  { type: "image", src: "/hero/storefront.png", alt: "Local Jamaican storefront" },
];

export default function HeroAutoFade() {
  const [i, setI] = useState(0);
  const tRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    slides.forEach((s) => {
      if (s.type === "image") {
        const img = new Image();
        img.src = s.src;
      }
    });
  }, []);

  useEffect(() => {
    if (tRef.current) clearTimeout(tRef.current);
    tRef.current = setTimeout(() => setI((p) => (p + 1) % slides.length), SLIDE_MS);
    return () => {
      if (tRef.current) clearTimeout(tRef.current);
    };
  }, [i]);

  const curr = slides[i];

  return (
    <section className="relative overflow-hidden h-[70vh] min-h-[520px] bg-black">
      <div className="absolute inset-0 bg-black">
        {slides.map((s, idx) => (
          <Slide key={idx} s={s} active={idx === i} />
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-black/30 pointer-events-none" />

      <div className="absolute bottom-16 left-8 md:left-16 max-w-xl z-20">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-white drop-shadow-[0_4px_6px_rgba(0,0,0,0.7)]">
          Find your local Jamaica—anywhere.
        </h1>
        <p className="mt-4 text-lg md:text-2xl text-white/90 font-semibold">
          Deals, eats, and experiences with big Irie vibes. Welcome home.
        </p>
      </div>

      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 z-30">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            className={`h-2 w-6 rounded-full transition-all ${
              i === idx ? "bg-white" : "bg-white/40"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

function Slide({ s, active }: { s: typeof slides[0]; active: boolean }) {
  const common = "absolute inset-0 w-full h-full object-cover transition-opacity";
  const klass = `${common} ${active ? "opacity-100" : "opacity-0"}`;
  
  return s.type === "video" ? (
    <video
      className={klass}
      src={s.src}
      autoPlay
      muted
      playsInline
      loop
      preload="auto"
    />
  ) : (
    <img className={klass} src={s.src} alt={s.alt} />
  );
}
