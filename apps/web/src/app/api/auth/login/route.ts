import { NextResponse } from "next/server";
import { createSession, verifyPassword } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "И-мэйл/нэр болон нууц үгээ оруулна уу." }, { status: 400 });
    }
    const data = body as Record<string, unknown>;
    const identifier = typeof data.identifier === "string" ? data.identifier.trim().toLowerCase() : "";
    const password = typeof data.password === "string" ? data.password : "";
    if (!identifier || !password) {
      return NextResponse.json({ error: "И-мэйл/нэр болон нууц үгээ оруулна уу." }, { status: 400 });
    }

    const user = await prisma.user.findFirst({
      where: { OR: [{ email: identifier }, { username: identifier }] }
    });
    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      return NextResponse.json({ error: "Нэвтрэх мэдээлэл буруу байна." }, { status: 401 });
    }

    await createSession(user.id);
    return NextResponse.json({
      user: { id: user.id, username: user.username, email: user.email, virtualPoints: user.virtualPoints }
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Нэвтрэх үед серверийн алдаа гарлаа." }, { status: 500 });
  }
}
