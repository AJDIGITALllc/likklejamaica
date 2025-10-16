"use client";
import { useEffect, useState } from "react";
import { httpsCallable, getFunctions } from "firebase/functions";
import Navigation from "@/components/Navigation";

export default function WalletPage() {
  const [bal, setBal] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  
  const refresh = async () => {
    setLoading(true);
    try {
      const res: any = await httpsCallable(getFunctions(), "walletBalance")();
      setBal(res.data.balanceCents || 0);
    } catch (error) {
      console.error("Error fetching balance:", error);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => { refresh(); }, []);
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-700 to-green-800 rounded-lg p-8 mb-8 text-white">
          <h1 className="text-3xl font-bold mb-2">My Wallet 💰</h1>
          <p className="opacity-90">Manage your credits and rewards</p>
        </div>

        {/* Balance Card */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          <div className="text-sm text-gray-600 mb-2">Available Balance</div>
          {loading ? (
            <div className="text-4xl font-bold text-gray-400">Loading...</div>
          ) : (
            <div className="text-6xl font-bold text-green-700 mb-4">
              ${(bal/100).toFixed(2)}
            </div>
          )}
          <div className="text-sm text-gray-500 mb-6">
            Use credits on your next purchase
          </div>
          <button 
            onClick={refresh}
            className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition"
          >
            Refresh Balance
          </button>
        </div>

        {/* Info Card */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">💡 How Credits Work</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-green-700 font-bold">✓</span>
              <span className="text-gray-700">Earn credits through referrals and special promotions</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-700 font-bold">✓</span>
              <span className="text-gray-700">Get bonus credits on select deals</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-700 font-bold">✓</span>
              <span className="text-gray-700">Credits automatically applied at checkout</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-700 font-bold">✓</span>
              <span className="text-gray-700">Pay remaining balance with card</span>
            </li>
          </ul>
        </div>

        {/* Coming Soon */}
        <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-6 mt-6">
          <h3 className="font-bold text-lg mb-2">🚀 Coming Soon</h3>
          <p className="text-gray-700">
            Transfer credits to friends, view transaction history, and earn rewards for purchases!
          </p>
        </div>
      </main>
    </div>
  );
}
