"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, ExternalLink, LockKeyhole, RotateCw } from "lucide-react";

const OFFER_URL = "https://trkoffer.net/cl/i/27o3mk";

export default function OffersFlow({ gameTitle, downloadUrl }: { gameTitle: string; downloadUrl?: string }) {
  const [opened, setOpened] = useState(false);
  const [completed, setCompleted] = useState<number[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(`playforge-demo-offers:${gameTitle}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCompleted(parsed.filter((n) => n === 1 || n === 2));
      }
      setOpened(sessionStorage.getItem(`playforge-offer-opened:${gameTitle}`) === "yes");
    } catch {}
  }, [gameTitle]);

  function openOffers() {
    window.open(OFFER_URL, "_blank", "noopener,noreferrer");
    setOpened(true);
    try { sessionStorage.setItem(`playforge-offer-opened:${gameTitle}`, "yes"); } catch {}
  }

  function simulateCompletion(n: number) {
    const next = Array.from(new Set([...completed, n])).sort();
    setCompleted(next);
    try { sessionStorage.setItem(`playforge-demo-offers:${gameTitle}`, JSON.stringify(next)); } catch {}
    if (next.length === 2) setReady(true);
  }

  useEffect(() => { if (completed.length === 2) setReady(true); }, [completed]);

  return <div className="offer-flow">
    <div className="offer-progress" aria-label={`${completed.length} of 2 demo offers marked complete`}>
      {[1, 2].map((n) => <div className={`offer-progress-step ${completed.includes(n) ? "done" : ""}`} key={n}>{completed.includes(n) ? <CheckCircle2 size={17}/> : <span>{n}</span>}<b>Offer {n}</b></div>)}
    </div>
    <div className="offer-disclosure"><b>Complete 2 offers to download your game</b><p>Open the sponsor page and complete two eligible offers. Your download stays locked until both steps are completed.</p></div>
    {!ready ? <>
      <button type="button" className="button-primary full-button offer-main-button" onClick={openOffers}>{opened ? "Verify & Continue" : "Verify & Continue"} <ExternalLink size={17}/></button>
      {opened && <div className="demo-offer-panel">
        <p><b>Testing controls</b><span>This is a demo build. These controls simulate provider callbacks; they do not confirm real offer completions.</span></p>
        {[1, 2].map((n) => <button type="button" key={n} disabled={completed.includes(n)} onClick={() => simulateCompletion(n)} className="demo-offer-button">{completed.includes(n) ? <><CheckCircle2 size={16}/> Offer {n} simulated</> : `Simulate offer ${n} completion`}</button>)}
      </div>}
    </> : <div className="download-unlocked" role="status">
      <CheckCircle2 size={24}/><div><b>Demo offers completed</b><span>Both test steps are complete. Your game link is now available.</span></div>
      {downloadUrl ? <a className="button-primary full-button" href={downloadUrl} target="_blank" rel="noopener noreferrer">Open {gameTitle} download <ArrowRight size={17}/></a> : <p className="human-check-status">No download URL is configured for this game.</p>}
      <button type="button" className="demo-reset" onClick={() => { setCompleted([]); setReady(false); setOpened(false); try { sessionStorage.removeItem(`playforge-demo-offers:${gameTitle}`); sessionStorage.removeItem(`playforge-offer-opened:${gameTitle}`); } catch {} }}><RotateCw size={14}/> Reset demo offer flow</button>
    </div>}
    <p className="demo-disclaimer">Demo mode: offer completions are simulated locally. Live completion tracking requires the offer network's verified server postback.</p>
    <div className="offer-locked-note"><LockKeyhole size={15}/> Download access unlocks only after both steps are marked complete in this demo.</div>
  </div>;
}
