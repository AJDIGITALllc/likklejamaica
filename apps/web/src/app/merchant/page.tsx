"use client";
import { useState } from "react";
import Navigation from "@/components/Navigation";
import Link from "next/link";

type DealFormData = {
  title: string;
  description: string;
  category: string;
  city: string;
  price: string;
  originalPrice: string;
  inventory: string;
  validUntil: string;
  imageUrl: string;
  theme: string;
};

export default function MerchantDashboard() {
  const [activeTab, setActiveTab] = useState<"deals" | "create" | "analytics">("deals");
  const [formData, setFormData] = useState<DealFormData>({
    title: "",
    description: "",
    category: "Food",
    city: "Kingston",
    price: "",
    originalPrice: "",
    inventory: "",
    validUntil: "",
    imageUrl: "",
    theme: "Authentic",
  });

  const mockMerchantDeals = [
    { id: "1", title: "Jerk Chicken Special", status: "active", sold: 45, revenue: 67500, inventory: 50 },
    { id: "2", title: "Ackee & Saltfish Breakfast", status: "active", sold: 32, revenue: 38400, inventory: 25 },
    { id: "3", title: "Rum Punch Happy Hour", status: "paused", sold: 89, revenue: 53400, inventory: 0 },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Deal created successfully! (This will connect to Firebase in production)");
    setFormData({
      title: "",
      description: "",
      category: "Food",
      city: "Kingston",
      price: "",
      originalPrice: "",
      inventory: "",
      validUntil: "",
      imageUrl: "",
      theme: "Authentic",
    });
  };

  const handleInputChange = (field: keyof DealFormData, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Merchant Header */}
        <div className="bg-gradient-to-r from-green-700 to-yellow-400 rounded-lg p-8 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Merchant Dashboard</h1>
              <p className="opacity-90">Welcome back, Scotchies Jerk Centre 🇯🇲</p>
            </div>
            <div className="bg-white/20 backdrop-blur rounded-lg px-6 py-4">
              <div className="text-sm opacity-90">Total Revenue</div>
              <div className="text-3xl font-bold">$1,593.00</div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <div className="text-2xl font-bold">3</div>
              <div className="text-sm opacity-90">Active Deals</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <div className="text-2xl font-bold">166</div>
              <div className="text-sm opacity-90">Total Sales</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <div className="text-2xl font-bold">4.8★</div>
              <div className="text-sm opacity-90">Rating</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <div className="text-2xl font-bold">$425</div>
              <div className="text-sm opacity-90">Pending Payout</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab("deals")}
            className={`px-6 py-3 font-semibold transition ${
              activeTab === "deals"
                ? "border-b-2 border-green-700 text-green-700"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            My Deals
          </button>
          <button
            onClick={() => setActiveTab("create")}
            className={`px-6 py-3 font-semibold transition ${
              activeTab === "create"
                ? "border-b-2 border-green-700 text-green-700"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Create Deal
          </button>
          <button
            onClick={() => setActiveTab("analytics")}
            className={`px-6 py-3 font-semibold transition ${
              activeTab === "analytics"
                ? "border-b-2 border-green-700 text-green-700"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Analytics
          </button>
        </div>

        {/* My Deals Tab */}
        {activeTab === "deals" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Your Deals</h2>
              <button
                onClick={() => setActiveTab("create")}
                className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition"
              >
                + Create New Deal
              </button>
            </div>

            <div className="space-y-4">
              {mockMerchantDeals.map((deal) => (
                <div key={deal.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{deal.title}</h3>
                      <div className="flex items-center gap-4 mt-2">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            deal.status === "active"
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {deal.status === "active" ? "Active" : "Paused"}
                        </span>
                        <span className="text-sm text-gray-600">
                          {deal.inventory} in stock
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-700">
                        ${(deal.revenue / 100).toFixed(2)}
                      </div>
                      <div className="text-sm text-gray-600">{deal.sold} sold</div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button className="flex-1 border-2 border-gray-300 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-50 transition">
                      Edit Deal
                    </button>
                    <button className="flex-1 border-2 border-green-700 text-green-700 py-2 rounded-lg font-semibold hover:bg-green-50 transition">
                      View Analytics
                    </button>
                    {deal.status === "active" ? (
                      <button className="flex-1 border-2 border-yellow-400 text-yellow-600 py-2 rounded-lg font-semibold hover:bg-yellow-50 transition">
                        Pause Deal
                      </button>
                    ) : (
                      <button className="flex-1 bg-green-700 text-white py-2 rounded-lg font-semibold hover:bg-green-800 transition">
                        Activate
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Create Deal Tab */}
        {activeTab === "create" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Create New Deal</h2>

            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Deal Title */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">Deal Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                    placeholder="e.g., Jerk Chicken Combo with Festival & Bammy"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3"
                  />
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">Description *</label>
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    placeholder="Describe what makes this deal special..."
                    rows={4}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Category *</label>
                  <select
                    required
                    value={formData.category}
                    onChange={(e) => handleInputChange("category", e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3"
                  >
                    <option value="Food">Food</option>
                    <option value="Experiences">Experiences</option>
                    <option value="Retail">Retail</option>
                    <option value="Events">Events</option>
                  </select>
                </div>

                {/* City */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Location *</label>
                  <select
                    required
                    value={formData.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3"
                  >
                    <option value="Kingston">Kingston</option>
                    <option value="Montego Bay">Montego Bay</option>
                    <option value="Ocho Rios">Ocho Rios</option>
                    <option value="Miami">Miami</option>
                    <option value="New York">New York</option>
                    <option value="St. Elizabeth">St. Elizabeth</option>
                  </select>
                </div>

                {/* Price */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Deal Price (USD) *</label>
                  <input
                    type="number"
                    required
                    step="0.01"
                    min="0"
                    value={formData.price}
                    onChange={(e) => handleInputChange("price", e.target.value)}
                    placeholder="15.00"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3"
                  />
                </div>

                {/* Original Price */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Original Price (USD) *</label>
                  <input
                    type="number"
                    required
                    step="0.01"
                    min="0"
                    value={formData.originalPrice}
                    onChange={(e) => handleInputChange("originalPrice", e.target.value)}
                    placeholder="25.00"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3"
                  />
                </div>

                {/* Inventory */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Inventory *</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={formData.inventory}
                    onChange={(e) => handleInputChange("inventory", e.target.value)}
                    placeholder="100"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3"
                  />
                </div>

                {/* Valid Until */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Valid Until *</label>
                  <input
                    type="date"
                    required
                    value={formData.validUntil}
                    onChange={(e) => handleInputChange("validUntil", e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3"
                  />
                </div>

                {/* Image URL */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">Image URL *</label>
                  <input
                    type="url"
                    required
                    value={formData.imageUrl}
                    onChange={(e) => handleInputChange("imageUrl", e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full border border-gray-300 rounded-lg px-4 py-3"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Use high-quality images (at least 800x600px)
                  </p>
                </div>

                {/* Theme */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">Theme *</label>
                  <select
                    required
                    value={formData.theme}
                    onChange={(e) => handleInputChange("theme", e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3"
                  >
                    <option value="Authentic">Authentic Jamaican</option>
                    <option value="Diaspora">Diaspora Experience</option>
                    <option value="Cultural">Cultural Heritage</option>
                    <option value="Adventure">Adventure & Nature</option>
                    <option value="Culinary">Culinary Journey</option>
                  </select>
                </div>
              </div>

              {/* Preview */}
              {formData.price && formData.originalPrice && (
                <div className="mt-6 p-4 bg-yellow-50 border-2 border-yellow-400 rounded-lg">
                  <h4 className="font-semibold mb-2">Preview</h4>
                  <div className="flex items-center gap-4">
                    <div className="text-lg">
                      Discount: <span className="font-bold text-green-700">
                        {Math.round(((parseFloat(formData.originalPrice) - parseFloat(formData.price)) / parseFloat(formData.originalPrice)) * 100)}%
                      </span>
                    </div>
                    <div className="text-lg">
                      Savings: <span className="font-bold text-green-700">
                        ${(parseFloat(formData.originalPrice) - parseFloat(formData.price)).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Buttons */}
              <div className="flex gap-4 mt-8">
                <button
                  type="submit"
                  className="flex-1 bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800 transition"
                >
                  Create Deal
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({
                    title: "",
                    description: "",
                    category: "Food",
                    city: "Kingston",
                    price: "",
                    originalPrice: "",
                    inventory: "",
                    validUntil: "",
                    imageUrl: "",
                    theme: "Authentic",
                  })}
                  className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
                >
                  Reset Form
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === "analytics" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Analytics & Performance</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Revenue Chart */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="font-bold text-lg mb-4">Revenue This Month</h3>
                <div className="text-4xl font-bold text-green-700 mb-2">$1,593.00</div>
                <div className="text-sm text-gray-600">+23% from last month</div>
                <div className="mt-6 h-48 bg-gradient-to-t from-green-100 to-transparent rounded-lg flex items-end justify-center">
                  <div className="text-gray-500 text-sm">Chart visualization here</div>
                </div>
              </div>

              {/* Top Performing Deal */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="font-bold text-lg mb-4">Top Performing Deal</h3>
                <div className="text-2xl font-bold mb-2">Rum Punch Happy Hour</div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Sales:</span>
                    <span className="font-semibold">89 deals</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Revenue:</span>
                    <span className="font-semibold text-green-700">$534.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Rating:</span>
                    <span className="font-semibold">4.9★</span>
                  </div>
                </div>
              </div>

              {/* Recent Reviews */}
              <div className="md:col-span-2 bg-white rounded-lg shadow-md p-6">
                <h3 className="font-bold text-lg mb-4">Recent Customer Reviews</h3>
                <div className="space-y-4">
                  {[
                    { name: "Sarah M.", rating: 5, comment: "Best jerk chicken in Montego Bay! Authentic flavor." },
                    { name: "Marcus J.", rating: 5, comment: "Amazing deal! The festival was crispy perfection." },
                    { name: "Lisa K.", rating: 4, comment: "Great value, food was delicious. Will be back!" },
                  ].map((review, idx) => (
                    <div key={idx} className="border-b border-gray-200 pb-4 last:border-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold">{review.name}</span>
                        <span className="text-yellow-500">{"★".repeat(review.rating)}</span>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
