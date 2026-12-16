import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import OffersFlow from "@/components/OffersFlow";
import { games } from "@/lib/games";

export function generateStaticParams() { return games.map((game) => ({ slug: game.slug })); }

export default function OffersPage({ params }: { params: { slug: string } }) {
  const game = games.find((g) => g.slug === params.slug);
  if (!game) notFound();
  return <main className="verify-page">
    <Link href={`/verify/${game.slug}`} className="back-link"><ArrowLeft size={16}/> Back to security check</Link>
    <section className="verify-card offers-card">
      <div className="verify-symbol"><ShieldCheck size={42}/></div>
      <div className="eyebrow">DOWNLOAD ACCESS</div>
      <h1>One last step<span className="gradient-text">.</span></h1>
      <p className="verify-intro">Your human check is complete for <b>{game.title}</b>. Complete the two-step sponsor flow below to reveal the download link.</p>
      <OffersFlow gameTitle={game.title} downloadUrl={game.downloadUrl}/>
      <Link href={`/games/${game.slug}`} className="button-ghost full-button">Return to game</Link>
    </section>
  </main>;
}
