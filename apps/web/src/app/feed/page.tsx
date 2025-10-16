"use client";
import { useEffect, useState } from "react";
import { collection, getDocs, limit, orderBy, query } from "firebase/firestore";
import { httpsCallable, getFunctions } from "firebase/functions";
import { db } from "@/lib/firebase";
import FeedDealCard from "@/components/FeedDealCard";
import Carousel from "@/components/Carousel";
import Navigation from "@/components/Navigation";

type Row = { type: "deal"; deal: any } | { type: "carousel"; items: any[] };

export default function FeedPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const N = 6;

  useEffect(() => {
    (async () => {
      try {
        const dealsQ = query(collection(db, "deals"), orderBy("createdAt", "desc"), limit(40));
        const dealsSnap = await getDocs(dealsQ);
        const deals = dealsSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

        const fn = httpsCallable(getFunctions(), "getPartnerCarousel");
        const car = await fn({ limit: 10 });
        const items = (car.data as any)?.items ?? [];

        const out: Row[] = [];
        let inserted = false;
        deals.forEach((d, i) => {
          out.push({ type: "deal", deal: d });
          if ((i + 1) % N === 0 && items.length > 0) {
            out.push({ type: "carousel", items });
            inserted = true;
          }
        });
        if (!inserted && items.length) {
          out.splice(Math.min(deals.length, N), 0, { type: "carousel", items });
        }

        setRows(out);
      } catch (error) {
        console.error("Error loading feed:", error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Discover Deals 🔥</h1>
          <p className="text-gray-600">Your personalized feed of Jamaican deals</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="text-xl">Loading feed...</div>
          </div>
        ) : rows.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📭</div>
            <h2 className="text-2xl font-bold mb-2">No deals yet</h2>
            <p className="text-gray-600">Check back soon for amazing deals!</p>
          </div>
        ) : (
          rows.map((r, i) =>
            r.type === "deal" ? (
              <FeedDealCard key={r.deal.id} deal={r.deal} />
            ) : (
              <Carousel key={`c-${i}`} items={r.items} />
            )
          )
        )}
      </main>
    </div>
  );
}
