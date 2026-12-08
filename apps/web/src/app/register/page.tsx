"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { ArrowLeft, LoaderCircle, UserPlus, Spade } from "lucide-react";

type ApiResponse = { error?: string; user?: { username: string } };

export default function RegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password })
      });
      const result = (await response.json()) as ApiResponse;
      if (!response.ok) throw new Error(result.error || "Бүртгэл үүсгэж чадсангүй.");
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
        <h1>Бүртгэл үүсгэх</h1>
        <p>Үнэгүй тоглоомын профайлаа үүсгээрэй.</p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="username">Хэрэглэгчийн нэр</label>
          <input id="username" name="username" value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" placeholder="Тоглогчийн нэр" minLength={3} maxLength={20} required />
          <label htmlFor="email">И-мэйл</label>
          <input id="email" name="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" placeholder="name@example.com" maxLength={254} required />
          <label htmlFor="password">Нууц үг</label>
          <input id="password" name="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" placeholder="8-аас дээш тэмдэгт" minLength={8} maxLength={128} required />
          {error && <div className="auth-error" role="alert">{error}</div>}
          <button className="button button-primary" type="submit" disabled={loading}>
            {loading ? <LoaderCircle size={16} className="spin" /> : <UserPlus size={16} />}
            {loading ? "Бүртгэж байна…" : "Бүртгүүлэх"}
          </button>
        </form>
        <p className="auth-footnote">Бүртгүүлснээр та үнэгүй, мөнгөн үнэ цэнгүй виртуал оноотой тоглоом ашиглах нөхцөлийг зөвшөөрнө.</p>
        <Link className="simple-back" href="/"><ArrowLeft size={14} /> Нүүр хуудас</Link>
        <div className="auth-switch">Бүртгэлтэй юу? <Link href="/login">Нэвтрэх</Link></div>
      </section>
    </main>
  );
}
