"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ShieldCheck, CheckCircle2, ArrowRight, RotateCw } from "lucide-react";

type Tile = { id: number; icon: string; correct: boolean };

export default function HumanVerification({ gameTitle, gameSlug }: { gameTitle: string; gameSlug: string }) {
  const tiles = useMemo<Tile[]>(() => [
    { id: 1, icon: "🎮", correct: true }, { id: 2, icon: "🚗", correct: false },
    { id: 3, icon: "🎧", correct: false }, { id: 4, icon: "🕹️", correct: true },
    { id: 5, icon: "⚽", correct: false }, { id: 6, icon: "🎮", correct: true },
    { id: 7, icon: "📷", correct: false }, { id: 8, icon: "🚀", correct: false },
    { id: 9, icon: "🎸", correct: false },
  ], []);
  const [selected, setSelected] = useState<number[]>([]);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState("");

  function verify() {
    const expected = tiles.filter((tile) => tile.correct).map((tile) => tile.id);
    const isCorrect = selected.length === expected.length && expected.every((id) => selected.includes(id));
    if (!isCorrect) {
      setError("Not quite. Select every game controller tile, and nothing else.");
      setSelected([]);
      return;
    }
    setError("");
    setVerified(true);
    try { sessionStorage.setItem(`playforge-demo-human:${gameTitle}`, "passed"); } catch {}
  }

  return (
    <div className="human-check">
      <div className="human-check-heading">
        {verified ? <CheckCircle2 size={22} /> : <ShieldCheck size={22} />}
        <div><b>{verified ? "Security check passed" : "Human verification"}</b><span>{verified ? "Step 1 of 2 completed." : `Security challenge for ${gameTitle}`}</span></div>
      </div>
      {!verified ? <>
        <div className="demo-challenge">
          <p className="demo-question">Select all squares containing a game controller</p>
          <div className="captcha-grid" role="group" aria-label="Select all game controller tiles">
            {tiles.map((tile) => <button type="button" key={tile.id}
              className={`captcha-tile ${selected.includes(tile.id) ? "selected" : ""}`}
              onClick={() => { setSelected((old) => old.includes(tile.id) ? old.filter((id) => id !== tile.id) : [...old, tile.id]); setError(""); }}
              aria-pressed={selected.includes(tile.id)} aria-label={`Tile ${tile.id}`}>
              <span>{tile.icon}</span>{selected.includes(tile.id) && <i>✓</i>}
            </button>)}
          </div>
          <div className="captcha-hint">Choose every matching tile to continue.</div>
        </div>
        <button type="button" className="button-primary full-button human-verify-button" onClick={verify}><ShieldCheck size={17}/> Verify</button>
        {error && <p className="human-check-status is-error" role="alert">{error}</p>}
        <p className="demo-disclaimer">PlayForge demo challenge for testing only — not a real CAPTCHA.</p>
      </> : <>
        <div className="human-check-success" role="status"><CheckCircle2 size={21}/><div><b>Human check complete</b><span>Continue to the download access step.</span></div></div>
        <Link href={`/offers/${gameSlug}`} className="button-primary full-button demo-download">Continue <ArrowRight size={17}/></Link>
        <button type="button" className="demo-reset" onClick={() => { setVerified(false); setSelected([]); try { sessionStorage.removeItem(`playforge-demo-human:${gameTitle}`); } catch {} }}><RotateCw size={14}/> Reset demo challenge</button>
      </>}
    </div>
  );
}
