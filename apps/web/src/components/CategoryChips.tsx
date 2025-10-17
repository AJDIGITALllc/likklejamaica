import Link from "next/link";

const categories = [
  { label: "Food", icon: "🍲", href: "/food" },
  { label: "Drinks", icon: "🍹", href: "/drinks" },
  { label: "Events", icon: "🎫", href: "/events" },
  { label: "Stay", icon: "🏡", href: "/stay" },
  { label: "Travel", icon: "✈️", href: "/travel" },
  { label: "Nearby", icon: "📍", href: "/nearby" },
];

export default function CategoryChips() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl md:text-3xl font-extrabold mb-6" style={{ color: "var(--irie-deep)" }}>
        Browse by Category
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map(({ label, icon, href }) => (
          <Link
            key={href}
            href={href}
            className="flex flex-col items-center justify-center bg-black text-white p-6 rounded-xl shadow-lg hover:shadow-xl hover:bg-gray-900 transition-all group"
          >
            <span className="text-4xl mb-2 group-hover:scale-110 transition-transform">{icon}</span>
            <span className="font-semibold text-sm">{label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
