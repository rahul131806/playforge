import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, LockKeyhole, Info, ExternalLink } from "lucide-react";
import { games } from "@/lib/games";

const OGADS_TRACKING_URL = "https://trkoffer.net/cl/i/27o3mk";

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
          You selected <b>{game.title}</b>. The sponsored verification flow is hosted by OGAds.
          The offer provider may show eligible offers; review each sponsor and its terms before participating.
        </p>

        <div className="offer-disclosure">
          <div className="disclosure-icon"><Info size={19} /></div>
          <div>
            <b>Complete 2 offers to verify</b>
            <p>Tap the button below to open the OGAds tracking page. Only offers actually completed and confirmed by the provider can count toward verification. Do not pay or install anything unless you trust the sponsor and understand its terms.</p>
          </div>
        </div>

        <a
          href={OGADS_TRACKING_URL}
          className="button-primary full-button"
          rel="nofollow sponsored noopener noreferrer"
        >
          Verify with OGAds <ExternalLink size={17} />
        </a>

        <div className="offer-placeholder" style={{ marginTop: 16 }}>
          <LockKeyhole size={22} />
          <div>
            <b>Download remains locked</b>
            <span>Automatic two-offer confirmation is not active yet. A verified OGAds server postback and persistent conversion storage must be configured before this site can safely unlock access.</span>
          </div>
        </div>
        <Link href={`/games/${game.slug}`} className="button-ghost full-button">Return to game details</Link>
        <p className="fine-print">Opening the OGAds page alone does not mean verification is complete. Never share passwords, OTPs or sensitive account information with an offer sponsor.</p>
      </section>
    </main>
  );
}
