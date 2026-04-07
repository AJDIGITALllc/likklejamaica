"use client";
import { useEffect, useRef, useState } from "react";
import { auth } from "@/lib/firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult,
} from "firebase/auth";

export default function AuthPage() {
  // Email/password
  const [email, setEmail] = useState(""); const [pass, setPass] = useState(""); const [errE, setErrE] = useState<string>("");

  // Phone OTP
  const [phone, setPhone] = useState(""); const [otp, setOtp] = useState("");
  const [confirm, setConfirm] = useState<ConfirmationResult|null>(null);
  const [errP, setErrP] = useState<string>("");
  const recaptchaDiv = useRef<HTMLDivElement>(null);
  const recaptcha = useRef<RecaptchaVerifier | null>(null);

  useEffect(() => {
    if (!recaptcha.current && typeof window !== 'undefined') {
      // initialize once for the page; empty options are fine for basic usage
      recaptcha.current = new RecaptchaVerifier(auth, 'recaptcha-container', {});
    }
  }, []);

  const doEmailSignUp = async () => {
    try { setErrE(""); await createUserWithEmailAndPassword(auth, email, pass); }
    catch (e:any){ setErrE(e.message); }
  };
  const doEmailSignIn = async () => {
    try { setErrE(""); await signInWithEmailAndPassword(auth, email, pass); }
    catch (e:any){ setErrE(e.message); }
  };

  const sendOtp = async () => {
    try {
      setErrP("");
      if (!recaptcha.current) return;
      const c = await signInWithPhoneNumber(auth, phone, recaptcha.current);
      setConfirm(c);
    } catch(e:any){ setErrP(e.message); }
  };
  const verifyOtp = async () => {
    try { setErrP(""); if (!confirm) return; await confirm.confirm(otp); }
    catch(e:any){ setErrP(e.message); }
  };

  return (
    <main className="p-6 max-w-md space-y-8">
      <h1 className="text-2xl font-bold">Sign in</h1>

      <section className="space-y-2">
        <h2 className="font-semibold">Email</h2>
        <input className="border p-2 w-full" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" className="border p-2 w-full" placeholder="password" value={pass} onChange={e=>setPass(e.target.value)} />
        <div className="flex gap-2">
          <button className="border px-3 py-2" onClick={doEmailSignIn}>Sign in</button>
          <button className="border px-3 py-2" onClick={doEmailSignUp}>Create account</button>
        </div>
        {errE && <div className="text-red-600 text-sm">{errE}</div>}
      </section>

      <section className="space-y-2">
        <h2 className="font-semibold">Phone (OTP)</h2>
        <input className="border p-2 w-full" placeholder="+15555550123" value={phone} onChange={e=>setPhone(e.target.value)} />
        {!confirm ? (
          <button className="border px-3 py-2" onClick={sendOtp}>Send code</button>
        ) : (
          <div className="space-y-2">
            <input className="border p-2 w-full" placeholder="123456" value={otp} onChange={e=>setOtp(e.target.value)} />
            <button className="border px-3 py-2" onClick={verifyOtp}>Verify</button>
          </div>
        )}
        {errP && <div className="text-red-600 text-sm">{errP}</div>}
        <div id="recaptcha-container" />
        <p className="text-xs opacity-70">For the Auth Emulator, add a test phone in Emulator UI → Authentication → Phone.</p>
      </section>
    </main>
  );
}
