"use client";

import ProductCard from "@/components/ui/ProductCard";
import { useState } from "react";
import { products } from "@/lib/products";

export default function Home() {
  // 🔥 convert object → array
  const productList = Object.entries(products).map(([id, data]) => ({
    id,
    ...data,
  }));

  // 🔥 STATE
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  // 🔥 FILTER LOGIC
  const filteredProducts = productList.filter((p) => {
    const matchCategory = category === "All" || p.category === category;
    const matchSearch = p.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <div className="p-4">
      <h1 className="text-3xl md:text-4xl font-bold mb-4 flex justify-center text-center italic tracking-tight">
  <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-[length:200%_200%] animate-gradient bg-clip-text text-transparent">
    Make Every Moment Special 💫
  </span>
</h1>

      <input
        type="text"
        placeholder="Search templates..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-6 px-4 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-black"
      />

      <div className="flex gap-3 mb-6 flex-wrap justify-center">
        {["All", "Social", "UI", "Productivity"].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-1 rounded-full border text-sm ${
              category === cat ? "bg-black text-white" : "bg-white text-black"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ✅ ONLY HERE mapping hona chahiye */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredProducts.map((p) => (
          <ProductCard
            key={p.id}
            id={p.id}
            title={p.title}
            price={p.price}
            image={p.image}
          />
        ))}
      </div>
    </div>
  );
}