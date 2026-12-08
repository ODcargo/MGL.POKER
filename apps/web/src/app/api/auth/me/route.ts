import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ user: null }, { status: 200 });
    return NextResponse.json({ user });
  } catch (error) {
    console.error("Session lookup error:", error);
    return NextResponse.json({ error: "Хэрэглэгчийн мэдээлэл авахад алдаа гарлаа." }, { status: 500 });
  }
}
