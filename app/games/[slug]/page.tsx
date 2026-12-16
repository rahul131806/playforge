import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, Gamepad2, Monitor, Tags, ExternalLink, Info, ShoppingBag } from "lucide-react";
import { games } from "@/lib/games";

type PageProps = { params: { slug: string } };

export function generateStaticParams() {
  return games.map((game) => ({ slug: game.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const game = games.find((item) => item.slug === params.slug);
  if (!game) return { title: "Game not found | PlayForge" };
  return {
    title: `${game.title} | PlayForge`,
    description: `Explore ${game.title} on PlayForge. View genre, platform, release year and official availability information.`,
    openGraph: {
      title: `${game.title} | PlayForge`,
      description: `Discover ${game.title}, browse key details and find legitimate ways to play.`,
      type: "website",
      images: game.cover ? [{ url: game.cover, alt: `${game.title} cover artwork` }] : undefined,
    },
  };
}

export default function GamePage({ params }: PageProps) {
  const game = games.find((item) => item.slug === params.slug);
  if (!game) notFound();

  return (
    <main className="detail-page">
      <Link href="/" className="back-link"><ArrowLeft size={16} /> Back to all games</Link>
      <section className="detail-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(8,10,18,.97) 0%,rgba(8,10,18,.82) 52%,rgba(8,10,18,.34) 100%),url('${game.cover}')` }}>
        <div className="detail-hero-copy">
          <span className="access-tag">{game.access}</span>
          <div className="eyebrow">{game.genre.toUpperCase()} · {game.platform.toUpperCase()}</div>
          <h1>{game.title}</h1>
          <p>{game.description}</p>
          <a className="button-primary" href="#game-information">Explore game details <ArrowRight size={17} /></a>
        </div>
      </section>

      <div className="detail-meta">
        <div><CalendarDays /><span><small>RELEASE YEAR</small><b>{game.year}</b></span></div>
        <div><Tags /><span><small>GENRE</small><b>{game.genre}</b></span></div>
        <div><Monitor /><span><small>PLATFORM</small><b>{game.platform}</b></span></div>
        <div><Gamepad2 /><span><small>CATALOGUE</small><b>{game.category}</b></span></div>
      </div>

      <section className="detail-content" id="game-information">
        <article className="detail-article">
          <div className="eyebrow">GAME OVERVIEW</div><h2>About {game.title}</h2><p>{game.description}</p>
          <div className="editorial-panel">
            <div className="editorial-icon"><Info size={19} /></div>
            <div><h3>Before you choose where to play</h3><p>Availability, editions, regional restrictions, updates and PC requirements can change. Check the publisher or official store listing for the latest details before purchasing or installing the game.</p></div>
          </div>
          <div className="detail-subsection">
            <div className="eyebrow">AT A GLANCE</div><h2>Game information</h2>
            <div className="info-table">
              <div><span>Title</span><b>{game.title}</b></div>
              <div><span>Release year</span><b>{game.year}</b></div>
              <div><span>Platform listed</span><b>{game.platform}</b></div>
              <div><span>Genres</span><b>{game.genre}</b></div>
              <div><span>Access category</span><b>{game.access}</b></div>
            </div>
          </div>
          <div className="detail-subsection">
            <div className="eyebrow">DISCOVER MORE</div><h2>Find your next game</h2>
            <p>Browse the PlayForge catalogue to compare genres and discover other games. Pricing and availability are controlled by the relevant publisher or store.</p>
            <Link className="button-ghost" href="/#discover">Browse the full library <ArrowRight size={16} /></Link>
          </div>
        </article>

        <aside className="requirements">
          <h3>Quick facts</h3>
          <p><CalendarDays size={16} /><span><small>Release</small><b>{game.year}</b></span></p>
          <p><Tags size={16} /><span><small>Genre</small><b>{game.genre}</b></span></p>
          <p><Monitor size={16} /><span><small>Platform</small><b>{game.platform}</b></span></p>
          <div className="rights-note">We do not invent system requirements, file sizes or download availability. Follow the official store or publisher for accurate, current information.</div>
          {game.storeUrl ? (
            <a className="button-primary full-button" href={game.storeUrl} target="_blank" rel="noopener noreferrer">
              <ShoppingBag size={16} /> View official Steam listing <ExternalLink size={15} />
            </a>
          ) : (
            <p className="store-unavailable">An official store link has not yet been verified for this title. Search for it on the publisher’s website before purchasing or downloading.</p>
          )}
        </aside>
      </section>

      <section className="access-section" id="official-access">
        <div className="eyebrow">ACCESS & AVAILABILITY</div><h2>Choose a legitimate way to play</h2>
        <p>This catalogue does not claim that paid games are free. Use the publisher’s official store or a publisher-authorized promotion when available. Any sponsored offer must explain its requirements clearly before participation.</p>
        {game.storeUrl && <a className="button-ghost" href={game.storeUrl} target="_blank" rel="noopener noreferrer">Open official Steam listing <ExternalLink size={15} /></a>}
      </section>
    </main>
  );
}
