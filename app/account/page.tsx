"use client";

import { useAuth } from "@/lib/useAuth";
import { auth } from "@/lib/firebase";
import { signOut, updateProfile } from "firebase/auth";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import BackButton from "@/components/ui/BackButton";

export default function AccountPage() {
  const user = useAuth();
  const router = useRouter();

  const [name, setName] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.displayName || "");
    }
  }, [user]);

  const handleSave = async () => {
    if (!user) return;

    try {
      await updateProfile(user, {
        displayName: name,
      });

      alert("Profile updated ✅");
    } catch (err) {
      console.log(err);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen p-6 md:p-10 bg-neutral-50">
      <div className="mb-4">
        <BackButton />
      </div>
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-md">
        {/* HEADER */}
        <h1 className="text-2xl font-semibold mb-1">Profile Information</h1>
        <p className="text-sm text-gray-500 mb-6">
          Update your personal details
        </p>

        {/* PROFILE PHOTO */}
        <div className="flex items-center gap-5 mb-6">
          <img
            src={
              user.photoURL || `https://ui-avatars.com/api/?name=${user.email}`
            }
            className="w-16 h-16 rounded-full object-cover border"
          />

          <div>
            <p className="font-medium">Profile picture</p>
            <p className="text-xs text-gray-500">
              Synced from your sign-in provider
            </p>
          </div>
        </div>

        {/* FULL NAME */}
        <div className="mb-5">
          <label className="text-sm font-medium">Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full mt-1 px-4 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        {/* EMAIL */}
        <div className="mb-6">
          <label className="text-sm font-medium">Email Address</label>
          <input
            type="email"
            value={user.email || ""}
            disabled
            className="w-full mt-1 px-4 py-2 border rounded-xl bg-gray-100 cursor-not-allowed"
          />
          <p className="text-xs text-gray-400 mt-1">Email cannot be changed</p>
        </div>

        {/* BUTTONS */}
        <div className="flex gap-3">
          <button
            onClick={handleSave}
            className="bg-black text-white px-6 py-2 rounded-xl"
          >
            Save Changes
          </button>

          <button
            onClick={handleLogout}
            className="border px-6 py-2 rounded-xl text-red-500"
          >
            Log out
          </button>
        </div>
      </div>
    </div>
  );
}
