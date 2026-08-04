"use client";

import { db } from "@/lib/firebase";
import { doc, setDoc, deleteDoc, getDoc } from "firebase/firestore";
import { useEffect } from "react";

import { useAuth } from "@/lib/useAuth";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useState } from "react";

type Props = {
  id: string;
  title: string;
  price: number;
  image: string;
};

export default function ProductCard({ id, title, price, image }: Props) {
  const user = useAuth();
  const router = useRouter();

  const [liked, setLiked] = useState(false);
  useEffect(() => {
    const checkWishlist = async () => {
      if (!user) return;

      const ref = doc(db, "users", user.uid, "wishlist", id);
      const snap = await getDoc(ref);

      setLiked(snap.exists());
    };

    checkWishlist();
  }, [user, id]);

  // ✅ FIREBASE WISHLIST FUNCTION
  const handleWishlist = async () => {
    if (!user) {
      router.push("/signin");
      return;
    }

    const ref = doc(db, "users", user.uid, "wishlist", id);

    if (liked) {
      await deleteDoc(ref);
      setLiked(false);
    } else {
      await setDoc(ref, {
        id,
        title,
        price,
        image,
      });
      setLiked(true);
    }
  };

  return (
    <div className="relative">
      {/* ❤️ HEART BUTTON */}
      <button
        onClick={handleWishlist}
        className="absolute top-3 right-3 z-10 bg-white p-2 rounded-full shadow"
      >
        <Heart
          size={18}
          className={`transition ${
            liked ? "fill-black scale-110" : "text-black"
          }`}
        />
      </button>

      {/* 🔗 CLICKABLE CARD */}
      <Link href={`/products/${id}`}>
        <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer">
          {/* IMAGE */}
          <div className="relative h-[220px] overflow-hidden bg-[#fafafa]">
            {/* 🔥 FREE BADGE */}
            {price === 0 && (
              <span className="absolute top-2 left-2 bg-green-600/90 backdrop-blur text-white text-xs px-3 py-1 rounded-full shadow z-10">
                FREE 🎁
              </span>
            )}
            <Image
              src={image}
              alt={title}
              fill
              className="object-contain group-hover:scale-105 transition duration-500"
            />
          </div>

          {/* CONTENT */}
          <div className="p-4 space-y-1">
            <h3 className="text-sm font-medium">{title}</h3>
            <p className="text-sm text-neutral-500">
              {price === 0 ? "Free 🎉" : `₹${price}`}
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
}
