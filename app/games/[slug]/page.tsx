import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Monitor, HardDrive, CalendarDays, ShieldCheck } from "lucide-react";
import { games } from "@/lib/games";
export function generateStaticParams(){ return games.map(game=>({slug:game.slug})); }
export default function GamePage({params}:{params:{slug:string}}) {
 const {slug}=params; const game=games.find(g=>g.slug===slug); if(!game) notFound();
 return <main className="detail-page"><Link href="/" className="back-link"><ArrowLeft size={16}/> Back to library</Link><section className="detail-hero" style={{backgroundImage:`linear-gradient(90deg,rgba(8,10,18,.96) 0%,rgba(8,10,18,.76) 48%,rgba(8,10,18,.2) 100%),url('${game.cover}')`}}><div className="detail-hero-copy"><span className="access-tag">{game.access}</span><div className="eyebrow">{game.genre.toUpperCase()} · {game.platform.toUpperCase()}</div><h1>{game.title}</h1><p>{game.description}</p><Link className="button-primary" href={`/verify/${game.slug}`}>Continue to access <ArrowRight size={17}/></Link></div></section>
 <div className="detail-meta"><div><CalendarDays/><span><small>RELEASE</small><b>{game.year}</b></span></div><div><HardDrive/><span><small>FILE SIZE</small><b>{game.size}</b></span></div><div><Monitor/><span><small>PLATFORM</small><b>{game.platform}</b></span></div><div><ShieldCheck/><span><small>ACCESS</small><b>{game.access}</b></span></div></div>
 <section className="detail-content"><div><div className="section-heading compact"><div><div className="eyebrow">TAKE A CLOSER LOOK</div><h2>Game screenshots</h2></div></div><div className="screenshots">{game.screenshots.map((src,i)=><div key={src} className="screenshot" style={{backgroundImage:`url('${src}')`}} aria-label={`${game.title} screenshot ${i+1}`}/>)}</div><div className="description-block"><h2>About this game</h2><p>{game.description}</p></div></div><aside className="requirements"><h3>System requirements</h3>{game.requirements.map(r=><p key={r}><CheckCircle2 size={16}/>{r}</p>)}<div className="rights-note">Only use the access button when the download or promotion is authorized for distribution in your region.</div><Link className="button-primary full-button" href={`/verify/${game.slug}`}>View access options <ArrowRight size={17}/></Link></aside></section>
 </main>
}
