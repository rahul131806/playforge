"use client";

import { useState } from "react";
import Link from "next/link";
import { ShieldCheck, CheckCircle2, LockKeyhole, Download, RotateCw } from "lucide-react";

/**
 * DEMO-ONLY human-check simulation for local/staging UI testing.
 * This is not a CAPTCHA and must be replaced with a real anti-bot provider
 * before using the site to protect paid content or run a live offer campaign.
 */
export default function HumanVerification({
  gameTitle,
  downloadUrl,
}: {
  gameTitle: string;
  downloadUrl?: string;
}) {
  const [choice, setChoice] = useState<string>("");
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState("");

  function verify() {
    if (!choice) {
      setError("Please select the game controller first.");
      return;
    }
    if (choice !== "controller") {
      setError("That is not a game controller. Please try again.");
      setChoice("");
      return;
    }
    setError("");
    setVerified(true);
    try {
      sessionStorage.setItem(`playforge-demo-verified:${gameTitle}`, "yes");
    } catch {
      // The visual demo still works if browser storage is unavailable.
    }
  }

  return (
    <div className="human-check">
      <div className="human-check-heading">
        {verified ? <CheckCircle2 size={22} /> : <ShieldCheck size={22} />}
        <div>
          <b>{verified ? "Verification complete" : "Human verification"}</b>
          <span>{verified ? "Your demo check was successful." : `Quick security check for ${gameTitle}`}</span>
        </div>
      </div>

      {!verified ? (
        <>
          <div className="demo-challenge">
            <p className="demo-question">Select the game controller</p>
            <div className="demo-tiles" role="group" aria-label="Select the game controller">
              {[
                { id: "controller", icon: "🎮", label: "Game controller" },
                { id: "car", icon: "🚗", label: "Car" },
                { id: "ball", icon: "⚽", label: "Football" },
              ].map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={`demo-tile ${choice === item.id ? "selected" : ""}`}
                  onClick={() => { setChoice(item.id); setError(""); }}
                  aria-pressed={choice === item.id}
                  aria-label={item.label}
                >
                  <span>{item.icon}</span>
                  <small>{item.label}</small>
                </button>
              ))}
            </div>
          </div>
          <button type="button" className="button-primary full-button human-verify-button" onClick={verify}>
            <ShieldCheck size={17} /> Verify
          </button>
          {error && <p className="human-check-status is-error" role="alert">{error}</p>}
          <p className="demo-disclaimer">Demo verification for testing only — not a real CAPTCHA.</p>
        </>
      ) : (
        <>
          <div className="human-check-success" role="status">
            <CheckCircle2 size={21} />
            <div><b>You're verified!</b><span>The demo human check is complete.</span></div>
          </div>
          {downloadUrl ? (
            <a href={downloadUrl} className="button-primary full-button demo-download" target="_blank" rel="noopener noreferrer">
              <Download size={18} /> Download {gameTitle}
            </a>
          ) : (
            <div className="human-check-notice"><LockKeyhole size={17}/><p>A download link has not been added for this game yet.</p></div>
          )}
          <button type="button" className="demo-reset" onClick={() => { setVerified(false); setChoice(""); }}>
            <RotateCw size={14}/> Reset demo verification
          </button>
        </>
      )}
    </div>
  );
}
