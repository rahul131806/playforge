import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Info } from "lucide-react";
import HumanVerification from "@/components/HumanVerification";
import { games } from "@/lib/games";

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
          You selected <b>{game.title}</b>. Complete the verification steps to unlock your download.
        </p>

        <div className="offer-disclosure">
          <div className="disclosure-icon"><Info size={19} /></div>
          <div>
            <b>Secure human check</b>
            <p>Complete the security check first. After it passes, you will continue to the sponsored-offer step. The offer provider independently confirms any eligible offer completions.</p>
          </div>
        </div>

        <HumanVerification gameTitle={game.title} />

        <Link href={`/games/${game.slug}`} className="button-ghost full-button">Back to game</Link>
        <p className="fine-print">A human check does not itself complete or confirm sponsored offers.</p>
      </section>
    </main>
  );
}
