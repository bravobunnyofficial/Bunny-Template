"use client";

import Link from "next/link";
import { collection, getDocs } from "firebase/firestore";
import { Heart, Search, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import BackButton from "@/components/ui/BackButton";
import ProductCard from "@/components/ui/ProductCard";
import { db } from "@/lib/firebase";
import { products, type Product } from "@/lib/products";
import { useAuth } from "@/lib/useAuth";

type SavedProduct = Product & { id: string };

export default function WishlistPage() {
  const user = useAuth();
  const [items, setItems] = useState<SavedProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      if (!user) { setLoading(false); return; }
      const snapshot = await getDocs(collection(db, "users", user.uid, "wishlist"));
      const saved = snapshot.docs.flatMap((document) => {
        const product = products[document.data().id];
        return product ? [{ id: document.data().id, ...product }] : [];
      });
      setItems(saved);
      setLoading(false);
    };
    fetchWishlist();
  }, [user]);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-20 pt-7 sm:px-6 lg:px-8">
      <BackButton />
      <section className="mt-4 rounded-[2rem] border border-white/70 bg-white/65 px-6 py-10 shadow-[0_20px_60px_-38px_rgba(83,43,102,.5)] backdrop-blur sm:px-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><span className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1.5 text-xs font-bold uppercase tracking-[.14em] text-rose-600"><Heart size={13} className="fill-rose-500" /> Your collection</span><h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Saved for later.</h1><p className="mt-2 max-w-lg text-neutral-600">Keep the templates that feel just right, then come back whenever you are ready.</p></div>{!loading && items.length > 0 && <p className="text-sm text-neutral-500">{items.length} saved template{items.length === 1 ? "" : "s"}</p>}</div>
      </section>

      {loading ? <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 3 }).map((_, index) => <div key={index} className="h-[330px] animate-pulse rounded-[1.75rem] bg-white/65" />)}</div> : items.length > 0 ? <section className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map((product) => <ProductCard key={product.id} {...product} />)}</section> : <section className="mx-auto mt-10 max-w-xl rounded-[2rem] border border-dashed border-rose-200 bg-white/60 px-6 py-14 text-center"><span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-rose-100 text-rose-500"><Heart size={25} /></span><h2 className="mt-5 text-xl font-semibold">Your wishlist is waiting for a favorite.</h2><p className="mt-2 text-sm leading-6 text-neutral-600">Tap the heart on any template to keep it close and revisit it whenever inspiration strikes.</p><Link href="/#templates" className="mt-6 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-500">Browse templates <Search size={16} /></Link></section>}
      <p className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-neutral-400"><Sparkles size={13} /> Your saved templates sync with your account.</p>
    </main>
  );
}
