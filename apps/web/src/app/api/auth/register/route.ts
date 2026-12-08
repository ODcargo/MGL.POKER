import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { createSession, hashPassword } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Мэдээллээ зөв оруулна уу." }, { status: 400 });
    }

    const data = body as Record<string, unknown>;
    const username = typeof data.username === "string" ? data.username.trim().toLowerCase() : "";
    const email = typeof data.email === "string" ? data.email.trim().toLowerCase() : "";
    const password = typeof data.password === "string" ? data.password : "";

    if (!/^[\p{L}\p{N}_]{3,20}$/u.test(username)) {
      return NextResponse.json({ error: "Хэрэглэгчийн нэр 3–20 тэмдэгт, үсэг, тоо эсвэл _ агуулсан байна." }, { status: 400 });
    }
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Зөв и-мэйл хаяг оруулна уу." }, { status: 400 });
    }
    if (password.length < 8 || password.length > 128) {
      return NextResponse.json({ error: "Нууц үг 8–128 тэмдэгт байх ёстой." }, { status: 400 });
    }

    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
      data: { username, email, passwordHash },
      select: { id: true, username: true, email: true, virtualPoints: true, createdAt: true }
    });

    await createSession(user.id);
    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return NextResponse.json({ error: "Энэ хэрэглэгчийн нэр эсвэл и-мэйл аль хэдийн бүртгэлтэй байна." }, { status: 409 });
    }
    console.error("Registration error:", error);
    return NextResponse.json({ error: "Бүртгэл үүсгэхэд алдаа гарлаа. Серверийн тохиргоог шалгана уу." }, { status: 500 });
  }
}
