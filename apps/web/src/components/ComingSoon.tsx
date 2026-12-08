import Link from "next/link";
import { ArrowLeft, Construction } from "lucide-react";

export default function ComingSoon({ title, description }: { title: string; description?: string }) {
  return <main className="simple-page"><div className="simple-card"><span className="simple-icon"><Construction size={25} /></span><p className="simple-kicker">MONGOL POKER · ХӨГЖҮҮЛЭЛТ</p><h1>{title}</h1><p>{description ?? "Энэ хэсгийн интерфэйс болон backend холболтыг дараагийн хөгжүүлэлтийн шатанд нэмнэ."}</p><Link href="/" className="button button-primary"><ArrowLeft size={16} /> Нүүр хуудас руу буцах</Link></div></main>;
}
