import Link from "next/link";
import { ArrowRight, BookOpen, Compass, Gamepad2, ShieldCheck, Sparkles } from "lucide-react";
import { games } from "@/lib/games";

export const metadata = {
  title: "About PlayForge | PC Game Discovery",
  description: "Learn about PlayForge, a curated catalogue for discovering PC games and finding reliable game information.",
};

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="eyebrow"><span className="pulse" /> ABOUT PLAYFORGE</div>
        <h1>A better place to<br /><span className="gradient-text">discover your next game.</span></h1>
        <p>PlayForge is a PC game discovery catalogue built for players who want to browse, compare and learn about games without digging through dozens of pages.</p>
        <Link className="button-primary" href="/#discover">Explore the library <ArrowRight size={17} /></Link>
      </section>
      <section className="about-story">
        <div><div className="eyebrow">OUR PURPOSE</div><h2>Made for curious players.</h2>
          <p>Finding a game you’ll love should feel exciting, not confusing. PlayForge brings a broad mix of action, role-playing, shooters, racing, horror, simulation and strategy titles into one searchable library.</p>
          <p>Each listing gives you a starting point: the game’s name, genre, platform and release year. Our aim is to make discovery simple while keeping important details clear.</p>
        </div>
        <div className="about-stat-card"><Gamepad2 size={30} /><strong>{games.length}</strong><span>Game listings</span><small>A growing discovery catalogue</small></div>
      </section>
      <section className="about-values">
        <div className="eyebrow">WHAT WE FOCUS ON</div><h2>Useful information. Clear choices.</h2>
        <div className="value-grid">
          <article><Compass /><h3>Easy discovery</h3><p>Search by title and browse by genre to find games that match your interests.</p></article>
          <article><BookOpen /><h3>Clear game details</h3><p>Each game has its own page with catalogue information and links back to related discoveries.</p></article>
          <article><ShieldCheck /><h3>Transparent access</h3><p>We distinguish paid games, free-to-play titles and authorized promotions. We do not label a paid game as free without a valid promotion.</p></article>
          <article><Sparkles /><h3>Always evolving</h3><p>The catalogue can grow as new games and useful information are added.</p></article>
        </div>
      </section>
      <section className="about-policy">
        <h2>How PlayForge handles game information</h2>
        <p>Game names, artwork and trademarks belong to their respective owners. Release information and availability may vary by region, edition and platform. Store prices, system requirements and promotional terms can change, so players should confirm current details with the publisher or official store before making a purchase or download.</p>
        <p>PlayForge is an independent discovery catalogue and is not affiliated with or endorsed by the game publishers unless a specific partnership is stated.</p>
        <Link className="button-ghost" href="/#discover">Back to the game library <ArrowRight size={16} /></Link>
      </section>
    </main>
  );
}
