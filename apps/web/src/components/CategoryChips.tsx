import Link from "next/link";

const categories = [
  ["Home", "/"],
  ["Deals", "/deals"],
  ["Food", "/food"],
  ["Events", "/events"],
  ["Nearby", "/nearby"],
];

export default function CategoryChips() {
  return (
    <div className="max-w-7xl mx-auto px-4 mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
      {categories.map(([label, href]) => (
        <Link
          key={href}
          href={href}
          className="rounded-xl bg-black text-white py-3 text-center font-semibold shadow-lg shadow-black/20 ring-1 ring-white/10 hover:ring-white/30 transition"
        >
          {label}
        </Link>
      ))}
    </div>
  );
}
