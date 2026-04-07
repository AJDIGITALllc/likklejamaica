'use client';
import { app } from "@lj/core";
import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, where, orderBy, limit } from 'firebase/firestore';
import type { Deal } from '@lj/core/src/types';

export default function Page() {
  const [deals, setDeals] = useState<Deal[]>([]);
  useEffect(() => {
    (async () => {
      try {
        const q = query(collection(db, 'deals'), where('active', '==', true), orderBy('priceCents', 'asc'), limit(20));
        const snap = await getDocs(q);
        setDeals(snap.docs.map(d => ({ id: d.id, ...(d.data() as any) })));
      } catch (e) { console.error(e); }
    })();
  }, []);
  return (
    <main className="p-6">
      <h1>Discover</h1>
      <ul>
        {deals.map(d => (
          <li key={d.id} style={{ margin: '12px 0', padding: 12, border: '1px solid #eee', borderRadius: 8 }}>
            <div style={{ fontWeight: 600 }}>{d.title}</div>
            <div>${(d.priceCents / 100).toFixed(2)}</div>
          </li>
        ))}
      </ul>
    </main>
  );
}
