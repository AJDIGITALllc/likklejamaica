"use client";
import { useEffect, useState } from "react";
import { collection, query, where, orderBy, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { auth } from "@/lib/firebase";
import Navigation from "@/components/Navigation";

type Transaction = {
  type: string;
  amountCents: number;
  reason?: string;
  createdAt: any;
  orderId?: string;
  campaignId?: string;
};

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    setLoading(true);
    try {
      const uid = auth.currentUser?.uid;
      if (!uid) return;

      const q = query(
        collection(db, "wallet_tx"),
        where("uid", "==", uid),
        orderBy("createdAt", "desc")
      );
      
      const snapshot = await getDocs(q);
      const txs = snapshot.docs.map(doc => doc.data() as Transaction);
      setTransactions(txs);
    } catch (error) {
      console.error("Error loading transactions:", error);
    } finally {
      setLoading(false);
    }
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "welcome": return "🎉";
      case "referral_earned": return "👥";
      case "referral_bonus": return "🎁";
      case "first_purchase": return "🏆";
      case "spend": return "💳";
      case "campaign": return "🚀";
      case "transfer": return "↔️";
      default: return "💰";
    }
  };

  const getTransactionLabel = (type: string) => {
    switch (type) {
      case "welcome": return "Welcome Bonus";
      case "referral_earned": return "Referral Earned";
      case "referral_bonus": return "Referral Bonus";
      case "first_purchase": return "First Purchase Bonus";
      case "spend": return "Credits Used";
      case "campaign": return "Promotion";
      case "transfer": return "Transfer";
      default: return "Transaction";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-700 to-green-800 rounded-lg p-8 mb-8 text-white">
          <h1 className="text-3xl font-bold mb-2">Transaction History 📊</h1>
          <p className="opacity-90">Track all your credit activity</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="text-xl">Loading transactions...</div>
          </div>
        ) : transactions.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-6xl mb-4">💸</div>
            <h2 className="text-2xl font-bold mb-2">No Transactions Yet</h2>
            <p className="text-gray-600 mb-6">Start earning credits through referrals and purchases!</p>
            <a href="/referrals" className="inline-block bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800 transition">
              Get Your Referral Code
            </a>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-6">All Transactions</h2>
            
            <div className="space-y-3">
              {transactions.map((tx, i) => (
                <div key={i} className="border-2 border-gray-200 rounded-lg p-4 hover:border-green-700 transition">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{getTransactionIcon(tx.type)}</span>
                      <div>
                        <div className="font-semibold">{getTransactionLabel(tx.type)}</div>
                        {tx.reason && (
                          <div className="text-sm text-gray-600">{tx.reason}</div>
                        )}
                        <div className="text-xs text-gray-500 mt-1">
                          {tx.createdAt?.toDate ? new Date(tx.createdAt.toDate()).toLocaleString() : "Recently"}
                        </div>
                      </div>
                    </div>
                    <div className={`text-2xl font-bold ${tx.type === "spend" ? "text-red-600" : "text-green-700"}`}>
                      {tx.type === "spend" ? "-" : "+"}${(tx.amountCents / 100).toFixed(2)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
