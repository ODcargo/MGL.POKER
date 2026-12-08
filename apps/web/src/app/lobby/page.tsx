import Link from "next/link";
import { ArrowLeft, ArrowRight, Spade } from "lucide-react";
const demoRooms = [
  { name: "Тайван ширээ", level: "Эхлэгч", blinds: "10 / 20", seats: "2–6 тоглогч", points: "1,000–4,000" },
  { name: "Талын ширээ", level: "Дунд", blinds: "25 / 50", seats: "2–9 тоглогч", points: "2,500–10,000" },
  { name: "Бүргэд ширээ", level: "Туршлагатай", blinds: "50 / 100", seats: "2–6 тоглогч", points: "5,000–20,000" }
];
export default function LobbyPage() {
  return <main className="site-shell"><div className="lobby-wrap"><Link href="/" className="simple-back"><ArrowLeft size={14} /> Нүүр хуудас</Link><div className="lobby-head"><div><div className="eyebrow"><span className="live-dot" /> MONGOL POKER LOBBY</div><h1>Тоглоомын өрөөнүүд</h1><p>Түвшиндээ тохирсон ширээг сонгоорой.</p></div><Link href="/register" className="button button-primary"><Spade size={16} /> Бүртгүүлэх</Link></div><div className="lobby-list">{demoRooms.map((room) => <article className="lobby-row" key={room.name}><div><h3>{room.name}</h3><p>{room.level} түвшин · {room.seats}</p></div><div><strong>{room.blinds}</strong><small>Виртуал blind</small></div><div><strong>{room.points}</strong><small>Виртуал оноо</small></div><Link href="/login" className="button button-secondary">Сонгох <ArrowRight size={14} /></Link></article>)}</div><div className="lobby-disclaimer">Энэ бол эхний интерфэйсийн хувилбар. Ширээнүүд одоогоор жишээ өгөгдөлтэй бөгөөд тоглолтын сервер, бүртгэл, realtime холболт хараахан идэвхжээгүй. Энд зөвхөн мөнгөн үнэ цэнгүй виртуал оноо ашиглах загварыг харуулж байна.</div></div></main>;
}
