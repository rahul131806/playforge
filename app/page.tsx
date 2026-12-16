import { ArrowRight, Flame, Gamepad2, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import GameCard from "@/components/GameCard";
import GameLibrary from "@/components/GameLibrary";
import { games } from "@/lib/games";
export default function Home() {
 const featured = games.find(g=>g.featured) ?? games[0];
 const trending = games.slice(0,4);
 return <main>
  <section className="hero"><div className="hero-glow"/><div className="hero-copy"><div className="eyebrow"><span className="pulse"/> THE GAME DISCOVERY HUB</div><h1>Level up your<br/><span className="gradient-text">next adventure.</span></h1><p className="hero-sub">Explore a growing library of PC games, discover new favourites and find official free-to-play titles and authorized promotions.</p><div className="hero-actions"><Link className="button-primary" href="#discover">Explore the library <ArrowRight size={17}/></Link><Link className="button-ghost" href="#categories">Browse genres</Link></div><div className="hero-proof"><span><ShieldCheck size={16}/> Official access information</span><span><Sparkles size={16}/> 65 games to explore</span></div></div><Link href={`/games/${featured.slug}`} className="hero-feature" style={{backgroundImage:`linear-gradient(90deg,rgba(8,10,18,.12),rgba(8,10,18,.08)),url('${featured.cover}')`}}><div className="feature-label"><Flame size={14}/> FEATURED GAME</div><div className="feature-bottom"><div><span className="mini-label">EDITOR’S SPOTLIGHT</span><h2>{featured.title}</h2><p>{featured.genre} · {featured.access}</p></div><span className="feature-play"><ArrowRight/></span></div></Link></section>
  <section className="stats-strip"><div><strong>65 titles</strong><span>Across popular genres</span></div><div><strong>PC Games</strong><span>65 titles in the library</span></div><div><strong>Discover</strong><span>Find your next favourite</span></div></section>
  <section className="content-section" id="discover"><div className="section-heading"><div><div className="eyebrow">THE GAME LIBRARY</div><h2>Explore all games<span className="accent">.</span></h2><p>Search by title, filter by platform or browse your favourite genre.</p></div><span className="count-pill">65 TITLES</span></div><GameLibrary/></section>
  <section className="category-section" id="categories"><div className="eyebrow">TRENDING PICKS</div><h2>Popular games</h2><div className="game-grid trending-grid">{trending.map(game=><GameCard key={game.slug} game={game}/>)}</div></section>
  <section className="about-band" id="about"><div className="about-icon"><Gamepad2 size={25}/></div><div><div className="eyebrow">ACCESS & AVAILABILITY</div><h2>Discover games. Get them from official sources.</h2><p>This is a game-discovery catalogue. Some titles are paid, some are free-to-play, and some are available on mobile only. Paid games are not represented as free downloads. We’ll add official store links and publisher-authorized giveaway links when they’re ready. Any optional offerwall must be clearly disclosed and must not misrepresent access to a game.</p></div></section>
 </main>
}
