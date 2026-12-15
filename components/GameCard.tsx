import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Game } from "@/lib/games";
export default function GameCard({ game }: { game: Game }) {
  return <Link href={`/games/${game.slug}`} className="game-card"><div className="card-art" style={{backgroundImage:`url('${game.cover}')`}}><span className="access-tag">{game.access}</span><span className="platform-tag">{game.platform}</span><span className="card-arrow"><ArrowUpRight size={18}/></span></div><div className="card-info"><div><h3>{game.title}</h3><p>{game.genre} <span>·</span> {game.platform}</p></div><span className="card-year">{game.year}</span></div></Link>;
}
