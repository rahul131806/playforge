import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck, Info } from "lucide-react";
import { games } from "@/lib/games";

const OFFER_URL = process.env.OGADS_OFFER_URL || "https://trkoffer.net/cl/i/27o3mk";

export default function OffersPage({ params }: { params: { slug: string } }) {
  const game = games.find((g) => g.slug === params.slug);
  if (!game) notFound();

  return (
    <main className="verify-page">
      <Link href={`/verify/${game.slug}`} className="back-link"><ArrowLeft size={16} /> Back to verification</Link>
      <section className="verify-card offers-card">
        <div className="verify-symbol"><ShieldCheck size={42} /></div>
        <div className="eyebrow">SPONSORED OFFER</div>
        <h1>Continue to<br /><span className="gradient-text">unlock {game.title}.</span></h1>
        <p className="verify-intro">Your human check is complete. Continue to the OGAds offer page and review the available sponsor requirements.</p>
        <div className="offer-disclosure">
          <div className="disclosure-icon"><Info size={19} /></div>
          <div><b>Important</b><p>Only complete offers you understand and are eligible for. Any download access must be confirmed by the offer provider; simply clicking an offer does not count as completion.</p></div>
        </div>
        <a href={OFFER_URL} className="button-primary full-button" rel="nofollow sponsored noopener noreferrer">Continue to OGAds <ArrowRight size={17} /></a>
        <Link href={`/games/${game.slug}`} className="button-ghost full-button">Return to game</Link>
      </section>
    </main>
  );
}
