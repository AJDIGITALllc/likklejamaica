import Link from "next/link";
import type { Deal } from "@/data/mockDeals";

export default function DealCard({ deal }: { deal: Deal }) {
  const discountPercent = Math.round(((deal.originalPrice - deal.price) / deal.originalPrice) * 100);

  return (
    <Link href={`/deals/${deal.id}`} className="block group">
      <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border-2 border-gray-100 hover:border-yellow-400">
        {/* Image */}
        <div className="relative h-48 bg-gray-200 overflow-hidden">
          <img 
            src={deal.imageUrl} 
            alt={deal.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {/* Discount Badge */}
          <div className="absolute top-3 right-3 bg-yellow-400 text-black px-3 py-1 rounded-full font-bold text-sm shadow-lg">
            {discountPercent}% OFF
          </div>
          {/* Category Badge */}
          <div className="absolute top-3 left-3 bg-black/70 text-white px-3 py-1 rounded-full text-xs font-semibold">
            {deal.category}
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Merchant */}
          <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">
            <span className="text-green-600">🇯🇲</span>
            {deal.merchantName}
          </div>

          {/* Title */}
          <h3 className="font-bold text-lg mb-2 text-gray-900 line-clamp-2 group-hover:text-green-700 transition">
            {deal.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {deal.description}
          </p>

          {/* Location */}
          <div className="text-xs text-gray-500 mb-3 flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            {deal.city}
          </div>

          {/* Pricing */}
          <div className="flex items-end gap-2 mb-2">
            <div className="text-2xl font-bold text-green-700">
              ${(deal.price / 100).toFixed(2)}
            </div>
            <div className="text-sm text-gray-400 line-through mb-1">
              ${(deal.originalPrice / 100).toFixed(2)}
            </div>
          </div>

          {/* Inventory */}
          <div className="text-xs text-gray-500">
            {deal.inventory > 10 ? `${deal.inventory} available` : `Only ${deal.inventory} left!`}
          </div>
        </div>
      </div>
    </Link>
  );
}
