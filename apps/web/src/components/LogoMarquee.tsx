"use client";

const logos = [
  "/partners/golden-krust.png",
  "/partners/blue-mountain.png",
  "/partners/reggae-month.png",
  "/partners/walkerswood.png",
  "/partners/inner-circles.png",
  "/partners/ablmg.png",
];

export default function LogoMarquee() {
  const row = [...logos, ...logos];
  
  return (
    <section className="relative overflow-hidden bg-black py-8">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-black to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-black to-transparent z-10" />

      <div className="whitespace-nowrap will-change-transform animate-marquee">
        {row.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            className="inline-block h-8 md:h-10 mx-8 opacity-90"
          />
        ))}
      </div>
    </section>
  );
}
