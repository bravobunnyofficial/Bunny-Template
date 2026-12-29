"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/lib/useAuth";
import { ChevronRight, Heart, Info, LogOut, Mail, Menu, Moon, Package, Settings, Sparkles, Sun, X } from "lucide-react";

const navigation = [
  { href: "/wishlist", label: "Wishlist", description: "Your saved favorites", icon: Heart },
  { href: "/orders", label: "My orders", description: "Purchases and downloads", icon: Package },
  { href: "/about", label: "About us", description: "The story behind Bunny", icon: Info },
  { href: "/contact", label: "Contact", description: "We are here to help", icon: Mail },
];

export default function Header() {
  const router = useRouter();
  const user = useAuth();
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); setOpenProfile(false); }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const toggleDark = () => {
    const nextDark = !dark;
    setDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
  };

  const closeMenu = () => setOpen(false);

  return (
    <>
    <header className="sticky top-0 z-50 mx-auto flex w-full max-w-[1440px] items-center justify-between border-b border-white/70 bg-white/70 px-5 py-3 backdrop-blur-xl sm:px-8">
      <Link href="/" aria-label="Bunny Templates home" className="transition hover:scale-[1.02]">
        <Image src="/logo.png" alt="Bunny Templates" width={92} height={52} priority className="object-contain" />
      </Link>

      <div className="flex items-center gap-3">
        {user ? (
          <div className="relative">
            {openProfile && <button aria-label="Close account menu" onClick={() => setOpenProfile(false)} className="fixed inset-0 z-40 cursor-default" />}
            <button onClick={() => setOpenProfile(!openProfile)} aria-expanded={openProfile} aria-label="Open account menu" className="relative z-50 rounded-full outline-none ring-offset-2 transition hover:scale-105 focus-visible:ring-2 focus-visible:ring-rose-400">
              <img src={user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || user.email || "User")}`} alt="Your profile" className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-sm" referrerPolicy="no-referrer" />
              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
            </button>
            {openProfile && (
              <div className="fixed left-4 right-4 top-[4.5rem] z-50 mx-auto max-w-[22rem] sm:absolute sm:left-auto sm:right-0 sm:top-auto sm:mx-0 sm:mt-3 overflow-hidden rounded-[1.5rem] border border-white/80 bg-white/95 p-2 shadow-2xl shadow-neutral-900/15 backdrop-blur-xl">
                <div className="relative overflow-hidden rounded-[1.1rem] bg-gradient-to-br from-rose-100 via-white to-violet-100 p-4">
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-rose-200/70 blur-2xl" />
                  <div className="relative flex items-center gap-3"><img src={user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || user.email || "User")}`} alt="" className="h-12 w-12 rounded-2xl border-2 border-white object-cover shadow-sm" referrerPolicy="no-referrer" /><div className="min-w-0"><p className="truncate text-sm font-semibold">{user.displayName || "Your account"}</p><p className="truncate text-xs text-neutral-500">{user.email}</p><span className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/80 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-rose-600"><Sparkles size={11} /> Bunny member</span></div></div>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2"><Link href="/orders" onClick={() => setOpenProfile(false)} className="group rounded-xl bg-neutral-50 p-3 transition hover:bg-violet-50"><Package size={17} className="text-violet-600" /><span className="mt-2 block text-xs font-semibold">My orders</span><span className="text-[11px] text-neutral-500">Your library</span></Link><Link href="/wishlist" onClick={() => setOpenProfile(false)} className="group rounded-xl bg-neutral-50 p-3 transition hover:bg-rose-50"><Heart size={17} className="text-rose-500" /><span className="mt-2 block text-xs font-semibold">Wishlist</span><span className="text-[11px] text-neutral-500">Saved ideas</span></Link></div>
                <div className="my-2 border-t border-neutral-100" />
                <button onClick={() => { setOpenProfile(false); router.push("/account"); }} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition hover:bg-rose-50"><span className="grid h-8 w-8 place-items-center rounded-lg bg-neutral-100 text-neutral-600"><Settings size={16} /></span><span className="flex-1"><span className="block font-medium">Account settings</span><span className="block text-xs text-neutral-500">Manage your profile</span></span><ChevronRight size={16} className="text-neutral-400" /></button>
                <button onClick={() => signOut(auth)} className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-rose-600 transition hover:bg-rose-50"><span className="grid h-8 w-8 place-items-center rounded-lg bg-rose-50"><LogOut size={16} /></span><span className="font-medium">Sign out</span></button>
              </div>
            )}
          </div>
        ) : <Link href="/signin" className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-rose-500">Get started</Link>}

        <button onClick={() => setOpen(true)} aria-expanded={open} aria-controls="more-options" aria-label="Open more options" className="grid h-10 w-10 place-items-center rounded-full border border-neutral-200 bg-white transition hover:border-rose-200 hover:text-rose-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400">
          <Menu size={20} />
        </button>
      </div>

    </header>

      {open && <button aria-label="Close menu" onClick={closeMenu} className="fixed inset-0 z-40 bg-neutral-950/25 backdrop-blur-[2px]" />}
      {open && <aside id="more-options" aria-label="More options" className="fixed right-0 top-0 z-50 flex h-screen w-full max-w-sm flex-col overflow-x-hidden overflow-y-auto overscroll-contain bg-[#fffaf7] p-5 shadow-2xl transition-transform duration-300 sm:p-6">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-5"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-rose-500">Bunny Templates</p><h2 className="mt-1 text-xl font-semibold tracking-tight">More options</h2></div><button onClick={closeMenu} aria-label="Close more options" className="grid h-10 w-10 place-items-center rounded-full border border-neutral-200 bg-white transition hover:bg-rose-50 hover:text-rose-500"><X size={20} /></button></div>

        <nav className="mt-6 space-y-2">{navigation.map(({ href, label, description, icon: Icon }) => <Link key={href} href={href} onClick={closeMenu} className="group flex items-center gap-4 rounded-2xl p-3 transition hover:bg-white hover:shadow-sm"><span className="grid h-10 w-10 place-items-center rounded-xl bg-rose-100 text-rose-500"><Icon size={18} /></span><span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{label}</span><span className="block text-xs text-neutral-500">{description}</span></span><ChevronRight size={17} className="text-neutral-300 transition group-hover:translate-x-0.5 group-hover:text-rose-400" /></Link>)}</nav>

        <div className="mt-6 border-t border-neutral-200 pt-5"><p className="mb-3 px-2 text-xs font-bold uppercase tracking-[.14em] text-neutral-400">Appearance</p><button onClick={toggleDark} className="flex w-full items-center justify-between rounded-2xl bg-white p-3.5 text-sm font-medium shadow-sm transition hover:shadow"><span className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-100 text-violet-600">{dark ? <Sun size={18} /> : <Moon size={18} />}</span>{dark ? "Use light mode" : "Use dark mode"}</span><span className="relative h-6 w-11 rounded-full bg-neutral-200 p-1"><span className={`block h-4 w-4 rounded-full bg-white shadow transition ${dark ? "translate-x-5" : "translate-x-0"}`} /></span></button></div>

        <div className="mt-auto rounded-2xl bg-rose-100/70 p-4"><p className="text-sm font-semibold">Make someone smile today.</p><p className="mt-1 text-xs leading-5 text-neutral-600">Every template is ready to customize, share, and keep.</p><Link href="/#templates" onClick={closeMenu} className="mt-3 inline-flex text-sm font-semibold text-rose-600 underline underline-offset-4">Browse templates</Link></div>
      </aside>}
    </>
  );
}
