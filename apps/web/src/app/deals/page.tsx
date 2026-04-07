"use client";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import type { Deal } from "@lj/core/src/types";

export default function DealsPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  useEffect(() => {
    (async () => {
      const snap = await getDocs(collection(db, "deals"));
      setDeals(snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })));
    })();
  }, []);
  return (
    <div>
      <h1>All Deals</h1>
      <pre>{JSON.stringify(deals, null, 2)}</pre>
    </div>
  );
}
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
