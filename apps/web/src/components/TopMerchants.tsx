import Link from "next/link";

const merchants = [
  { name: "Golden Krust", thumb: "/assets/partners/Likkle_Jamaica_Partner_Logos_GoldenKrust.png", badge: "Top Seller" },
  { name: "Reggae Month", thumb: "/assets/partners/Likkle_Jamaica_Partner_Logos_ReggaeMonth.png", badge: "Featured" },
  { name: "Blue Mountain Coffee", thumb: "/assets/partners/Likkle_Jamaica_Partner_Logos_BlueMountianCoffe.png", badge: "New" },
  { name: "Walkerswood", thumb: "/assets/partners/Likkle_Jamaica_Partner_Logos_Walkerswood.png", badge: "Trending" },
];

export default function TopMerchants() {
  if (!merchants?.length) return null;
  
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: "var(--irie-deep)" }}>
        Top in your area
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {merchants.map((m) => (
          <Link
            key={m.name}
            href={`/merchant/${m.name.toLowerCase().replace(/\s+/g, "-")}`}
            className="relative rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition"
          >
            <div className="h-44 w-full bg-gray-100 flex items-center justify-center">
              <img
                src={m.thumb}
                alt={m.name}
                className="max-h-32 max-w-[80%] object-contain"
              />
            </div>
            <div className="absolute left-2 top-2 bg-black/70 text-white text-xs px-2 py-1 rounded-full">
              {m.badge}
            </div>
            <div className="p-3 font-semibold text-center">{m.name}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
