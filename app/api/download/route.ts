import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import { readFile } from "fs/promises";
import path from "path";

export async function POST(req: Request) {
  const { userId, productId } = await req.json();

  if (!userId) {
    return NextResponse.json({ success: false });
  }

  // 🔐 purchase check
  const snapshot = await getDocs(collection(db, "orders"));

  const found = snapshot.docs.find(
    (doc) =>
      doc.data().userId === userId &&
      doc.data().productId === productId
  );

  if (!found) {
    return NextResponse.json({ success: false }, { status: 403 });
  }

  // 📦 product → file mapping
  const fileMap: any = {
    "1": "Favorite Person.zip",
    "2": "madam ji.zip",
    "3": "Something Special.zip",
    "4": "valentine.zip",
    "5": "The Complete Phool.zip",
    "6": "Sorry web.zip",
  };

  const fileName = fileMap[productId];

  if (!fileName) {
    return NextResponse.json({ success: false }, { status: 404 });
  }

  // 📂 file path
  const filePath = path.join(process.cwd(), "lib/files", fileName);

  try {
    const fileBuffer = await readFile(filePath);

    return new NextResponse(fileBuffer, {
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename="${fileName}"`,
      },
    });
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}