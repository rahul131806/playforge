"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";
import { ShieldCheck, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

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
  const slotRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string>("");
  const [scriptReady, setScriptReady] = useState(false);
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<"idle" | "checking" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const renderWidget = useCallback(() => {
    if (!siteKey || !scriptReady || !window.turnstile || !slotRef.current || widgetIdRef.current) return;
    widgetIdRef.current = window.turnstile.render(slotRef.current, {
      sitekey: siteKey,
      theme: "dark",
      size: "flexible",
      callback: (value: string) => {
        setToken(value);
        setStatus("idle");
        setMessage("Security check completed. Press Verify to confirm.");
      },
      "expired-callback": () => {
        setToken("");
        setStatus("error");
        setMessage("The security check expired. Please complete it again.");
      },
      "error-callback": () => {
        setToken("");
        setStatus("error");
        setMessage("The security check could not load. Refresh the page and try again.");
      },
    });
  }, [siteKey, scriptReady]);

  useEffect(() => {
    renderWidget();
  }, [renderWidget]);

  useEffect(() => () => {
    if (widgetIdRef.current && window.turnstile) window.turnstile.remove(widgetIdRef.current);
  }, []);

  async function verify() {
    if (!token || busy || status === "success") return;
    setBusy(true);
    setMessage("Confirming your security check…");
    try {
      const response = await fetch("/api/verify-human", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, game: gameTitle }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || "Verification failed. Please try again.");
      setStatus("success");
      setMessage("Human verification successful.");
      setToken("");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Verification failed. Please try again.");
      setToken("");
      if (widgetIdRef.current) window.turnstile?.reset(widgetIdRef.current);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="human-check">
      {siteKey && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onLoad={() => setScriptReady(true)} />}
      <div className="human-check-heading"><ShieldCheck size={21}/><div><b>Human security check</b><span>Protected verification for {gameTitle}</span></div></div>
      {!siteKey ? (
        <div className="human-check-notice" role="status"><AlertCircle size={17}/><p>Human verification is temporarily unavailable while the site owner finishes the security setup.</p></div>
      ) : status === "success" ? (
        <div className="human-check-success" role="status"><CheckCircle2 size={20}/><div><b>Verified successfully</b><span>Your human check is complete.</span></div></div>
      ) : (
        <>
          <p className="human-check-copy">Complete the Cloudflare security challenge below. An interactive check may appear automatically.</p>
          <div ref={slotRef} id="turnstile-widget" className="turnstile-slot" />
          <button type="button" className="button-primary full-button human-verify-button" disabled={!token || busy} onClick={verify}>
            {busy ? <><Loader2 size={17} className="spin"/> Checking…</> : "Verify"}
          </button>
        </>
      )}
      {message && status !== "success" && <p className={`human-check-status ${status === "error" ? "is-error" : ""}`} role="status">{message}</p>}
      {status === "success" && <p className="human-check-status is-success" role="status">Human verification and any sponsored-offer requirements are separate steps.</p>}
    </div>
  );
}
