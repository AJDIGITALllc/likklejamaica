'use client';
import { useState } from 'react';

export default function AdminPage(){
  const [uid,setUid] = useState('');
  const run = async ()=> {
    const url = `http://127.0.0.1:5001/likklejamaica-299d0/us-central1/rebuildFeed?uid=${encodeURIComponent(uid)}`;
    const res = await fetch(url);
    alert(await res.text());
  };
  return (
    <div>
      <h1>Admin</h1>
      <input placeholder='User UID' value={uid} onChange={e=>setUid(e.target.value)} />
      <button onClick={run} style={{marginLeft:8}}>Rebuild Feed</button>
    </div>
  );
}
