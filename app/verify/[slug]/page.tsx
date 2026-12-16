import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import HumanVerification from "@/components/HumanVerification";
import { games } from "@/lib/games";

export default function VerifyPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const game = games.find((g) => g.slug === slug);
  if (!game) notFound();

  return (
    <main className="verify-page">
      <Link href={`/games/${game.slug}`} className="back-link"><ArrowLeft size={16} /> Back to {game.title}</Link>
      <section className="verify-card">
        <div className="verify-symbol"><ShieldCheck size={40} /></div>
        <div className="eyebrow">SECURE CHECK</div>
        <h1>Verify you are human<span className="gradient-text">.</span></h1>
        <p className="verify-intro">Complete this security check to continue for <b>{game.title}</b>.</p>
        <HumanVerification gameTitle={game.title} />
        <Link href={`/games/${game.slug}`} className="button-ghost full-button verify-back-button">Back to game</Link>
      </section>
    </main>
  );
}
