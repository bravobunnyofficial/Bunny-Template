"use client";

import { useAuth } from "@/lib/useAuth";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import BackButton from "@/components/ui/BackButton";

export default function OrdersPage() {
  const user = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;

      setLoading(true);

      const snapshot = await getDocs(collection(db, "orders"));

      const data = snapshot.docs
        .map((doc) => doc.data())
        .filter((item) => item.userId === user.uid);

      setOrders(data);
      setLoading(false);
    };

    fetchOrders();
  }, [user]);

  return (
    <div className="p-10">
      <BackButton />
      <h1 className="text-2xl font-semibold mb-6">My Orders 📦</h1>

      {loading ? (
        <p>Loading...</p>
      ) : orders.length === 0 ? (
        <p>No purchases yet</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {orders.map((item) => (
            <div key={item.paymentId} className="border p-4 rounded-xl">
              <img src={item.image} className="rounded mb-2" />

              <h3 className="font-medium">{item.title}</h3>

              <p className="text-sm text-gray-500">₹{item.price}</p>

              <a
                href={`/products/${item.productId}`}
                className="text-blue-500 underline"
              >
                View Product
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
