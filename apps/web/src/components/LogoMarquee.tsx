"use client";
import Image from "next/image";

const logos = [
  { src: "/partners/golden-krust.png", alt: "Golden Krust" },
  { src: "/partners/blue-mountain.png", alt: "Blue Mountain Coffee" },
  { src: "/partners/reggae-month.png", alt: "Reggae Month" },
  { src: "/partners/walkerswood.png", alt: "Walkerswood" },
  { src: "/partners/inner-circles.png", alt: "Inner Circles" },
  { src: "/partners/ablmg.png", alt: "ABLMG" },
];

export default function LogoMarquee({
  height = 56,
  speedSec = 40,
}: { 
  height?: number; 
  speedSec?: number;
} = {}) {
  const track = [...logos, ...logos]; // seamless 200% loop
  
  return (
    <section className="relative overflow-hidden bg-black py-8">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />
      
      <div
        className="flex animate-marquee-seamless"
        style={{ 
          animationDuration: `${speedSec}s`,
          minWidth: "200%"
        }}
      >
        {track.map((l, i) => (
          <div key={i} className="shrink-0 px-10 flex items-center">
            <Image 
              src={l.src} 
              alt={l.alt} 
              width={height * 3} 
              height={height}
              style={{ height: `${height}px`, width: "auto" }}
              className="opacity-90"
            />
          </div>
        ))}
      </div>
      
      <style jsx>{`
        @keyframes marquee-seamless {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .animate-marquee-seamless {
          animation: marquee-seamless linear infinite;
        }
      `}</style>
    </section>
  );
}
