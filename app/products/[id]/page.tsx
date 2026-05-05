"use client";

import { useAuth } from "@/lib/useAuth";
import { useRouter } from "next/navigation";
import Image from "next/image";
import BackButton from "@/components/ui/BackButton";
import { useState, use } from "react"; // 'use' ko import kiya params ke liye
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useEffect } from "react";
import { products } from "@/lib/products";

// ❌ async hataya kyunki ye Client Component hai
export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const handlePayment = async () => {
    if (!user) {
      router.push(`/signin?redirect=/products/${id}`);
      return;
    }
    const res = await fetch("/api/create-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ amount: product.price }),
    });

    const data = await res.json();

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: data.amount,
      currency: "INR",
      name: "Bunny Templates 🐰",
      description: product.title,
      order_id: data.id,

      // 👇 यहीं डालना है
      handler: async function (response: any) {
        alert("Payment Successful 🎉");

        setPurchased(true);

        await fetch("/api/save-order", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userId: user.uid,
            productId: id,
            paymentId: response.razorpay_payment_id,
            title: product.title,
            price: product.price,
            image: product.image,
          }),
        });
        router.push("/orders");
      },
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  };
  const user = useAuth();
  const router = useRouter();
  const handlePreview = () => {
    if (!user) {
      router.push(`/signin?redirect=/products/${id}`);
      return;
    }

    setOpenPreview(true);
  };

  // ✅ 1. Params ko unwrap karein (Next.js 15 style)
  const resolvedParams = use(params);
  const id = resolvedParams.id;

  const product = products[id];

  // ✅ 2. State ko function ke andar rakhein
  const [openPreview, setOpenPreview] = useState(false);

  //Purchased check state
  const [purchased, setPurchased] = useState(false);

  useEffect(() => {
    const checkPurchase = async () => {
      if (!user) return;

      const snapshot = await getDocs(collection(db, "orders"));

      const found = snapshot.docs.find(
        (doc) => doc.data().userId === user.uid && doc.data().productId === id,
      );

      if (found) {
        setPurchased(true);
      }
    };

    checkPurchase();
  }, [user, id]);

  const handleDownload = async () => {
    if (!user) {
      router.push(`/signin?redirect=/products/${id}`);
      return;
    }

    // FREE product → direct open
    if (product.price === 0) {
      window.open(product.preview, "_blank");
      return;
    }

    const res = await fetch("/api/download", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId: user.uid,
        productId: id,
      }),
    });

    if (!res.ok) {
      alert("You have not purchased this product ❌");
      return;
    }

    // 🔥 ZIP file receive karo
    const blob = await res.blob();

    // 🔥 download trigger
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = product.title + ".zip";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Agar product na mile toh safe check
  if (!product) return <div className="p-10">Product not found!</div>;

  return (
    <div className="p-10">
      {/* 🔙 BACK BUTTON */}
      <div className="mb-6">
        <BackButton />
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <div className="relative h-[220px] overflow-hidden">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain group-hover:scale-105 transition duration-500"
          />
        </div>

        {/* MODAL / PREVIEW IFRAME */}
        {openPreview && (
          <div className="fixed inset-0 bg-black/80 z-[99] flex items-center justify-center p-4">
            <button
              onClick={() => setOpenPreview(false)}
              className="absolute top-6 right-6 text-white text-3xl font-bold z-[100]"
            >
              ✕
            </button>
            <div className="w-full h-full bg-white rounded-xl overflow-hidden shadow-2xl">
              <iframe
                src={product.preview}
                className="w-full h-full border-none"
                title="Preview"
              />
            </div>
          </div>
        )}

        <div className="sticky top-10 h-fit space-y-4 border p-6 rounded-2xl shadow-sm">
          <h1 className="text-2xl font-semibold">{product.title}</h1>
          <p className="text-xl text-neutral-600">₹{product.price}</p>

          <ul className="text-sm text-neutral-500 space-y-1">
            <li>✔ Instant Download – No waiting, start instantly 💫</li>
            <li>✔ Personalize Easily – Make it truly yours ❤️</li>
            <li>✔ Keep Forever – Reuse anytime, anywhere ♾️</li>
          </ul>

          <button
            onClick={handlePreview}
            className="border px-6 py-3 rounded-xl w-full hover:bg-neutral-100 transition font-medium"
          >
            Preview
          </button>

          {product.price === 0 ? (
            <button
              onClick={handleDownload}
              className="bg-green-600 text-white px-6 py-3 rounded-xl w-full"
            >
              Download 🎁
            </button>
          ) : purchased ? (
            <button
              onClick={handleDownload}
              className="bg-green-600 text-white px-6 py-3 rounded-xl w-full"
            >
              Download 🚀
            </button>
          ) : (
            <button
              onClick={handlePayment}
              className="bg-black text-white px-6 py-3 rounded-xl w-full"
            >
              Buy Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
