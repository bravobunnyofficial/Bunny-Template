"use client";

import ProductCard from "@/components/ui/ProductCard";
import { Download, Heart, Search, Sparkles } from "lucide-react";
import { useState } from "react";
import { products } from "@/lib/products";

const categories = ["All", "Social", "UI", "Productivity"];

export default function Home() {
  const productList = Object.entries(products).map(([id, data]) => ({ id, ...data }));
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const filteredProducts = productList.filter((product) =>
    (category === "All" || product.category === category) && product.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-20 pt-7 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/65 px-6 py-14 shadow-[0_20px_60px_-35px_rgba(83,43,102,.5)] backdrop-blur sm:px-12 md:py-20">
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-rose-200/60 blur-3xl" />
        <div className="relative mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold uppercase tracking-[.14em] text-rose-600"><Sparkles size={14} /> Made for meaningful moments</span>
          <h1 className="mt-6 text-4xl font-semibold tracking-[-.055em] text-neutral-900 sm:text-6xl">Turn a feeling into <span className="text-rose-500">something unforgettable.</span></h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-neutral-600 sm:text-lg">Thoughtful digital templates for birthdays, apologies, confessions, and every moment that deserves a little more care.</p>
          <a href="#templates" className="mt-8 inline-flex items-center rounded-full bg-neutral-900 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-rose-500">Explore templates</a>
        </div>
      </section>

      <section className="grid gap-3 py-8 sm:grid-cols-3">
        {[{ icon: Sparkles, title: "Made to feel personal", text: "Memorable designs for real emotions." }, { icon: Download, title: "Instant access", text: "Download and share in minutes." }, { icon: Heart, title: "Keep forever", text: "Your purchase is always yours." }].map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex gap-4 rounded-2xl border border-white/70 bg-white/55 p-5 backdrop-blur"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-rose-100 text-rose-500"><Icon size={19} /></span><div><h2 className="font-semibold">{title}</h2><p className="mt-1 text-sm text-neutral-500">{text}</p></div></div>
        ))}
      </section>

      <section id="templates" className="scroll-mt-24 pt-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-rose-500">Curated collection</p><h2 className="mt-2 text-3xl font-semibold tracking-tight">Find the right words</h2></div><p className="text-sm text-neutral-500">{filteredProducts.length} template{filteredProducts.length === 1 ? "" : "s"} to explore</p></div>
        <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <label className="flex w-full max-w-md items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-4 py-3 shadow-sm focus-within:border-rose-300 focus-within:ring-4 focus-within:ring-rose-100"><Search size={19} className="text-neutral-400" /><input type="search" placeholder="Search a feeling, occasion, or template..." value={search} onChange={(event) => setSearch(event.target.value)} className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-400" /></label>
          <div className="flex flex-wrap gap-2">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 text-sm font-medium transition ${category === item ? "bg-neutral-900 text-white shadow-lg shadow-neutral-900/15" : "border border-neutral-200 bg-white text-neutral-600 hover:border-rose-200 hover:text-rose-600"}`}>{item}</button>)}</div>
        </div>
        {filteredProducts.length ? <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{filteredProducts.map((product) => <ProductCard key={product.id} {...product} />)}</div> : <div className="mt-8 rounded-3xl border border-dashed border-neutral-300 bg-white/60 py-16 text-center"><p className="font-semibold">No templates match that search.</p><button onClick={() => { setSearch(""); setCategory("All"); }} className="mt-3 text-sm font-medium text-rose-500 underline underline-offset-4">Reset filters</button></div>}
      </section>
    </main>
  );
}
