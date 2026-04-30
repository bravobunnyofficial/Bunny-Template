"use client";
import { useRouter } from "next/navigation";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useRef, useEffect } from "react";
import { useState } from "react";

// 🔥 AUTH IMPORTS
import { useAuth } from "@/lib/useAuth";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function Header() {
  const router = useRouter();

  const profileRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setOpenProfile(false);
      }

      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node) &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);

  const user = useAuth();

  const [openProfile, setOpenProfile] = useState(false);
  const toggleDark = () => {
    setDark(!dark);

    if (!dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenProfile(false);
      }
    };

    document.addEventListener("keydown", handleEsc);

    return () => document.removeEventListener("keydown", handleEsc);
  }, []);
  return (
    <header
      className="w-full flex items-center justify-between px-6 py-4
      bg-gradient-to-r from-rose-50/70 to-pink-50/70
      backdrop-blur-md shadow-md sticky top-0 z-50"
    >
      {/* LOGO */}
      <Link href="/">
        <Image
          src="/logo.png"
          alt="logo"
          width={100}
          height={60}
          className="object-contain cursor-pointer transition duration-300 hover:scale-110"
        />
      </Link>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-3">
        {/* 🔐 AUTH UI */}
        {user ? (
          <div ref={profileRef} className="relative">
            {/* PROFILE ICON */}
            <img
              src={
                user?.photoURL ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  user?.displayName || user?.email || "User",
                )}`
              }
              alt="profile"
              className="w-10 h-10 rounded-full object-cover cursor-pointer border"
              referrerPolicy="no-referrer"
              onClick={() => setOpenProfile(!openProfile)}
            />

            {/* POPUP */}
            {openProfile && (
              <div className="absolute right-0 mt-3 w-64 bg-white rounded-xl shadow-xl p-4 z-50">
                {/* NAME */}
                <p className="font-semibold text-sm">
                  {user.displayName || "User"}
                </p>

                {/* EMAIL */}
                <p className="text-xs text-gray-500 mb-3">{user.email}</p>

                <hr className="mb-3" />

                {/* SETTINGS */}
                <button
                  onClick={() => {
                    setOpenProfile(false);
                    router.push("/account");
                  }}
                  className="w-full text-left text-sm py-2 hover:bg-gray-100 rounded-lg px-2"
                >
                  ⚙️ Account Settings
                </button>

                {/* LOGOUT */}
                <button
                  onClick={() => signOut(auth)}
                  className="w-full text-left text-sm py-2 hover:bg-red-100 text-red-500 rounded-lg px-2 mt-1"
                >
                  🚪 Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link href="/signin">
            <button className="bg-black text-white px-5 py-2 rounded-full">
              Get Started
            </button>
          </Link>
        )}

        {/* MENU BUTTON */}
        <button ref={menuRef} onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* SIDEBAR */}
      {open && (
        <div
          ref={sidebarRef}
          className="
          fixed right-0 
          top-[80px] 
          w-72 
          h-auto 
          bg-white/90 
          backdrop-blur-md 
          border-l border-white/30 
          shadow-xl 
          z-40
          flex flex-col
          p-6
          text-black dark:text-white
        "
        >
          <div className="flex flex-col gap-6 text-sm">
            <Link href="/wishlist" onClick={() => setOpen(false)}>
              <button className="text-left hover:scale-105 transition">
                ❤️ Wishlist
              </button>
            </Link>

            {/* DARK MODE */}
            <div className="flex items-center justify-between">
              <span>🔄 Mode</span>
              <button
                onClick={toggleDark}
                className="border px-3 py-1 rounded-full text-xs"
              >
                {dark ? "☀️ Light" : "🌙 Dark"}
              </button>
            </div>

            <Link href="/orders" onClick={() => setOpen(false)}>
              <button className="text-left hover:scale-105 transition">
                📦 My Orders
              </button>
            </Link>
            
            <Link href="/about" onClick={() => setOpen(false)}>
              <button className="text-left hover:scale-105 transition">
                ℹ️ About
              </button>
            </Link>

            <Link href="/contact" onClick={() => setOpen(false)}>
              <button className="text-left hover:scale-105 transition">
                📞 Contact
              </button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
