"use client";
import { useState } from "react";
import Navigation from "@/components/Navigation";
import DealCard from "@/components/DealCard";
import { mockJamaicanDeals } from "@/data/mockDeals";

export default function DealsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCity, setSelectedCity] = useState("All");

  const categories = ["All", "Food", "Experiences", "Retail", "Events"];
  const cities = ["All", "Kingston", "Montego Bay", "Ocho Rios", "Miami", "St. Elizabeth"];

  const filteredDeals = mockJamaicanDeals.filter(deal => {
    const matchesCategory = selectedCategory === "All" || deal.category === selectedCategory;
    const matchesCity = selectedCity === "All" || deal.city === selectedCity;
    return matchesCategory && matchesCity;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Header */}
      <div className="bg-gradient-to-r from-green-700 to-yellow-400 text-black py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">All Deals</h1>
          <p className="text-lg">Discover authentic Jamaican experiences</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filters */}
        <div className="mb-8 space-y-4">
          {/* Category Filter */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Category
            </label>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    selectedCategory === cat
                      ? "bg-yellow-400 text-black"
                      : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* City Filter */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Location
            </label>
            <div className="flex flex-wrap gap-2">
              {cities.map(city => (
                <button
                  key={city}
                  onClick={() => setSelectedCity(city)}
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    selectedCity === city
                      ? "bg-green-700 text-white"
                      : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing <span className="font-bold">{filteredDeals.length}</span> deals
          </p>
        </div>

        {/* Deals Grid */}
        {filteredDeals.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDeals.map(deal => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No deals found for this selection</p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSelectedCity("All");
              }}
              className="mt-4 text-green-700 hover:text-green-800 font-semibold"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
