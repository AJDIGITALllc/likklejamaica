"use client";
import { useEffect, useState } from "react";
import { auth } from "@/src/lib/firebase";
import { onAuthStateChanged, signOut, User } from "firebase/auth";

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User|null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => onAuthStateChanged(auth, u => { setUser(u); setReady(true); }), []);
  if (!ready) return <div className="p-6">Loading…</div>;
  if (!user) return <a href="/auth" className="p-6 underline">Sign in</a>;
  return (
    <div>
      <div className="p-2 text-sm">Signed in as {user.email || user.phoneNumber} · <button className="underline" onClick={()=>signOut(auth)}>Sign out</button></div>
      {children}
    </div>
  );
}
