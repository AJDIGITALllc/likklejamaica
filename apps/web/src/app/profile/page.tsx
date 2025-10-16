"use client";
import { useState } from "react";
import Navigation from "@/components/Navigation";
import Link from "next/link";

type Order = {
  id: string;
  dealTitle: string;
  dealImage: string;
  merchant: string;
  purchaseDate: string;
  price: number;
  qrCode: string;
  status: "active" | "redeemed" | "expired";
};

const mockOrders: Order[] = [
  {
    id: "order-1",
    dealTitle: "Scotchies Jerk Chicken Combo",
    dealImage: "https://images.unsplash.com/photo-1632778187753-f13f4e25d6f4?w=400",
    merchant: "Scotchies Jerk Centre",
    purchaseDate: "2025-10-15",
    price: 1500,
    qrCode: "QR12345ABC",
    status: "active",
  },
  {
    id: "order-2",
    dealTitle: "Golden Krust Beef Patties - 6 Pack",
    dealImage: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400",
    merchant: "Golden Krust",
    purchaseDate: "2025-10-12",
    price: 800,
    qrCode: "QR98765XYZ",
    status: "redeemed",
  },
  {
    id: "order-3",
    dealTitle: "Blue Mountain Coffee - 2 Pounds",
    dealImage: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400",
    merchant: "Café Blue",
    purchaseDate: "2025-10-08",
    price: 4500,
    qrCode: "QR55555DEF",
    status: "redeemed",
  },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"orders" | "wallet" | "settings">("orders");
  
  const walletBalance = 2500;
  const referralCredits = 1200;
  const totalSpent = mockOrders.reduce((sum, order) => sum + order.price, 0);
  const totalSaved = 3500;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* User Header */}
        <div className="bg-gradient-to-r from-green-700 to-yellow-400 rounded-lg p-8 mb-8 text-white">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-4xl font-bold">
              JD
            </div>
            <div>
              <h1 className="text-3xl font-bold">Jamaica Dreamer</h1>
              <p className="text-sm opacity-90">Member since October 2025</p>
              <div className="mt-2 bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-semibold inline-block">
                🌟 VIP Member
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <div className="text-2xl font-bold">{mockOrders.length}</div>
              <div className="text-sm opacity-90">Deals Purchased</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <div className="text-2xl font-bold">${(totalSaved / 100).toFixed(0)}</div>
              <div className="text-sm opacity-90">Total Saved</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <div className="text-2xl font-bold">${(walletBalance / 100).toFixed(0)}</div>
              <div className="text-sm opacity-90">Wallet Balance</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <div className="text-2xl font-bold">{mockOrders.filter(o => o.status === "redeemed").length}</div>
              <div className="text-sm opacity-90">Redeemed</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab("orders")}
            className={`px-6 py-3 font-semibold transition ${
              activeTab === "orders"
                ? "border-b-2 border-green-700 text-green-700"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            My Orders
          </button>
          <button
            onClick={() => setActiveTab("wallet")}
            className={`px-6 py-3 font-semibold transition ${
              activeTab === "wallet"
                ? "border-b-2 border-green-700 text-green-700"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Wallet
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`px-6 py-3 font-semibold transition ${
              activeTab === "settings"
                ? "border-b-2 border-green-700 text-green-700"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Settings
          </button>
        </div>

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Purchase History</h2>
            <div className="space-y-4">
              {mockOrders.map((order) => (
                <div key={order.id} className="bg-white rounded-lg shadow-md p-6 flex gap-6">
                  <img
                    src={order.dealImage}
                    alt={order.dealTitle}
                    className="w-32 h-32 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-xl font-bold">{order.dealTitle}</h3>
                        <p className="text-gray-600">{order.merchant}</p>
                      </div>
                      <div
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          order.status === "active"
                            ? "bg-green-100 text-green-700"
                            : order.status === "redeemed"
                            ? "bg-gray-100 text-gray-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {order.status === "active" ? "Ready to Use" : order.status === "redeemed" ? "Redeemed ✓" : "Expired"}
                      </div>
                    </div>
                    <div className="text-sm text-gray-500 mb-4">
                      Purchased on {new Date(order.purchaseDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-2xl font-bold text-green-700">
                        ${(order.price / 100).toFixed(2)}
                      </div>
                      {order.status === "active" && (
                        <button className="bg-yellow-400 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition">
                          View QR Code
                        </button>
                      )}
                      <Link href={`/deals/${order.id}`} className="text-green-700 hover:underline font-semibold">
                        View Deal
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Wallet Tab */}
        {activeTab === "wallet" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Wallet & Credits</h2>

            {/* Wallet Balance Card */}
            <div className="bg-gradient-to-br from-green-700 to-green-800 text-white rounded-lg p-8 mb-6 shadow-xl">
              <div className="text-sm opacity-90 mb-2">Available Balance</div>
              <div className="text-5xl font-bold mb-4">${(walletBalance / 100).toFixed(2)}</div>
              <div className="flex gap-3">
                <button className="bg-yellow-400 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition">
                  Add Funds
                </button>
                <button className="bg-white/20 backdrop-blur px-6 py-2 rounded-lg font-semibold hover:bg-white/30 transition">
                  Withdraw
                </button>
              </div>
            </div>

            {/* Referral Credits */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">🎁</span>
                  <div>
                    <h3 className="font-bold text-lg">Referral Credits</h3>
                    <p className="text-sm text-gray-600">Earn $5 per friend!</p>
                  </div>
                </div>
                <div className="text-3xl font-bold text-green-700 mb-4">
                  ${(referralCredits / 100).toFixed(2)}
                </div>
                <button className="w-full bg-green-700 text-white py-2 rounded-lg font-semibold hover:bg-green-800 transition">
                  Invite Friends
                </button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">💳</span>
                  <div>
                    <h3 className="font-bold text-lg">Payment Methods</h3>
                    <p className="text-sm text-gray-600">Manage cards & accounts</p>
                  </div>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-mono">•••• 4242</span>
                    <span className="text-gray-500">Visa</span>
                  </div>
                </div>
                <button className="w-full border-2 border-gray-300 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-50 transition">
                  Add Payment Method
                </button>
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="font-bold text-lg mb-4">Recent Transactions</h3>
              <div className="space-y-3">
                {[
                  { type: "purchase", title: "Scotchies Jerk Chicken Combo", amount: -1500, date: "Oct 15" },
                  { type: "referral", title: "Referral Credit from @marleys_fan", amount: 500, date: "Oct 14" },
                  { type: "purchase", title: "Golden Krust Patties", amount: -800, date: "Oct 12" },
                  { type: "refund", title: "Refund - Deal Expired", amount: 1200, date: "Oct 10" },
                ].map((txn, idx) => (
                  <div key={idx} className="flex items-center justify-between py-3 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        txn.type === "purchase" ? "bg-red-100" : "bg-green-100"
                      }`}>
                        {txn.type === "purchase" ? "🛒" : txn.type === "referral" ? "🎁" : "↩️"}
                      </div>
                      <div>
                        <div className="font-semibold text-sm">{txn.title}</div>
                        <div className="text-xs text-gray-500">{txn.date}</div>
                      </div>
                    </div>
                    <div className={`font-bold ${txn.amount < 0 ? "text-red-600" : "text-green-600"}`}>
                      {txn.amount < 0 ? "-" : "+"}${Math.abs(txn.amount / 100).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Account Settings</h2>
            
            <div className="space-y-6">
              {/* Profile Settings */}
              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="font-bold text-lg mb-4">Profile Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Full Name</label>
                    <input
                      type="text"
                      defaultValue="Jamaica Dreamer"
                      className="w-full border border-gray-300 rounded-lg px-4 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email</label>
                    <input
                      type="email"
                      defaultValue="dreamer@likklejamaica.com"
                      className="w-full border border-gray-300 rounded-lg px-4 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Phone</label>
                    <input
                      type="tel"
                      defaultValue="+1 (876) 555-0123"
                      className="w-full border border-gray-300 rounded-lg px-4 py-2"
                    />
                  </div>
                  <button className="bg-green-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-800 transition">
                    Save Changes
                  </button>
                </div>
              </div>

              {/* Preferences */}
              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="font-bold text-lg mb-4">Preferences</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold">Email Notifications</div>
                      <div className="text-sm text-gray-600">Get notified about new deals</div>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold">SMS Alerts</div>
                      <div className="text-sm text-gray-600">Reminders before deals expire</div>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold">Marketing Emails</div>
                      <div className="text-sm text-gray-600">Weekly digest of hot deals</div>
                    </div>
                    <input type="checkbox" className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Security */}
              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="font-bold text-lg mb-4">Security</h3>
                <div className="space-y-3">
                  <button className="w-full text-left border-2 border-gray-300 rounded-lg px-4 py-3 hover:bg-gray-50 transition">
                    Change Password
                  </button>
                  <button className="w-full text-left border-2 border-gray-300 rounded-lg px-4 py-3 hover:bg-gray-50 transition">
                    Enable Two-Factor Authentication
                  </button>
                  <button className="w-full text-left border-2 border-red-300 text-red-600 rounded-lg px-4 py-3 hover:bg-red-50 transition">
                    Delete Account
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
