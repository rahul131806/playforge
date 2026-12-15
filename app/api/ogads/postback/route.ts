import { NextRequest, NextResponse } from "next/server";

// SECURITY PLACEHOLDER — do not unlock downloads from a browser redirect.
// Implement this endpoint only after reviewing OGAds' current postback docs.
// Validate the provider's signature/token, transaction ID, event status,
// campaign rules and replay protection; then persist a server-side conversion.
export async function GET(_request: NextRequest) {
  return NextResponse.json(
    { ok: false, message: "Postback verification is not configured. No access has been unlocked." },
    { status: 501 }
  );
}
