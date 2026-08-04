"use client";

import { useAuth } from "@/lib/useAuth";
import { useRouter } from "next/navigation";
import Image from "next/image";
import BackButton from "@/components/ui/BackButton";
import { useState, use, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { products } from "@/lib/products";

export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = useAuth();
  const router = useRouter();

  // Params unwrap
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  const product = products[id];

  // States
  const [openPreview, setOpenPreview] = useState(false);
  const [purchased, setPurchased] = useState(false);
  // 🔥 Download loading state
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    const checkPurchase = async () => {
      if (!user) return;

      const snapshot = await getDocs(collection(db, "orders"));
      const found = snapshot.docs.find(
        (doc) => doc.data().userId === user.uid && doc.data().productId === id
      );

      if (found) {
        setPurchased(true);
      }
    };

    checkPurchase();
  }, [user, id]);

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

  const handlePreview = () => {
    if (!user) {
      router.push(`/signin?redirect=/products/${id}`);
      return;
    }
    setOpenPreview(true);
  };

  // 🔥 Updated Download Handler with Loading Feedback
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

    try {
      setIsDownloading(true); // ⏳ Loading start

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
        setIsDownloading(false);
        return;
      }

      // ZIP file receive
      const blob = await res.blob();

      // Download trigger
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = product.title + ".zip";
      document.body.appendChild(a);
      a.click();
      
      // Cleanup
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

    } catch (error) {
      console.error("Download failed:", error);
      alert("Something went wrong during download!");
    } finally {
      setIsDownloading(false); // 🛑 Loading end
    }
  };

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
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl w-full transition font-medium"
            >
              Download 🎁
            </button>
          ) : purchased ? (
            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className={`px-6 py-3 rounded-xl w-full text-white font-medium transition flex items-center justify-center gap-2 ${
                isDownloading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {isDownloading ? (
                <>
                  <span className="animate-spin border-2 border-white border-t-transparent rounded-full w-4 h-4"></span>
                  Downloading... ⏳
                </>
              ) : (
                "Download 🚀"
              )}
            </button>
          ) : (
            <button
              onClick={handlePayment}
              className="bg-black text-white px-6 py-3 rounded-xl w-full hover:bg-neutral-800 transition font-medium"
            >
              Buy Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
}