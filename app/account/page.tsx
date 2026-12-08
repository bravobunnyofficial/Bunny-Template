"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { signOut, updateProfile } from "firebase/auth";
import { useRouter } from "next/navigation";
import { BadgeCheck, ChevronRight, Heart, LogOut, Mail, Package, PencilLine, ShieldCheck, Sparkles } from "lucide-react";
import BackButton from "@/components/ui/BackButton";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/lib/useAuth";

export default function AccountPage() {
  const user = useAuth();
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) return;
    const formData = new FormData(event.currentTarget);
    setSaving(true); setStatus("idle");
    try { await updateProfile(user, { displayName: String(formData.get("name") || "").trim() }); setStatus("success"); }
    catch (error) { console.error("Profile update failed", error); setStatus("error"); }
    finally { setSaving(false); }
  };

  const handleLogout = async () => { await signOut(auth); router.push("/"); };

  if (!user) return <main className="grid min-h-[calc(100vh-76px)] place-items-center"><p className="text-sm text-neutral-500">Loading your account...</p></main>;

  const avatar = user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || user.email || "User")}&background=fde7ef&color=be185d`;

  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-20 pt-7 sm:px-6 lg:px-8">
      <BackButton />
      <section className="relative mt-4 overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 px-6 py-9 shadow-[0_20px_60px_-38px_rgba(83,43,102,.5)] backdrop-blur sm:px-10"><div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-rose-200/60 blur-3xl" /><div className="relative flex flex-col gap-6 sm:flex-row sm:items-center"><div className="relative w-fit"><img src={avatar} alt="Your profile" className="h-20 w-20 rounded-[1.5rem] border-4 border-white object-cover shadow-lg" referrerPolicy="no-referrer" /><span className="absolute -bottom-1 -right-1 grid h-7 w-7 place-items-center rounded-full border-2 border-white bg-emerald-500 text-white"><BadgeCheck size={15} /></span></div><div><span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1.5 text-xs font-bold uppercase tracking-[.14em] text-rose-600"><Sparkles size={13} /> Bunny member</span><h1 className="mt-3 text-3xl font-semibold tracking-tight">{user.displayName || "Your account"}</h1><p className="mt-1 flex items-center gap-2 text-sm text-neutral-500"><Mail size={14} /> {user.email}</p></div></div></section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_.65fr]">
        <form onSubmit={handleSave} className="rounded-[2rem] border border-white/70 bg-white/75 p-6 shadow-[0_14px_40px_-30px_rgba(53,28,68,.5)] backdrop-blur sm:p-8"><div className="flex items-start gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-rose-100 text-rose-500"><PencilLine size={19} /></span><div><h2 className="text-xl font-semibold">Profile details</h2><p className="mt-1 text-sm text-neutral-500">Make your account feel more like you.</p></div></div><div className="mt-8 space-y-5"><label className="block text-sm font-medium">Display name<input name="name" required defaultValue={user.displayName || ""} placeholder="Your name" className="mt-2 w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-rose-300 focus:ring-4 focus:ring-rose-100" /></label><label className="block text-sm font-medium">Email address<div className="relative mt-2"><Mail size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" /><input type="email" value={user.email || ""} disabled className="w-full cursor-not-allowed rounded-xl border border-neutral-200 bg-neutral-50 py-3 pl-11 pr-4 text-sm text-neutral-500" /></div><span className="mt-2 block text-xs text-neutral-400">Your email is managed through your sign-in provider.</span></label></div>{status === "success" && <p role="status" className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700"><BadgeCheck size={18} /> Profile updated successfully.</p>}{status === "error" && <p role="alert" className="mt-5 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">Profile could not be updated. Please try again.</p>}<button type="submit" disabled={saving} className="mt-7 inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-60">{saving ? "Saving changes..." : "Save changes"}<ChevronRight size={16} /></button></form>

        <aside className="space-y-5"><div className="rounded-[2rem] border border-white/70 bg-white/75 p-5 shadow-[0_14px_40px_-30px_rgba(53,28,68,.5)] backdrop-blur"><h2 className="text-sm font-semibold">Your shortcuts</h2><div className="mt-4 space-y-2"><Link href="/orders" className="group flex items-center gap-3 rounded-xl p-3 transition hover:bg-violet-50"><span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-100 text-violet-600"><Package size={17} /></span><span className="flex-1"><span className="block text-sm font-medium">My orders</span><span className="block text-xs text-neutral-500">Your downloads</span></span><ChevronRight size={16} className="text-neutral-400 transition group-hover:translate-x-0.5" /></Link><Link href="/wishlist" className="group flex items-center gap-3 rounded-xl p-3 transition hover:bg-rose-50"><span className="grid h-9 w-9 place-items-center rounded-xl bg-rose-100 text-rose-500"><Heart size={17} /></span><span className="flex-1"><span className="block text-sm font-medium">Wishlist</span><span className="block text-xs text-neutral-500">Your saved ideas</span></span><ChevronRight size={16} className="text-neutral-400 transition group-hover:translate-x-0.5" /></Link></div></div><div className="rounded-[2rem] bg-neutral-900 p-5 text-white"><ShieldCheck size={20} className="text-rose-300" /><h2 className="mt-4 text-sm font-semibold">Your account is secure</h2><p className="mt-2 text-xs leading-5 text-neutral-300">Sign-in and payments are handled through trusted, secure providers.</p></div><button onClick={handleLogout} className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white px-5 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"><LogOut size={16} /> Sign out</button></aside>
      </div>
    </main>
  );
}
