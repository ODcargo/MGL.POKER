"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight, BadgeCheck, CircleHelp, Coins, Gem, Menu, ShieldCheck, Spade,
  Sparkles, Users, X, Zap
} from "lucide-react";

const rooms = [
  { id: "quiet", name: "Тайван ширээ", type: "Эхлэгч", stakes: "10 / 20", players: "2–6", buyIn: "1,000–4,000", tag: "Эхлэгчдэд", tone: "mint" },
  { id: "steppe", name: "Талын ширээ", type: "Дунд", stakes: "25 / 50", players: "2–9", buyIn: "2,500–10,000", tag: "Түгээмэл", tone: "violet" },
  { id: "eagle", name: "Бүргэд ширээ", type: "Туршлагатай", stakes: "50 / 100", players: "2–6", buyIn: "5,000–20,000", tag: "Ахисан", tone: "gold" }
];

function Brand() {
  return <Link href="/" className="brand" aria-label="Mongol Poker нүүр хуудас"><span className="brand-mark"><Spade size={23} fill="currentColor" strokeWidth={1.5} /></span><span className="brand-word">MONGOL<span>POKER</span></span></Link>;
}

function PlayingCard({ rank, suit, red = false, className = "" }: { rank: string; suit: string; red?: boolean; className?: string }) {
  return <div className={`playing-card ${red ? "red-card" : ""} ${className}`}><b>{rank}</b><span>{suit}</span><i>{suit}</i></div>;
}

export default function HomePage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Бүгд");
  const filteredRooms = activeTab === "Бүгд" ? rooms : rooms.filter((room) => room.type === activeTab);

  return (
    <main className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <div className="topbar-inner">
          <Brand />
          <nav className={`desktop-nav ${mobileOpen ? "nav-open" : ""}`} aria-label="Үндсэн цэс">
            <Link className="nav-link active" href="/">Нүүр</Link>
            <Link className="nav-link" href="#rooms">Ширээнүүд</Link>
            <Link className="nav-link" href="#features">Боломжууд</Link>
            <Link className="nav-link" href="#how-to-play">Яаж тоглох вэ?</Link>
          </nav>
          <div className="top-actions">
            <Link href="/login" className="login-link">Нэвтрэх</Link>
            <Link href="/register" className="button button-small button-primary">Бүртгүүлэх <ArrowRight size={15} /></Link>
          </div>
          <button className="mobile-menu" aria-label={mobileOpen ? "Цэс хаах" : "Цэс нээх"} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> МОНГОЛ ПОКЕРЫН ШИНЭ ӨРГӨӨ</div>
          <h1>Тоглоомын мэдрэмж.<br /><span>Монгол</span> хэв маяг.</h1>
          <p className="hero-description">Texas Hold’em-ийг найзуудтайгаа нэг ширээнд. Ур чадвараа сорьж, стратегиа хөгжүүл.</p>
          <div className="hero-buttons">
            <Link href="/lobby" className="button button-primary button-large">Тоглож эхлэх <ArrowRight size={18} /></Link>
            <Link href="#how-to-play" className="button button-secondary button-large"><CircleHelp size={17} /> Дүрэмтэй танилцах</Link>
          </div>
          <div className="hero-trust"><div className="avatar-stack"><span>Т</span><span>А</span><span>Б</span><span>Н</span></div><div><strong>Найзуудтайгаа тогло</strong><small>Олон тоглогчийн ширээний туршлага</small></div><div className="trust-divider" /><div className="trust-icon"><ShieldCheck size={19} /></div><div><strong>Үнэгүй виртуал чип</strong><small>Мөнгөн үнэ цэнгүй оноо</small></div></div>
        </div>

        <div className="hero-art" aria-label="Покерын ширээний дүрслэл">
          <div className="art-glow" />
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="table-shadow" />
          <div className="poker-table"><div className="table-rim"><div className="table-felt"><div className="felt-logo"><Spade size={23} fill="currentColor" /><span>MONGOL POKER</span><small>PLAY YOUR HAND</small></div><div className="community-cards"><PlayingCard rank="A" suit="♠" /><PlayingCard rank="K" suit="♥" red /><PlayingCard rank="Q" suit="♣" /><PlayingCard rank="J" suit="♦" red /><PlayingCard rank="10" suit="♠" /></div><div className="pot-label"><span>ШИРЭЭНИЙ САН</span><strong><Coins size={16} /> 2,450</strong></div></div></div></div>
          <div className="seat seat-top"><span className="seat-avatar">Э</span><b>Erkhem</b><small>1,280 чип</small></div>
          <div className="seat seat-left"><span className="seat-avatar">М</span><b>Munkh</b><small>3,600 чип</small></div>
          <div className="seat seat-right"><span className="seat-avatar">Б</span><b>Bilguun</b><small>2,150 чип</small></div>
          <div className="seat seat-bottom"><span className="seat-avatar you-avatar">Ч</span><b>Та</b><small>4,820 чип</small><div className="your-cards"><PlayingCard rank="A" suit="♥" red /><PlayingCard rank="K" suit="♠" /></div></div>
          <div className="floating-chip chip-one"><span>♠</span></div><div className="floating-chip chip-two"><span>✦</span></div>
          <div className="art-caption"><Sparkles size={14} /> STRATEGY MEETS STYLE</div>
        </div>
      </section>

      <section className="feature-strip container" id="features">
        <div className="feature-item"><span className="feature-icon"><Users size={19} /></span><div><strong>2–9 тоглогч</strong><small>Нэг ширээнд хамтдаа</small></div></div>
        <div className="feature-item"><span className="feature-icon"><Zap size={19} /></span><div><strong>Бодит цагийн тоглолт</strong><small>Шууд шинэчлэгдэх үйлдлүүд</small></div></div>
        <div className="feature-item"><span className="feature-icon"><Gem size={19} /></span><div><strong>Үнэгүй виртуал чип</strong><small>Худалдаж авах боломжгүй</small></div></div>
        <div className="feature-item"><span className="feature-icon"><ShieldCheck size={19} /></span><div><strong>Шударга тоглолт</strong><small>Серверийн баталгаатай логик</small></div></div>
      </section>

      <section className="rooms-section container" id="rooms">
        <div className="section-heading"><div><div className="eyebrow muted-eyebrow">ӨӨРИЙН ШИРЭЭГЭЭ СОНГО</div><h2>Тоглоомын <span>өрөөнүүд</span></h2><p>Өөрийн түвшинд тохирсон ширээг сонгоорой.</p></div><Link href="/lobby" className="text-link">Бүх ширээ харах <ArrowRight size={16} /></Link></div>
        <div className="room-tabs" role="tablist" aria-label="Ширээний түвшин">{["Бүгд", "Эхлэгч", "Дунд", "Туршлагатай"].map((tab) => <button key={tab} role="tab" aria-selected={activeTab === tab} className={activeTab === tab ? "room-tab selected" : "room-tab"} onClick={() => setActiveTab(tab)}>{tab}</button>)}</div>
        <div className="room-grid">{filteredRooms.map((room) => <article className="room-card" key={room.id}><div className="room-card-top"><span className={`room-emblem ${room.tone}`}><Spade size={20} fill="currentColor" /></span><span className={`room-tag ${room.tone}`}>{room.tag}</span></div><h3>{room.name}</h3><p>{room.type} түвшний тоглогчдод</p><div className="room-stats"><div><small>Виртуал сохор бооцоо</small><strong>{room.stakes}</strong></div><div><small>Суудал</small><strong>{room.players}</strong></div><div><small>Виртуал эхлэх оноо</small><strong>{room.buyIn}</strong></div></div><Link href="/lobby" className="room-enter">Ширээ үзэх <ArrowRight size={16} /></Link></article>)}</div>
        <div className="demo-note"><span className="note-dot" /> Эдгээр нь интерфэйсийн жишээ ширээнүүд. Бодит өрөө, тоглогчийн мэдээлэл backend холбогдсоны дараа харагдана.</div>
      </section>

      <section className="how-section container" id="how-to-play">
        <div className="how-card"><div className="how-copy"><div className="eyebrow">ЭХЛЭХЭД АМАРХАН</div><h2>Гурван алхам.<br /><span>Нэг ширээ.</span></h2><p>Покерын дүрмийг мэддэг эсэхээс үл хамааран өөрийн хэмнэлээр сурч, тоглож эхлээрэй.</p><Link href="/help" className="button button-secondary">Texas Hold’em дүрэм <ArrowRight size={16} /></Link></div><div className="steps"><div className="step"><span>01</span><div><strong>Бүртгэл үүсгэх</strong><small>Өөрийн нэр, профайлаа тохируул.</small></div><BadgeCheck size={19} /></div><div className="step"><span>02</span><div><strong>Ширээгээ сонгох</strong><small>Найзуудтайгаа эсвэл нээлттэй өрөөнд ор.</small></div><BadgeCheck size={19} /></div><div className="step"><span>03</span><div><strong>Хөзрөө тоглох</strong><small>Стратегиа ашиглан виртуал оноогоор тогло.</small></div><BadgeCheck size={19} /></div></div></div>
      </section>

      <footer className="footer container"><div className="footer-brand"><Brand /><p>Монгол тоглогчдод зориулсан Texas Hold’em туршлага.</p></div><div className="footer-links"><Link href="#rooms">Ширээнүүд</Link><Link href="#how-to-play">Дүрэм</Link><Link href="/help">Тусламж</Link><Link href="/login">Нэвтрэх</Link></div><div className="footer-bottom"><span>© 2026 Mongol Poker. Бүх эрх хуулиар хамгаалагдсан.</span><span className="virtual-disclaimer">Зөвхөн үнэгүй виртуал оноо. Мөнгөн үнэ цэнгүй.</span></div></footer>

    </main>
  );
}
