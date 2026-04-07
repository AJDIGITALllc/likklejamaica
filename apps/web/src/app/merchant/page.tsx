'use client';
import { useState } from 'react';
import { db } from '@/lib/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

export default function MerchantPage(){
  const [title,setTitle] = useState('');
  const [price,setPrice] = useState(500); // cents
  const save = async ()=> {
    const id = crypto.randomUUID();
    await setDoc(doc(db,'deals',id), { title, priceCents: Number(price), active:true, createdAt: serverTimestamp() });
    setTitle(''); setPrice(500); alert('Saved!');
  };
  return (
    <div>
      <h1>Merchant Dashboard</h1>
      <input placeholder='Title' value={title} onChange={e=>setTitle(e.target.value)} />
      <input type='number' value={price} onChange={e=>setPrice(Number(e.target.value))} />
      <button onClick={save} style={{marginLeft:8}}>Create Deal</button>
    </div>
  );
}
