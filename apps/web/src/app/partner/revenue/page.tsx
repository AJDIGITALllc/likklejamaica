"use client";

import { useEffect, useMemo, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { auth } from "@/lib/firebase";
import Navigation from "@/components/Navigation";

type PartnerLedger = { 
  amount: number; 
  orderId?: string; 
  paymentIntentId?: string;
  createdAt?: any;
};

/**
 * Simple assumption: partnerId === current uid.
 * If you store partnerId elsewhere, replace accordingly.
 */
export default function PartnerRevenuePage() {
  const [rows, setRows] = useState<PartnerLedger[]>([]);
  const [partnerId, setPartnerId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setPartnerId(user?.uid || null);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!partnerId) return;
    const q = query(
      collection(db, "ledgers"),
      where("type", "==", "partner"),
      where("partnerId", "==", partnerId)
    );
    const off = onSnapshot(q, (snap) => setRows(snap.docs.map((d) => d.data() as any)));
    return () => off();
  }, [partnerId]);

  const total = useMemo(() => rows.reduce((s, r) => s + (r.amount || 0), 0), [rows]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-700 to-green-800 rounded-lg p-8 mb-8 text-white">
          <h1 className="text-3xl font-bold mb-2">Your Earnings 💵</h1>
          <p className="opacity-90">Track your revenue from Likkle Jamaica deals</p>
          <div className="mt-6 bg-white/20 backdrop-blur rounded-lg p-6">
            <div className="text-sm opacity-90 mb-1">Total Earnings (Net)</div>
            <div className="text-5xl font-bold">${(total / 100).toFixed(2)}</div>
            <div className="text-sm opacity-90 mt-2">90% of sale price (10% platform fee)</div>
          </div>
        </div>

        {/* Earnings List */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold mb-6">Transaction History</h2>
          
          {rows.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-2">No earnings yet</h3>
              <p className="text-gray-600 mb-4">
                {partnerId 
                  ? "Start selling deals to earn revenue!"
                  : "Sign in to view your earnings"
                }
              </p>
              {partnerId && (
                <a href="/merchant" className="inline-block bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800 transition">
                  Create Your First Deal
                </a>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {rows.map((r, i) => (
                <div key={i} className="border-2 border-gray-200 rounded-lg p-4 hover:border-green-700 transition">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold">Order #{r.orderId?.slice(0, 8) || "N/A"}</div>
                      <div className="text-sm text-gray-600 font-mono">
                        {r.paymentIntentId?.slice(0, 20) || ""}
                      </div>
                      {r.createdAt && (
                        <div className="text-xs text-gray-500 mt-1">
                          {new Date(r.createdAt?.seconds * 1000).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                    <div className="text-2xl font-bold text-green-700">
                      +${(r.amount / 100).toFixed(2)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Stats */}
        {rows.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-sm text-gray-600 mb-2">Total Transactions</div>
              <div className="text-3xl font-bold text-gray-900">{rows.length}</div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-sm text-gray-600 mb-2">Average Payout</div>
              <div className="text-3xl font-bold text-gray-900">
                ${(total / rows.length / 100).toFixed(2)}
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-sm text-gray-600 mb-2">Pending Withdrawal</div>
              <div className="text-3xl font-bold text-green-700">
                ${(total / 100).toFixed(2)}
              </div>
              <button className="mt-3 w-full bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition text-sm">
                Request Payout
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
