import { NextRequest, NextResponse } from "next/server";

const NEXT_STEP_URL = "https://trkoffer.net/cl/i/27o3mk";

export async function POST(request: NextRequest) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    return NextResponse.json({ success: false, message: "Human verification is not configured yet. Please try again later." }, { status: 503 });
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
      method: "POST",
      body: form,
      cache: "no-store",
    });
    const result = await verification.json();
    if (!verification.ok || result.success !== true) {
      return NextResponse.json({ success: false, message: "Human check could not be verified. Please try again." }, { status: 403 });
    }
    return NextResponse.json({ success: true, nextUrl: NEXT_STEP_URL });
  } catch {
    return NextResponse.json({ success: false, message: "Verification service is temporarily unavailable." }, { status: 502 });
  }
}
