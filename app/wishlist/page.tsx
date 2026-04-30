"use client";
import { useAuth } from "@/lib/useAuth";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

import { useEffect, useState } from "react";
import ProductCard from "@/components/ui/ProductCard";
import BackButton from "@/components/ui/BackButton";
import { products } from "@/lib/products";

export default function WishlistPage() {
  const user = useAuth();
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    const fetchWishlist = async () => {
      if (!user) return;

      const snapshot = await getDocs(
        collection(db, "users", user.uid, "wishlist"),
      );

      const data = snapshot.docs.map((doc) => {
        const item = doc.data();
        const product = products[item.id]; // 🔥 match from products.ts

        return {
          id: item.id,
          ...product,
        };
      });

      setItems(data);
    };

    fetchWishlist();
  }, [user]);

  return (
    <div className="p-10">
      <BackButton />
      <h1 className="text-2xl font-semibold mb-6">Your Wishlist ❤️</h1>

      {items.length === 0 ? (
        <p>No items yet</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((p) => (
            <ProductCard key={p.id} {...p} />
          ))}
        </div>
      )}
    </div>
  );
}
