"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="mb-6 px-4 py-2 rounded-xl border text-sm 
                 cursor-pointer transition-all duration-200 
                 hover:scale-105 hover:bg-black hover:text-white
                 dark:hover:bg-white dark:hover:text-black"
    >
      ← Back
    </button>
  );
}