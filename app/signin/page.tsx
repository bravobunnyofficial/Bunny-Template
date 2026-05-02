"use client";

import { useState, Suspense } from "react";
import { auth } from "@/lib/firebase";

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";

import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";

import { useRouter, useSearchParams } from "next/navigation";

function AuthForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name,setName] = useState("");

  const redirect = searchParams.get("redirect") || "/";

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      router.push(redirect);
    } catch (err: any) {
      alert(err.message);
    }
  };

  

  const handleAuth = async () => {
    try {
      if (isSignup) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }

      router.push(redirect);
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen flex pt-24 justify-center bg-gradient-to-r from-rose-100 via-purple-100 to-blue-100 animate-gradient bg-[length:600%_600%]">
      <div className="w-[400px] backdrop-blur-xl bg-white/30 backdrop-blur-xl rounded-2xl shadow-2xl text-black">
        <h2 className="text-2xl font-semibold text-center mb-6">
          {isSignup ? "Sign Up" : "Sign In"}
        </h2>

        {isSignup && (
          <input
            type="text"
            placeholder="Name"
            className="w-full mb-4 p-4 rounded-xl bg-gray-100 border border-gray-300 outline-none"
            onChange={(e) => setName(e.target.value)}
          />
        )}

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 p-4 rounded-xl bg-gray-100 border border-gray-300 outline-none"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 p-4 rounded-xl bg-gray-100 border border-gray-300 outline-none"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleAuth}
          className="w-full bg-white text-black py-2 rounded-xl font-semibold hover:bg-gray-200 transition"
        >
          {isSignup ? "Create Account" : "Login"}
        </button>

        <button
          onClick={handleGoogleLogin}
          className="w-full mt-3 bg-white text-black py-2 rounded-xl font-medium border hover:bg-gray-100"
        >
          Continue with Google
        </button>

        {/* TOGGLE */}
        <p
          onClick={() => setIsSignup(!isSignup)}
          className="text-center mt-4 cursor-pointer text-sm"
        >
          {isSignup ? (
            <>
              Already have account?{" "}
              <span className="font-semibold text-purple-600">Sign In</span>
            </>
          ) : (
            <>
              Don't have account?{" "}
              <span className="font-semibold text-purple-600">Sign Up</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
// 2. Main Export jo Suspense use karega
export default function AuthPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg">Loading...</p>
      </div>
    }>
      <AuthForm />
    </Suspense>
  );
}
