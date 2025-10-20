"use client";

import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useEffect, useMemo, useState } from "react";
import Navigation from "@/components/Navigation";

type Ledger = { type: "platform" | "partner"; amount: number; partnerId?: string; orderId?: string };

export default function AdminRevenuePage() {
  const [rows, setRows] = useState<Ledger[]>([]);

  useEffect(() => {
    const q = query(collection(db, "ledgers"), where("type", "==", "platform"));
    const off = onSnapshot(q, (snap) => {
      setRows(snap.docs.map((d) => ({ ...(d.data() as any) })));
    });
    return () => off();
  }, []);

  const total = useMemo(() => rows.reduce((s, r) => s + (r.amount || 0), 0), [rows]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-700 to-yellow-400 rounded-lg p-8 mb-8 text-white">
          <h1 className="text-3xl font-bold mb-2">Platform Revenue 💰</h1>
          <p className="opacity-90">Track your commission earnings from all deals</p>
          <div className="mt-6 bg-white/20 backdrop-blur rounded-lg p-6">
            <div className="text-sm opacity-90 mb-1">Total Platform Fees</div>
            <div className="text-5xl font-bold">${(total / 100).toFixed(2)}</div>
            <div className="text-sm opacity-90 mt-2">10% commission on all sales</div>
          </div>
        </div>

        {/* Revenue Table */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-6">Fee Breakdown by Partner</h2>
          
          {rows.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📊</div>
              <h3 className="text-xl font-bold mb-2">No revenue yet</h3>
              <p className="text-gray-600">Fees will appear here as merchants make sales</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">Order ID</th>
                    <th className="px-4 py-3 text-left font-semibold">Partner ID</th>
                    <th className="px-4 py-3 text-right font-semibold">Platform Fee (USD)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {rows.map((r, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-mono text-sm">{r.orderId || "-"}</td>
                      <td className="px-4 py-3 font-mono text-sm">{r.partnerId || "-"}</td>
                      <td className="px-4 py-3 text-right font-bold text-green-700">
                        ${(r.amount / 100).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-gray-50 font-bold">
                  <tr>
                    <td colSpan={2} className="px-4 py-3 text-right">Total Platform Revenue:</td>
                    <td className="px-4 py-3 text-right text-green-700 text-xl">
                      ${(total / 100).toFixed(2)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-sm text-gray-600 mb-2">Total Transactions</div>
            <div className="text-3xl font-bold text-gray-900">{rows.length}</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-sm text-gray-600 mb-2">Average Fee</div>
            <div className="text-3xl font-bold text-gray-900">
              {rows.length > 0 ? `$${(total / rows.length / 100).toFixed(2)}` : "$0.00"}
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-sm text-gray-600 mb-2">Unique Partners</div>
            <div className="text-3xl font-bold text-gray-900">
              {new Set(rows.map(r => r.partnerId).filter(Boolean)).size}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
