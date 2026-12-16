import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import HumanVerification from "@/components/HumanVerification";
import { games } from "@/lib/games";

export function generateStaticParams() {
  return games.map((game) => ({ slug: game.slug }));
}

export default function VerifyPage({ params }: { params: { slug: string } }) {
  const game = games.find((g) => g.slug === params.slug);
  if (!game) notFound();

  return (
    <main className="verify-page">
      <Link href={`/games/${game.slug}`} className="back-link"><ArrowLeft size={16} /> Back to {game.title}</Link>
      <section className="verify-card">
        <div className="verify-symbol"><ShieldCheck size={40} /></div>
        <div className="eyebrow">PLAYFORGE SECURITY CHECK</div>
        <h1>Verify you're human<span className="gradient-text">.</span></h1>
        <p className="verify-intro">Complete this quick check to continue to <b>{game.title}</b>.</p>
        <HumanVerification gameTitle={game.title} downloadUrl={game.downloadUrl} />
        <Link href={`/games/${game.slug}`} className="button-ghost full-button verify-back-button">Back to game</Link>
      </section>
    </main>
  );
}
