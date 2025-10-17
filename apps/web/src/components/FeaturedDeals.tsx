import Link from "next/link";

const deals = [
  {
    id: 1,
    title: "Jamaican Beef Patties - 6 Pack",
    merchant: "Golden Krust",
    image: "/hero/patties.png",
    originalPrice: 18.99,
    dealPrice: 12.99,
    discount: 32,
    category: "Food",
    location: "Brooklyn, NY"
  },
  {
    id: 2,
    title: "Reggae Festival VIP Pass",
    merchant: "Reggae Month",
    image: "/hero/festival.png",
    originalPrice: 150.00,
    dealPrice: 99.00,
    discount: 34,
    category: "Events",
    location: "Miami, FL"
  },
  {
    id: 3,
    title: "Cliff Diving Experience at Rick's Cafe",
    merchant: "Rick's Cafe",
    image: "/hero/cliff-dive.png",
    originalPrice: 75.00,
    dealPrice: 49.00,
    discount: 35,
    category: "Experiences",
    location: "Negril, Jamaica"
  },
  {
    id: 4,
    title: "Bamboo Rafting River Tour",
    merchant: "Martha Brae Tours",
    image: "/hero/river-tour.png",
    originalPrice: 85.00,
    dealPrice: 59.00,
    discount: 31,
    category: "Travel",
    location: "Montego Bay, Jamaica"
  },
];

export default function FeaturedDeals() {
  return (
    <section className="py-12">
      <div className="bg-black text-white py-6 mb-8">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center flex-1">
            Featured Deals
          </h2>
          <Link href="/deals" className="text-sm font-semibold hover:text-yellow-400 transition">
            View All →
          </Link>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {deals.map((deal) => (
          <Link
            key={deal.id}
            href={`/deal/${deal.id}`}
            className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-yellow-400/20"
          >
            <div className="relative h-48 overflow-hidden bg-gray-100">
              <img
                src={deal.image}
                alt={deal.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                -{deal.discount}%
              </div>
              <div className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded-full">
                {deal.category}
              </div>
            </div>
            
            <div className="p-4">
              <h3 className="font-bold text-lg mb-1 line-clamp-2 group-hover:text-yellow-600 transition">
                {deal.title}
              </h3>
              <p className="text-sm text-gray-600 mb-2">{deal.merchant}</p>
              <p className="text-xs text-gray-500 mb-3">📍 {deal.location}</p>
              
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-green-600">
                  ${deal.dealPrice}
                </span>
                <span className="text-sm text-gray-400 line-through">
                  ${deal.originalPrice}
                </span>
              </div>
            </div>
          </Link>
        ))}
        </div>
      </div>
    </section>
  );
}
