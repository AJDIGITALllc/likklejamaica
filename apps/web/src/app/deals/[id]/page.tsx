import Navigation from "@/components/Navigation";
import { mockJamaicanDeals } from "@/data/mockDeals";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function DealDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deal = mockJamaicanDeals.find(d => d.id === id);

  if (!deal) {
    notFound();
  }

  const discountPercent = Math.round(((deal.originalPrice - deal.price) / deal.originalPrice) * 100);
  const savings = (deal.originalPrice - deal.price) / 100;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm">
          <Link href="/" className="text-green-700 hover:underline">Home</Link>
          <span className="mx-2 text-gray-400">/</span>
          <Link href="/deals" className="text-green-700 hover:underline">Deals</Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-600">{deal.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Section */}
          <div>
            <div className="relative rounded-lg overflow-hidden shadow-lg">
              <img 
                src={deal.imageUrl} 
                alt={deal.title}
                className="w-full h-96 object-cover"
              />
              <div className="absolute top-4 right-4 bg-yellow-400 text-black px-4 py-2 rounded-full font-bold text-lg shadow-xl">
                {discountPercent}% OFF
              </div>
              <div className="absolute top-4 left-4 bg-black/80 text-white px-3 py-1 rounded-full text-sm font-semibold">
                {deal.category}
              </div>
            </div>

            {/* Additional Info */}
            <div className="mt-6 bg-white rounded-lg p-6 shadow-md">
              <h3 className="font-bold text-lg mb-4">Deal Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-gray-500">📍 Location:</span>
                  <span className="font-semibold">{deal.city}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-500">🏪 Merchant:</span>
                  <span className="font-semibold">{deal.merchantName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-500">📦 Available:</span>
                  <span className={`font-semibold ${deal.inventory < 10 ? 'text-red-600' : 'text-green-700'}`}>
                    {deal.inventory} {deal.inventory === 1 ? 'deal' : 'deals'} left
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-500">⏰ Valid Until:</span>
                  <span className="font-semibold">
                    {new Date(deal.validUntil).toLocaleDateString('en-US', { 
                      month: 'long', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-500">🎯 Theme:</span>
                  <span className="font-semibold">{deal.theme}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Details Section */}
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {deal.title}
            </h1>

            <p className="text-lg text-gray-700 mb-6">
              {deal.description}
            </p>

            {/* Pricing Card */}
            <div className="bg-gradient-to-br from-green-700 to-green-800 text-white rounded-lg p-6 mb-6 shadow-xl">
              <div className="flex items-end gap-4 mb-2">
                <div className="text-5xl font-bold">
                  ${(deal.price / 100).toFixed(2)}
                </div>
                <div className="text-2xl line-through opacity-75 mb-2">
                  ${(deal.originalPrice / 100).toFixed(2)}
                </div>
              </div>
              <div className="text-yellow-300 font-semibold text-lg">
                You save ${savings.toFixed(2)}!
              </div>
            </div>

            {/* Purchase Button */}
            <Link href={`/checkout/${deal.id}`}>
              <button className="w-full bg-yellow-400 text-black text-xl font-bold py-4 rounded-lg hover:bg-yellow-500 transition shadow-lg mb-4">
                Buy Now - ${(deal.price / 100).toFixed(2)}
              </button>
            </Link>

            <div className="flex gap-3 mb-6">
              <button className="flex-1 border-2 border-gray-300 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-50 transition">
                Add to Cart
              </button>
              <button className="flex-1 border-2 border-green-700 text-green-700 font-semibold py-3 rounded-lg hover:bg-green-50 transition">
                Share Deal 🇯🇲
              </button>
            </div>

            {/* What You Get */}
            <div className="bg-white rounded-lg p-6 shadow-md mb-6">
              <h3 className="font-bold text-lg mb-4">What's Included</h3>
              <ul className="space-y-2">
                {deal.category === "Food" && (
                  <>
                    <li className="flex items-start gap-2">
                      <span className="text-green-700 mt-1">✓</span>
                      <span>Authentic Jamaican preparation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-700 mt-1">✓</span>
                      <span>Fresh, quality ingredients</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-700 mt-1">✓</span>
                      <span>Generous portions</span>
                    </li>
                  </>
                )}
                {deal.category === "Experiences" && (
                  <>
                    <li className="flex items-start gap-2">
                      <span className="text-green-700 mt-1">✓</span>
                      <span>Professional guided experience</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-700 mt-1">✓</span>
                      <span>All admission fees included</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-700 mt-1">✓</span>
                      <span>Cultural education & history</span>
                    </li>
                  </>
                )}
                {deal.category === "Retail" && (
                  <>
                    <li className="flex items-start gap-2">
                      <span className="text-green-700 mt-1">✓</span>
                      <span>100% authentic products</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-700 mt-1">✓</span>
                      <span>Fast pickup or delivery</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-700 mt-1">✓</span>
                      <span>Quality guaranteed</span>
                    </li>
                  </>
                )}
                <li className="flex items-start gap-2">
                  <span className="text-green-700 mt-1">✓</span>
                  <span>Easy QR code redemption</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-700 mt-1">✓</span>
                  <span>Flexible scheduling</span>
                </li>
              </ul>
            </div>

            {/* How It Works */}
            <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-6">
              <h3 className="font-bold text-lg mb-4">How It Works</h3>
              <ol className="space-y-3">
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-green-700 text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
                  <span>Purchase this deal</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-green-700 text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
                  <span>Receive QR code via email & app</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-green-700 text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
                  <span>Show QR code at {deal.merchantName}</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-green-700 text-white rounded-full flex items-center justify-center text-sm font-bold">4</span>
                  <span>Enjoy your authentic Jamaican experience!</span>
                </li>
              </ol>
            </div>
          </div>
        </div>

        {/* Related Deals */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">More {deal.category} Deals</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {mockJamaicanDeals
              .filter(d => d.category === deal.category && d.id !== deal.id)
              .slice(0, 4)
              .map(relatedDeal => (
                <Link key={relatedDeal.id} href={`/deals/${relatedDeal.id}`}>
                  <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition">
                    <img src={relatedDeal.imageUrl} alt={relatedDeal.title} className="w-full h-32 object-cover" />
                    <div className="p-3">
                      <h4 className="font-semibold text-sm line-clamp-2 mb-2">{relatedDeal.title}</h4>
                      <div className="text-green-700 font-bold">${(relatedDeal.price / 100).toFixed(2)}</div>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
