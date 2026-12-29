"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { ConfirmationResult, GoogleAuthProvider, RecaptchaVerifier, isSignInWithEmailLink, onAuthStateChanged, sendSignInLinkToEmail, signInWithEmailLink, signInWithPhoneNumber, signInWithPopup, signOut, User } from "firebase/auth";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Check, Heart, Mail, MessageSquareText, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { auth } from "@/lib/firebase";

const perks = ["Save favorites across devices", "Access purchases anytime", "Fast and secure checkout"];
const countries = [
  { id: "IN", name: "India", code: "+91" },
  { id: "US", name: "United States", code: "+1" },
  { id: "GB", name: "United Kingdom", code: "+44" },
  { id: "AE", name: "United Arab Emirates", code: "+971" },
  { id: "CA", name: "Canada", code: "+1" },
  { id: "AU", name: "Australia", code: "+61" },
  { id: "SG", name: "Singapore", code: "+65" },
  { id: "NZ", name: "New Zealand", code: "+64" },
  { id: "FR", name: "France", code: "+33" },
  { id: "DE", name: "Germany", code: "+49" },
];
type Method = "email" | "phone";

function AuthForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";
  const [method, setMethod] = useState<Method>("email");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("IN");
  const [code, setCode] = useState("");
  const [phoneStep, setPhoneStep] = useState<"number" | "code">("number");
  const [emailLinkPending, setEmailLinkPending] = useState(false);
  const [loading, setLoading] = useState<"email" | "phone" | "google" | "verify" | null>(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [resendSeconds, setResendSeconds] = useState(0);
  const confirmationRef = useRef<ConfirmationResult | null>(null);
  const recaptchaRef = useRef<RecaptchaVerifier | null>(null);

  const friendlyError = (message: string) => message.replace("Firebase: ", "").replace(/\([^)]*\)/g, "").replaceAll("auth/", "").replaceAll("-", " ").trim();
  const finishSignIn = () => router.replace(redirect);
  const normalizedPhone = (value: string, dialCode: string) => {
    const digits = value.replace(/\D/g, "").replace(/^0+/, "");
    return `${dialCode}${digits}`;
  };
  const clearRecaptcha = () => {
    try {
      recaptchaRef.current?.clear();
    } catch {
      // Clearing a stale verifier should not prevent a fresh attempt.
    } finally {
      recaptchaRef.current = null;
    }
  };

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  useEffect(() => {
    if (resendSeconds <= 0) return;
    const timer = window.setTimeout(() => setResendSeconds((seconds) => seconds - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [resendSeconds]);

  const completeEmailLink = async (verifiedEmail: string) => {
    setLoading("verify"); setError("");
    try {
      await signInWithEmailLink(auth, verifiedEmail, window.location.href);
      window.localStorage.removeItem("emailForSignIn");
      finishSignIn();
    } catch (caughtError) { setError(friendlyError(caughtError instanceof Error ? caughtError.message : "This sign-in link is invalid or expired.")); }
    finally { setLoading(null); }
  };

  useEffect(() => {
    if (!isSignInWithEmailLink(auth, window.location.href)) return;
    const savedEmail = window.localStorage.getItem("emailForSignIn");
    if (savedEmail) { setEmail(savedEmail); completeEmailLink(savedEmail); }
    else { setEmailLinkPending(true); setMethod("email"); setNotice("For your security, enter the email address that received this link."); }
  // The URL is immutable for the life of this page; this runs once to complete a sign-in link.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => () => clearRecaptcha(), []);

  const handleEmail = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (emailLinkPending) return completeEmailLink(email.trim());
    setError(""); setNotice(""); setLoading("email");
    const normalizedEmail = email.trim();
    try {
      window.localStorage.setItem("emailForSignIn", normalizedEmail);
      await sendSignInLinkToEmail(auth, normalizedEmail, { url: `${window.location.origin}/signin?redirect=${encodeURIComponent(redirect)}`, handleCodeInApp: true });
      setNotice("Check your inbox. We sent you a secure sign-in link that expires shortly.");
    } catch (caughtError) { setError(friendlyError(caughtError instanceof Error ? caughtError.message : "Unable to send the email link.")); }
    finally { setLoading(null); }
  };

  const handleGoogle = async () => {
    setError(""); setLoading("google");
    try { await signInWithPopup(auth, new GoogleAuthProvider()); finishSignIn(); }
    catch (caughtError) {
      const code = (caughtError as { code?: string })?.code;
      setError(code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request" ? "Google sign-in was closed before it finished. Try again when you are ready." : friendlyError(caughtError instanceof Error ? caughtError.message : "Unable to continue with Google."));
    }
    finally { setLoading(null); }
  };

  const sendPhoneCode = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(""); setNotice(""); setLoading("phone");
    try {
      clearRecaptcha();
      const verifier = new RecaptchaVerifier(auth, "recaptcha-container", { size: "invisible" });
      recaptchaRef.current = verifier;
      const dialCode = countries.find(({ id }) => id === country)?.code ?? "+91";
      const targetPhone = normalizedPhone(phone, dialCode);
      confirmationRef.current = await signInWithPhoneNumber(auth, targetPhone, verifier);
      setPhoneStep("code"); setResendSeconds(45); setNotice(`A verification code was sent to ${targetPhone}.`);
    } catch (caughtError) {
      clearRecaptcha();
      setError(friendlyError(caughtError instanceof Error ? caughtError.message : "Unable to send the SMS code."));
    } finally { setLoading(null); }
  };

  const verifyPhoneCode = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!confirmationRef.current) return;
    setError(""); setLoading("verify");
    try { await confirmationRef.current.confirm(code.trim()); finishSignIn(); }
    catch (caughtError) { setError(friendlyError(caughtError instanceof Error ? caughtError.message : "That code is invalid or expired. Request a new code and try again.")); }
    finally { setLoading(null); }
  };

  const resendPhoneCode = async () => {
    if (resendSeconds > 0 || loading) return;
    await sendPhoneCode({ preventDefault: () => undefined } as React.FormEvent<HTMLFormElement>);
  };

  return (
    <main className="relative min-h-[calc(100vh-76px)] overflow-hidden px-4 py-8 sm:px-6 lg:grid lg:grid-cols-2 lg:px-8 lg:py-12">
      <div className="pointer-events-none absolute -left-28 top-10 h-80 w-80 rounded-full bg-rose-200/65 blur-3xl" /><div className="pointer-events-none absolute -right-28 bottom-0 h-96 w-96 rounded-full bg-violet-200/65 blur-3xl" />
      <section className="relative order-2 mx-auto flex w-full max-w-xl flex-col justify-center rounded-[2rem] border border-white/70 bg-neutral-900 px-7 py-10 text-white shadow-2xl shadow-violet-200/30 sm:px-10 lg:order-1 lg:mx-0 lg:max-w-none lg:px-14 xl:px-20"><span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[.14em] text-rose-200"><Sparkles size={13} /> Bunny Templates</span><h1 className="mt-7 text-4xl font-semibold tracking-[-.055em] sm:text-5xl">Make every moment <span className="text-rose-300">matter more.</span></h1><p className="mt-5 max-w-md leading-7 text-neutral-300">No passwords to remember. Use a secure email link, a one-time SMS code, or Google to get started.</p><div className="mt-10 space-y-4">{perks.map((perk) => <div key={perk} className="flex items-center gap-3 text-sm text-neutral-200"><span className="grid h-6 w-6 place-items-center rounded-full bg-rose-300 text-neutral-900"><Check size={15} strokeWidth={3} /></span>{perk}</div>)}</div><div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-5"><Heart size={18} className="fill-rose-300 text-rose-300" /><p className="mt-3 text-sm leading-6 text-neutral-200">&quot;Simple, thoughtful templates for the moments you want people to remember.&quot;</p></div></section>

      <section className="relative order-1 mx-auto mt-6 flex w-full max-w-xl items-center lg:order-2 lg:mt-0 lg:max-w-none lg:px-10 xl:px-20"><div className="w-full rounded-[2rem] border border-white/80 bg-white/80 p-6 shadow-[0_20px_60px_-35px_rgba(83,43,102,.45)] backdrop-blur sm:p-9"><p className="text-xs font-bold uppercase tracking-[.14em] text-rose-500">Welcome</p><h2 className="mt-2 text-3xl font-semibold tracking-tight">Sign in, your way.</h2><p className="mt-2 text-sm text-neutral-500">Choose the secure option that works best for you.</p>{user && <div className="mt-5 flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800"><span>Signed in as {user.email || user.phoneNumber || "your account"}</span><button type="button" onClick={() => signOut(auth)} className="font-semibold underline underline-offset-2">Sign out</button></div>}<div id="recaptcha-container" className="absolute" /><div className="mt-7 grid grid-cols-2 rounded-2xl bg-neutral-100 p-1"><button onClick={() => { setMethod("email"); setError(""); setNotice(""); }} className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${method === "email" ? "bg-white text-neutral-900 shadow-sm" : "text-neutral-500"}`}><Mail size={16} /> Email link</button><button onClick={() => { setMethod("phone"); setError(""); setNotice(""); }} className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${method === "phone" ? "bg-white text-neutral-900 shadow-sm" : "text-neutral-500"}`}><Phone size={16} /> Phone OTP</button></div>
        {method === "email" ? <form onSubmit={handleEmail} className="mt-7"><label className="block text-sm font-medium">Email address<div className="relative mt-2"><Mail size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" /><input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className="w-full rounded-xl border border-neutral-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-neutral-400 focus:border-rose-300 focus:ring-4 focus:ring-rose-100" /></div></label><button type="submit" disabled={loading !== null} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-60">{loading === "email" || loading === "verify" ? "Please wait..." : emailLinkPending ? "Confirm email and sign in" : "Email me a secure link"}<ArrowRight size={16} /></button></form> : phoneStep === "number" ? <form onSubmit={sendPhoneCode} className="mt-7"><label className="block text-sm font-medium">Phone number<div className="mt-2 flex overflow-hidden rounded-xl border border-neutral-200 bg-white transition focus-within:border-rose-300 focus-within:ring-4 focus-within:ring-rose-100"><select aria-label="Country calling code" value={country} onChange={(event) => setCountry(event.target.value)} className="max-w-[9.5rem] shrink-0 border-r border-neutral-200 bg-transparent px-2.5 text-sm outline-none sm:px-3">{countries.map(({ id, name, code: dialCode }) => <option key={id} value={id}>{name} ({dialCode})</option>)}</select><input required type="tel" inputMode="tel" autoComplete="tel-national" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="98765 43210" className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm outline-none placeholder:text-neutral-400 sm:px-4" /></div><span className="mt-2 block text-xs text-neutral-400">Choose your country code, then enter your mobile number.</span></label><button type="submit" disabled={loading !== null} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-60">{loading === "phone" ? "Sending code..." : "Send verification code"}<MessageSquareText size={16} /></button></form> : <form onSubmit={verifyPhoneCode} className="mt-7"><label className="block text-sm font-medium">Six-digit verification code<input required inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, ""))} placeholder="000000" className="mt-2 w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-center text-xl font-semibold tracking-[.45em] outline-none transition placeholder:tracking-normal placeholder:text-neutral-400 focus:border-rose-300 focus:ring-4 focus:ring-rose-100" /></label><button type="submit" disabled={loading !== null} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-60">{loading === "verify" ? "Verifying..." : "Verify and sign in"}<ShieldCheck size={16} /></button><button type="button" disabled={resendSeconds > 0 || loading !== null} onClick={resendPhoneCode} className="mt-3 w-full text-sm font-medium text-rose-600 underline underline-offset-4 disabled:cursor-not-allowed disabled:opacity-50">{resendSeconds > 0 ? `Resend code in ${resendSeconds}s` : "Resend OTP"}</button><button type="button" onClick={() => { setPhoneStep("number"); setCode(""); setNotice(""); setResendSeconds(0); confirmationRef.current = null; }} className="mt-3 w-full text-sm font-medium text-rose-600 underline underline-offset-4">Use a different number</button></form>}
        <div className="my-7 flex items-center gap-3 text-xs text-neutral-400"><span className="h-px flex-1 bg-neutral-200" />or<span className="h-px flex-1 bg-neutral-200" /></div><button onClick={handleGoogle} disabled={loading !== null} className="flex w-full items-center justify-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-3.5 text-sm font-semibold transition hover:border-rose-200 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-60"><span className="grid h-5 w-5 place-items-center rounded-full bg-gradient-to-br from-blue-500 via-red-500 to-amber-400 text-[10px] font-bold text-white">G</span>{loading === "google" ? "Connecting..." : "Continue with Google"}</button>{notice && <p role="status" className="mt-5 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{notice}</p>}{error && <p role="alert" className="mt-5 rounded-xl bg-rose-50 px-4 py-3 text-sm capitalize text-rose-700">{error}</p>}<p className="mt-6 text-center text-xs leading-5 text-neutral-400">By continuing, you agree to our <a href="/terms" className="underline underline-offset-2">Terms</a> and <a href="/privacy" className="underline underline-offset-2">Privacy Policy</a>.</p></div></section>
    </main>
  );
}

export default function AuthPage() {
  return <Suspense fallback={<main className="grid min-h-[calc(100vh-76px)] place-items-center"><p className="text-sm text-neutral-500">Loading secure sign-in...</p></main>}><AuthForm /></Suspense>;
}
