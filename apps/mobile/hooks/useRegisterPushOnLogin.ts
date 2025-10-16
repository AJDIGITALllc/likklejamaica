import { useEffect } from "react";
import { registerPushToken } from "../lib/notifications";
import { getAuth, onAuthStateChanged } from "firebase/auth";

export function useRegisterPushOnLogin() {
  useEffect(() => {
    const off = onAuthStateChanged(getAuth(), (u) => { if (u) registerPushToken(); });
    return () => off();
  }, []);
}
