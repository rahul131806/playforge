import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck, Info } from "lucide-react";
import { games } from "@/lib/games";

const OFFER_URL = "https://trkoffer.net/cl/i/27o3mk";

export default function OffersPage({ params }: { params: { slug: string } }) {
  const game = games.find((g) => g.slug === params.slug);
  if (!game) notFound();

  return (
    <main className="verify-page">
      <Link href={`/verify/${game.slug}`} className="back-link"><ArrowLeft size={16} /> Back to verification</Link>
      <section className="verify-card offers-card">
        <div className="verify-symbol"><ShieldCheck size={42} /></div>
        <div className="eyebrow">DOWNLOAD ACCESS</div>
        <h1>One more step<br /><span className="gradient-text">to unlock {game.title}.</span></h1>
        <p className="verify-intro">Complete two eligible sponsored offers. Your download remains locked until both completions are confirmed by the offer provider.</p>
        <div className="offer-disclosure">
          <div className="disclosure-icon"><Info size={19} /></div>
          <div><b>Before you continue</b><p>Offers are provided by third-party sponsors. Review each sponsor, eligibility rules, costs and terms carefully. Do not pay or share sensitive information unless you trust the sponsor.</p></div>
        </div>
        <a href={OFFER_URL} className="button-primary full-button" rel="nofollow sponsored noopener noreferrer">View available offers <ArrowRight size={17} /></a>
        <Link href={`/games/${game.slug}`} className="button-ghost full-button">Return to game</Link>
      </section>
    </main>
  );
}
