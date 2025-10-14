'use client';
import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import type { Deal } from '@lj/core/src/types';

export default function DealsPage(){
  const [deals,setDeals] = useState<Deal[]>([]);
  useEffect(()=>{ (async()=>{
    const snap = await getDocs(collection(db,'deals'));
    setDeals(snap.docs.map(d=>({ id:d.id, ...(d.data() as any) })));
  })(); },[]);
  return (<div><h1>All Deals</h1><pre>{JSON.stringify(deals,null,2)}</pre></div>);
}
