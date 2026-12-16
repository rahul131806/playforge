import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Info, ArrowRight } from "lucide-react";
import { games } from "@/lib/games";

const TRACKING_URL = "https://trkoffer.net/cl/i/27o3mk";

export default function VerifyPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const game = games.find((g) => g.slug === slug);
  if (!game) notFound();

  return (
    <main className="verify-page">
      <Link href={`/games/${game.slug}`} className="back-link">
        <ArrowLeft size={16} /> Back to {game.title}
      </Link>
      <section className="verify-card">
        <div className="verify-symbol"><ShieldCheck size={42} /></div>
        <div className="eyebrow">HUMAN VERIFICATION</div>
        <h1>Verify as Human<br /><span className="gradient-text">to continue.</span></h1>
        <p className="verify-intro">
          You selected <b>{game.title}</b>. Complete the required sponsored offers to continue to your download.
        </p>

        <div className="offer-disclosure">
          <div className="disclosure-icon"><Info size={19} /></div>
          <div>
            <b>Complete 2 offers to unlock your download</b>
            <p>Continue to the offer page and review the sponsor and its terms before participating. Only completed and confirmed offers count. Do not pay or share sensitive information unless you trust the sponsor.</p>
          </div>
        </div>

        <a
          href={TRACKING_URL}
          className="button-primary full-button"
          rel="nofollow sponsored noopener noreferrer"
        >
          Verify <ArrowRight size={17} />
        </a>

        <Link href={`/games/${game.slug}`} className="button-ghost full-button">Back to game</Link>
        <p className="fine-print">Offer completion must be confirmed before download access can be unlocked.</p>
      </section>
    </main>
  );
}
