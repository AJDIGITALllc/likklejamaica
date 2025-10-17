"use client";

const logos = [
  "/assets/partners/tastee.png",
  "/assets/partners/golden-krust.png",
  "/assets/partners/island-grill.png",
  "/assets/partners/margaritaville.png",
  "/assets/partners/devon-house.png",
  "/assets/partners/ricks-cafe.png",
];

export default function LogoMarquee() {
  const row = [...logos, ...logos];
  
  return (
    <section className="relative overflow-hidden bg-[var(--ink)] py-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[var(--ink)] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[var(--ink)] to-transparent z-10" />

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
