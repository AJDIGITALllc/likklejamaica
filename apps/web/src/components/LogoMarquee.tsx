"use client";

const logos = [
  "/assets/partners/Likkle_Jamaica_Partner_Logos_GoldenKrust.png",
  "/assets/partners/Likkle_Jamaica_Partner_Logos_BlueMountianCoffe.png",
  "/assets/partners/Likkle_Jamaica_Partner_Logos_ReggaeMonth.png",
  "/assets/partners/Likkle_Jamaica_Partner_Logos_Walkerswood.png",
  "/assets/partners/Likkle_Jamaica_Partner_Logos_InnerCircles.png",
  "/assets/partners/Likkle_Jamaica_Partner_Logos_ABLMG.png",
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
