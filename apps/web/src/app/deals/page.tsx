"use client";
import { useEffect, useState } from "react";
import { db } from "@/src/lib/firebase";
import { collection, getDocs, query, where, orderBy, limit } from "firebase/firestore";

type Deal = { id:string; title:string; price?:number; active?:boolean };

export default function DealsPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const q = query(
        collection(db, "deals"),
        where("active", "==", true),
        orderBy("title"),
        limit(50)
      );
      const snap = await getDocs(q);
      setDeals(snap.docs.map(d => ({ id: d.id, ...(d.data() as any) })));
      setLoading(false);
    })();
  }, []);

  if (loading) return <main className="p-6">Loading…</main>;
  if (!deals.length) return <main className="p-6">No deals</main>;

  return (
    <main className="p-6 space-y-3">
      {deals.map(d => (
        <div key={d.id} className="border p-4 rounded">
          <div className="text-lg font-bold">{d.title}</div>
          <div className="opacity-70">
            {typeof d.price === "number" ? `$${(d.price / 100).toFixed(2)}` : ""}
          </div>
        </div>
      ))}
    </main>
  );
}
