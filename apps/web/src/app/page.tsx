import Navigation from "@/components/Navigation";
import DealCard from "@/components/DealCard";
import GeoNudge from "@/components/GeoNudge";
import { mockJamaicanDeals } from "@/data/mockDeals";
import Link from "next/link";

export default function HomePage() {
  const featuredDeals = mockJamaicanDeals.slice(0, 6);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-700 via-yellow-400 to-green-700 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-black drop-shadow-lg">
            Authentic Jamaican Deals
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-900 font-semibold">
            From Kingston to Miami, discover the best of Jamaica 🇯🇲
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/enhanced"
              className="bg-gradient-to-r from-green-600 to-yellow-500 text-white px-8 py-4 rounded-lg text-lg font-bold hover:opacity-90 transition shadow-xl"
            >
              🌴 See New Caribbean UI
            </Link>
            <Link 
              href="/deals"
              className="bg-black text-yellow-400 px-8 py-4 rounded-lg text-lg font-bold hover:bg-gray-900 transition shadow-xl"
            >
              Browse All Deals
            </Link>
            <Link 
              href="/auth"
              className="bg-white text-green-700 px-8 py-4 rounded-lg text-lg font-bold hover:bg-gray-100 transition shadow-xl"
            >
              Sign Up Free
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-8 px-4 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {['All', 'Food', 'Experiences', 'Retail', 'Events'].map(cat => (
              <button 
                key={cat}
                className="px-4 py-2 bg-gray-100 hover:bg-yellow-400 hover:text-black rounded-full text-sm font-semibold whitespace-nowrap transition"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Deals */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Geo-targeted recommendation nudge */}
          <GeoNudge />
          
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Featured Deals</h2>
            <Link href="/deals" className="text-green-700 hover:text-green-800 font-semibold">
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredDeals.map(deal => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-black text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 text-yellow-400">
            Why Likkle Jamaica?
          </h2>
          <p className="text-lg mb-8 text-gray-300">
            We connect you with authentic Jamaican experiences, products, and culture. 
            Whether you're in Kingston, Montego Bay, Miami, or NYC - we bring Jamaica to you!
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-4xl mb-2">🏝️</div>
              <h3 className="font-bold text-yellow-400 mb-2">Authentic</h3>
              <p className="text-sm text-gray-300">Real Jamaican brands & experiences</p>
            </div>
            <div>
              <div className="text-4xl mb-2">💰</div>
              <h3 className="font-bold text-yellow-400 mb-2">Amazing Deals</h3>
              <p className="text-sm text-gray-300">Save up to 50% on your favorites</p>
            </div>
            <div>
              <div className="text-4xl mb-2">📱</div>
              <h3 className="font-bold text-yellow-400 mb-2">Easy to Use</h3>
              <p className="text-sm text-gray-300">QR code redemption, no hassle</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm">© 2025 Likkle Jamaica. All rights reserved.</p>
          <p className="text-xs mt-2">Bringing authentic Jamaican culture worldwide 🇯🇲</p>
        </div>
      </footer>
    </div>
  );
}
