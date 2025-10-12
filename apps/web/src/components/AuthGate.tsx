"use client";
import { useEffect, useState } from "react";
import { auth } from "@/src/lib/firebase";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
/**
 * @file This file defines the AuthGate component, which handles user authentication.
 * It ensures that only authenticated users can access the child components.
 */

/**
 * The AuthGate component.
 *
 * @remarks
 * This component checks the user's authentication state and renders the child components
 * only if the user is authenticated. If the user is not authenticated, it displays a
 * "Sign in" link.
 *
 * @param {object} props - The properties for the component.
 * @param {React.ReactNode} props.children - The child components to be rendered.
 * @returns {JSX.Element} The AuthGate component.
 */
export default function AuthGate({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(
    () =>
      onAuthStateChanged(auth, (u) => {
        setUser(u);
        setReady(true);
      }),
    [],
  );
  if (!ready) return <div className="p-6">Loading…</div>;
  if (!user)
    return (
      <a href="/auth" className="p-6 underline">
        Sign in
      </a>
    );
  return (
    <div>
      <div className="p-2 text-sm">
        Signed in as {user.email || user.phoneNumber} ·{" "}
        <button className="underline" onClick={() => signOut(auth)}>
          Sign out
        </button>
      </div>
      {children}
    </div>
  );
}
