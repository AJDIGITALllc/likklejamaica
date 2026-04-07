'use client';
import { httpsCallable, getFunctions } from 'firebase/functions';
import { useState } from 'react';

export default function CheckoutPage(){
  const [dealId, setDealId] = useState('');
  const [resp, setResp] = useState<any>(null);

  const create = async ()=> {
    try{
      const fn = httpsCallable(getFunctions(),'checkoutCreate');
      const r = await fn({ dealId });
      setResp(r.data);
    }catch(e){ console.error(e); }
  };

  return (
    <div>
      <h1>Checkout (stub)</h1>
      <input placeholder='dealId' value={dealId} onChange={e=>setDealId(e.target.value)} />
      <button onClick={create} style={{marginLeft:8}}>Create Payment Intent</button>
      {resp && <pre>{JSON.stringify(resp,null,2)}</pre>}
    </div>
  );
}
