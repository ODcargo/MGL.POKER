"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { ArrowLeft, LoaderCircle, LockKeyhole, Spade } from "lucide-react";

type ApiResponse = { error?: string };

export default function LoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password })
      });
      const result = (await response.json()) as ApiResponse;
      if (!response.ok) throw new Error(result.error || "Нэвтэрч чадсангүй.");
      router.replace("/lobby");
      router.refresh();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Сүлжээний алдаа гарлаа. Дахин оролдоно уу.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="simple-page">
      <section className="simple-card auth-card">
        <span className="simple-icon"><Spade size={25} /></span>
        <p className="simple-kicker">MONGOL POKER</p>
        <h1>Тавтай морил</h1>
        <p>Өөрийн бүртгэлээр нэвтрээрэй.</p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="identifier">И-мэйл эсвэл хэрэглэгчийн нэр</label>
          <input id="identifier" name="identifier" value={identifier} onChange={(event) => setIdentifier(event.target.value)} autoComplete="username" placeholder="name@example.com эсвэл нэр" required />
          <label htmlFor="password">Нууц үг</label>
          <input id="password" name="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" placeholder="Нууц үгээ оруулна уу" required />
          {error && <div className="auth-error" role="alert">{error}</div>}
          <button className="button button-primary" type="submit" disabled={loading}>
            {loading ? <LoaderCircle size={16} className="spin" /> : <LockKeyhole size={16} />}
            {loading ? "Нэвтэрч байна…" : "Нэвтрэх"}
          </button>
        </form>
        <Link className="simple-back" href="/"><ArrowLeft size={14} /> Нүүр хуудас</Link>
        <div className="auth-switch">Бүртгэлгүй юу? <Link href="/register">Бүртгүүлэх</Link></div>
      </section>
    </main>
  );
}
