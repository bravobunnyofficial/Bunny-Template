import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export async function POST(req: Request) {
  try {
    const { userId, productId } = await req.json();

    if (!userId) {
      return NextResponse.json({ success: false, message: "User ID missing" }, { status: 400 });
    }

    // 🔐 Purchase Check (Firebase)
    const snapshot = await getDocs(collection(db, "orders"));

    const found = snapshot.docs.find(
      (doc) =>
        doc.data().userId === userId &&
        doc.data().productId === productId
    );

    if (!found) {
      return NextResponse.json({ success: false, message: "Purchase not verified" }, { status: 403 });
    }

    // 📦 Har Product ki Google Drive File ID Mapping
    // (Aap jab baaki 6 products Drive par upload kar dein, unki File IDs yahan replace kar dein)
    const driveFileMap: Record<string, string> = {
      "1": "1_7vE2cpExBpGs79x1UDH7fpAIIoNIE8F", // Favorite Person
      "2": "1TKegmHVOs-iCgYTgE3Ir_wpSn0SIH7Pn", // madam ji
      "3": "1dhzNXWtU3xZi6Q8iHeHOiAY733dl_4L9", // Something Special
      "4": "12tptJUwr1w1139VB_SstCP8eVyzjptIW", // Valentine
      "5": "11qduuzMbNQGModaGF3Ddx3xd57mxAaws", // The Complete Phool
      "6": "1JjI2M0c66bCp8-4GsAeRBlVHcYEq3O7U", // Sorry Web
      "7": "151YwaXkkx2qFHQj2dCTi_-ZQ8yDTdfRD", // 3D Birthday Room
    };

    // 🏷️ Filename Mapping (User ke computer me kis naam se save hoga)
    const fileNameMap: Record<string, string> = {
      "1": "Favorite Person.zip",
      "2": "madam ji.zip",
      "3": "Something Special.zip",
      "4": "valentine.zip",
      "5": "The Complete Phool.zip",
      "6": "Sorry web.zip",
      "7": "birthday-room.zip",
    };

    const fileId = driveFileMap[productId];
    const fileName = fileNameMap[productId] || "template.zip";

    if (!fileId || fileId.includes("GOOGLE_DRIVE_FILE_ID")) {
      return NextResponse.json({ success: false, message: "File ID not configured" }, { status: 404 });
    }

    // 🌐 Google Drive Direct Download Link (Backend-to-Backend Stream)
    const driveUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;
    const response = await fetch(driveUrl);

    if (!response.ok) {
      return NextResponse.json({ success: false, message: "Failed to fetch file from Drive" }, { status: 500 });
    }

    const fileBlob = await response.blob();

    // 🚀 Return Streamed Response
    return new NextResponse(fileBlob, {
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename="${fileName}"`,
      },
    });

  } catch (error) {
    console.error("Download route error:", error);
    return NextResponse.json({ success: false, message: "Internal Server Error" }, { status: 500 });
  }
}