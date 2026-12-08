"use client";

import { db } from "@/lib/firebase";
import { deleteDoc, doc, getDoc, setDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/useAuth";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";

type Props = { id: string; title: string; price: number; image: string };

export default function ProductCard({ id, title, price, image }: Props) {
  const user = useAuth();
  const router = useRouter();
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const checkWishlist = async () => {
      if (!user) return;
      setLiked((await getDoc(doc(db, "users", user.uid, "wishlist", id))).exists());
    };
    checkWishlist();
  }, [user, id]);

  const handleWishlist = async () => {
    if (!user) return router.push("/signin");
    const ref = doc(db, "users", user.uid, "wishlist", id);
    if (liked) { await deleteDoc(ref); setLiked(false); }
    else { await setDoc(ref, { id, title, price, image }); setLiked(true); }
  };

  return (
    <article className="group relative overflow-hidden rounded-[1.75rem] border border-white/80 bg-white/75 p-2 shadow-[0_14px_40px_-24px_rgba(53,28,68,.42)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_55px_-25px_rgba(53,28,68,.45)] dark:border-white/10 dark:bg-white/5">
      <button onClick={handleWishlist} aria-label={liked ? `Remove ${title} from wishlist` : `Add ${title} to wishlist`} className="absolute right-5 top-5 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-neutral-700 shadow-sm transition hover:scale-110">
        <Heart size={18} className={liked ? "fill-rose-500 text-rose-500" : ""} />
      </button>
      <Link href={`/products/${id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.3rem] bg-gradient-to-br from-rose-50 to-violet-100">
          {price === 0 && <span className="absolute left-3 top-3 z-10 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold tracking-wide text-white">FREE</span>}
          <Image src={image} alt={title} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-contain p-3 transition duration-500 group-hover:scale-105" />
        </div>
        <div className="flex items-end justify-between gap-3 px-3 pb-3 pt-4"><div><p className="mb-1 text-[11px] font-bold uppercase tracking-[.16em] text-rose-500">Digital keepsake</p><h3 className="text-base font-semibold tracking-tight">{title}</h3><p className="mt-1 text-sm text-neutral-500">{price === 0 ? "Free to download" : `Rs. ${price}`}</p></div><span className="grid h-9 w-9 place-items-center rounded-full bg-neutral-900 text-white transition group-hover:bg-rose-500"><ArrowUpRight size={17} /></span></div>
      </Link>
    </article>
  );
}
