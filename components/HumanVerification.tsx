"use client";

import Script from "next/script";
import { useState } from "react";
import { ShieldCheck, Loader2 } from "lucide-react";

declare global {
  interface Window {
    turnstile?: {
      render: (container: string | HTMLElement, options: Record<string, unknown>) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

export default function HumanVerification({ gameTitle }: { gameTitle: string }) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const [token, setToken] = useState("");
  const [widgetId, setWidgetId] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  function renderWidget() {
    if (!siteKey || !window.turnstile || widgetId) return;
    const id = window.turnstile.render("#turnstile-widget", {
      sitekey: siteKey,
      theme: "dark",
      size: "flexible",
      callback: (value: string) => { setToken(value); setStatus("Human check completed. Press Verify to continue."); },
      "expired-callback": () => { setToken(""); setStatus("Verification expired. Please try again."); },
      "error-callback": () => { setToken(""); setStatus("Verification could not load. Please refresh and try again."); },
    });
    setWidgetId(id);
  }

  async function verify() {
    if (!token || busy) return;
    setBusy(true);
    setStatus("Checking verification…");
    try {
      const response = await fetch("/api/verify-human", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || "Verification failed. Please try again.");
      setStatus("Human check passed. Opening the next step…");
      window.location.assign(result.nextUrl);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Verification failed. Please try again.");
      setToken("");
      if (widgetId) window.turnstile?.reset(widgetId);
      setBusy(false);
    }
  }

  if (!siteKey) {
    return <div className="offer-disclosure"><div className="disclosure-icon"><ShieldCheck size={19}/></div><div><b>Human verification setup required</b><p>The site owner must add the Cloudflare Turnstile site key and secret key in the hosting environment before visitors can verify. No fake verification is enabled.</p></div></div>;
  }

  return (
    <div className="human-check">
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onLoad={renderWidget}/>
      <div className="human-check-heading"><ShieldCheck size={20}/><b>Confirm you are human</b></div>
      <p className="human-check-copy">Complete the security check below. If an interactive challenge is needed, Cloudflare will show it here.</p>
      <div id="turnstile-widget" className="turnstile-slot" />
      <button type="button" className="button-primary full-button" disabled={!token || busy} onClick={verify}>
        {busy ? <><Loader2 size={17} className="spin"/> Verifying…</> : "Verify"}
      </button>
      {status && <p className="human-check-status" role="status">{status}</p>}
      <p className="fine-print">After the human check, you will continue to the sponsored-offer step. Completing offers is separate from this security check.</p>
    </div>
  );
}
