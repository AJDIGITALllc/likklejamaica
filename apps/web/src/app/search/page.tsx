"use client";
import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { mockJamaicanDeals } from "@/data/mockDeals";
import Link from "next/link";
import DealCard from "@/components/DealCard";

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState(mockJamaicanDeals);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<string | null>(null);

  useEffect(() => {
    let filtered = mockJamaicanDeals;

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (deal) =>
          deal.title.toLowerCase().includes(query) ||
          deal.description.toLowerCase().includes(query) ||
          deal.merchantName.toLowerCase().includes(query) ||
          deal.city.toLowerCase().includes(query) ||
          deal.category.toLowerCase().includes(query)
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter((deal) => deal.category === selectedCategory);
    }

    if (selectedCity) {
      filtered = filtered.filter((deal) => deal.city === selectedCity);
    }

    setSearchResults(filtered);
  }, [searchQuery, selectedCategory, selectedCity]);

  const categories = Array.from(new Set(mockJamaicanDeals.map((d) => d.category)));
  const cities = Array.from(new Set(mockJamaicanDeals.map((d) => d.city)));

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Search Deals 🔍</h1>
          <p className="text-gray-600">Find authentic Jamaican experiences near you</p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for jerk chicken, rum tasting, tours, and more..."
            className="w-full border-2 border-gray-300 rounded-lg px-6 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
          />
        </div>

        {/* Filters */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-4 mb-4">
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-semibold mb-2">Category</label>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`px-4 py-2 rounded-full font-semibold transition ${
                    selectedCategory === null
                      ? "bg-green-700 text-white"
                      : "bg-white border border-gray-300 text-gray-700 hover:border-green-700"
                  }`}
                >
                  All
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full font-semibold transition ${
                      selectedCategory === cat
                        ? "bg-green-700 text-white"
                        : "bg-white border border-gray-300 text-gray-700 hover:border-green-700"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* City Filter */}
            <div>
              <label className="block text-sm font-semibold mb-2">Location</label>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCity(null)}
                  className={`px-4 py-2 rounded-full font-semibold transition ${
                    selectedCity === null
                      ? "bg-yellow-400 text-black"
                      : "bg-white border border-gray-300 text-gray-700 hover:border-yellow-400"
                  }`}
                >
                  All Cities
                </button>
                {cities.map((city) => (
                  <button
                    key={city}
                    onClick={() => setSelectedCity(city)}
                    className={`px-4 py-2 rounded-full font-semibold transition ${
                      selectedCity === city
                        ? "bg-yellow-400 text-black"
                        : "bg-white border border-gray-300 text-gray-700 hover:border-yellow-400"
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Active Filters */}
          {(selectedCategory || selectedCity || searchQuery) && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-semibold">Active filters:</span>
              {searchQuery && (
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                  "{searchQuery}"
                  <button onClick={() => setSearchQuery("")} className="font-bold">×</button>
                </span>
              )}
              {selectedCategory && (
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                  {selectedCategory}
                  <button onClick={() => setSelectedCategory(null)} className="font-bold">×</button>
                </span>
              )}
              {selectedCity && (
                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                  {selectedCity}
                  <button onClick={() => setSelectedCity(null)} className="font-bold">×</button>
                </span>
              )}
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory(null);
                  setSelectedCity(null);
                }}
                className="text-sm text-red-600 hover:underline font-semibold"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-lg font-semibold">
            {searchResults.length} {searchResults.length === 1 ? "deal" : "deals"} found
          </p>
        </div>

        {/* Results Grid */}
        {searchResults.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {searchResults.map((deal) => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">😢</div>
            <h3 className="text-2xl font-bold mb-2">No deals found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your search or filters to find what you're looking for
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory(null);
                setSelectedCity(null);
              }}
              className="bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800 transition"
            >
              View All Deals
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
