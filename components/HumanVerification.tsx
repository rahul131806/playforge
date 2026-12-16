"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";
import { ShieldCheck, Loader2, AlertCircle } from "lucide-react";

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
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [scriptReady, setScriptReady] = useState(false);
  const widgetId = useRef<string | null>(null);

  const renderWidget = useCallback(() => {
    if (!siteKey || !window.turnstile || widgetId.current) return;
    const container = document.getElementById("turnstile-widget");
    if (!container) return;
    widgetId.current = window.turnstile.render(container, {
      sitekey: siteKey,
      theme: "dark",
      size: "flexible",
      callback: (value: string) => {
        setToken(value);
        setStatus("Human check completed. Press Verify to continue.");
      },
      "expired-callback": () => {
        setToken("");
        setStatus("Verification expired. Please complete the check again.");
      },
      "error-callback": () => {
        setToken("");
        setStatus("Cloudflare could not load the challenge. Refresh and try again.");
      },
    });
  }, [siteKey]);

  useEffect(() => {
    if (scriptReady) renderWidget();
  }, [scriptReady, renderWidget]);

  async function verify() {
    if (!siteKey) {
      setStatus("Verification is not configured yet. Add the Cloudflare Turnstile Site Key and Secret Key, then redeploy.");
      return;
    }
    if (!token || busy) {
      if (!token) setStatus("Complete the Cloudflare human check before pressing Verify.");
      return;
    }
    setBusy(true);
    setStatus("Checking your verification…");
    try {
      const response = await fetch("/api/verify-human", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, game: gameTitle }),
      });
      const result = await response.json();
      if (!response.ok || !result.success || !result.nextUrl) {
        throw new Error(result.message || "Verification failed. Please try again.");
      }
      window.location.assign(result.nextUrl);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Verification failed. Please try again.");
      setToken("");
      if (widgetId.current) window.turnstile?.reset(widgetId.current);
      setBusy(false);
    }
  }

  return (
    <div className="human-check">
      <div className="human-check-heading"><ShieldCheck size={20} /><b>Confirm you are human</b></div>
      <p className="human-check-copy">Complete Cloudflare’s security check for <b>{gameTitle}</b>. The sponsored offer opens only after the check is verified.</p>
      {siteKey ? (
        <>
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            strategy="afterInteractive"
            onReady={() => setScriptReady(true)}
            onError={() => setStatus("Cloudflare challenge failed to load. Check your connection and refresh.")}
          />
          <div id="turnstile-widget" className="turnstile-slot" />
        </>
      ) : (
        <div className="verification-config-warning" role="status">
          <AlertCircle size={17} />
          <span>Cloudflare keys are missing. Add <code>NEXT_PUBLIC_TURNSTILE_SITE_KEY</code> and <code>TURNSTILE_SECRET_KEY</code> in your hosting environment to activate real verification.</span>
        </div>
      )}
      <button type="button" className="button-primary full-button" disabled={!siteKey || !token || busy} onClick={verify}>
        {busy ? <><Loader2 size={17} className="spin" /> Verifying…</> : "Verify"}
      </button>
      {status && <p className="human-check-status" role="status">{status}</p>}
      <p className="fine-print">Human verification and sponsored-offer completion are separate checks.</p>
    </div>
  );
}
