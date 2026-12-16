import { NextRequest, NextResponse } from "next/server";

const DEFAULT_OGADS_URL = "https://trkoffer.net/cl/i/27o3mk";

export async function POST(request: NextRequest) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  if (!secret || !siteKey) {
    return NextResponse.json({ success: false, message: "Cloudflare human verification is not configured. Add both Turnstile keys and redeploy." }, { status: 503 });
  }

  let token = "";
  try {
    const body = await request.json();
    token = typeof body.token === "string" ? body.token : "";
  } catch {
    return NextResponse.json({ success: false, message: "Invalid verification request." }, { status: 400 });
  }
  if (!token || token.length > 2048) {
    return NextResponse.json({ success: false, message: "Please complete the human check first." }, { status: 400 });
  }

  try {
    const form = new FormData();
    form.set("secret", secret);
    form.set("response", token);
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    if (ip) form.set("remoteip", ip);

    const verification = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST", body: form, cache: "no-store",
    });
    const result = await verification.json();
    if (!verification.ok || result.success !== true) {
      return NextResponse.json({ success: false, message: "Cloudflare did not approve this human check. Please try again." }, { status: 403 });
    }

    const nextUrl = process.env.OGADS_OFFER_URL || DEFAULT_OGADS_URL;
    let parsed: URL;
    try { parsed = new URL(nextUrl); } catch {
      return NextResponse.json({ success: false, message: "The OGAds offer URL is configured incorrectly." }, { status: 500 });
    }
    if (parsed.protocol !== "https:" || !["trkoffer.net", "ogads.com", "www.ogads.com"].includes(parsed.hostname)) {
      return NextResponse.json({ success: false, message: "The configured OGAds URL is not an approved HTTPS destination." }, { status: 500 });
    }
    return NextResponse.json({ success: true, nextUrl: parsed.toString() });
  } catch {
    return NextResponse.json({ success: false, message: "Verification service is temporarily unavailable." }, { status: 502 });
  }
}
