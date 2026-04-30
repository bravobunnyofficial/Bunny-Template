import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";

export async function POST(req: Request) {
  const data = await req.json();

  try {
    await addDoc(collection(db, "orders"), {
      userId: data.userId,
      productId: data.productId,
      paymentId: data.paymentId,

      // 🔥 ADD THESE (IMPORTANT)
      title: data.title,
      price: data.price,
      image: data.image,

      createdAt: new Date(),
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ success: false });
  }
}