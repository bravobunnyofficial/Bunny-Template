"use client";

import Image from "next/image";
import Link from "next/link";
import { collection, getDocs, query, where } from "firebase/firestore";
import { ArrowUpRight, Download, Package, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import BackButton from "@/components/ui/BackButton";
import { db } from "@/lib/firebase";
import { useAuth } from "@/lib/useAuth";

type Order = { paymentId: string; productId: string; title: string; price: number; image: string };

export default function OrdersPage() {
  const user = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) { setLoading(false); return; }
      const userOrders = query(collection(db, "orders"), where("userId", "==", user.uid));
      const snapshot = await getDocs(userOrders);
      setOrders(snapshot.docs.map((document) => document.data() as Order));
      setLoading(false);
    };
    fetchOrders();
  }, [user]);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-20 pt-7 sm:px-6 lg:px-8">
      <BackButton />
      <section className="mt-4 rounded-[2rem] border border-white/70 bg-white/65 px-6 py-10 shadow-[0_20px_60px_-38px_rgba(83,43,102,.5)] backdrop-blur sm:px-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-3 py-1.5 text-xs font-bold uppercase tracking-[.14em] text-violet-700"><Package size={13} /> Your library</span><h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">My orders.</h1><p className="mt-2 max-w-lg text-neutral-600">Everything you have purchased, ready to view and download whenever you need it.</p></div>{!loading && orders.length > 0 && <div className="rounded-2xl bg-white px-4 py-3 text-sm shadow-sm"><span className="font-semibold">{orders.length}</span> purchase{orders.length === 1 ? "" : "s"}</div>}</div>
      </section>

      {loading ? <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 3 }).map((_, index) => <div key={index} className="h-[290px] animate-pulse rounded-[1.75rem] bg-white/65" />)}</div> : orders.length > 0 ? <section className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{orders.map((order) => <article key={order.paymentId} className="overflow-hidden rounded-[1.75rem] border border-white/80 bg-white/75 p-2 shadow-[0_14px_40px_-24px_rgba(53,28,68,.42)] backdrop-blur"><div className="relative aspect-[16/9] overflow-hidden rounded-[1.3rem] bg-gradient-to-br from-violet-50 to-rose-50"><Image src={order.image} alt={order.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-contain p-3" /><span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white"><ShieldCheck size={13} /> Owned</span></div><div className="p-3 pt-4"><h2 className="text-base font-semibold">{order.title}</h2><p className="mt-1 text-sm text-neutral-500">Rs. {order.price} · Instant digital access</p><Link href={`/products/${order.productId}`} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-rose-600 transition hover:text-rose-700">View template <ArrowUpRight size={16} /></Link></div></article>)}</section> : <section className="mx-auto mt-10 max-w-xl rounded-[2rem] border border-dashed border-violet-200 bg-white/60 px-6 py-14 text-center"><span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-violet-100 text-violet-600"><Download size={25} /></span><h2 className="mt-5 text-xl font-semibold">Your creative library starts here.</h2><p className="mt-2 text-sm leading-6 text-neutral-600">When you purchase a template, it will appear here for quick access anytime.</p><Link href="/#templates" className="mt-6 inline-flex rounded-full bg-neutral-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-500">Explore templates</Link></section>}
    </main>
  );
}
