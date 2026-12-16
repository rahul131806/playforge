# PlayForge — Next.js landing page starter

A responsive gaming discovery website built with Next.js App Router.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Offer verification

The game detail pages use a **Download** button that opens the human-verification page. The verification page shows a two-offer requirement and a generic **Verify** button; the tracking destination is configured privately in the page code.

The current postback endpoint is still a placeholder. Automatic two-offer confirmation and secure download unlocking are not active until the offer provider's authenticated server-side postback is configured and confirmed conversions are stored persistently. A click or redirect alone is not proof that offers were completed.

## Human verification (Cloudflare Turnstile)

This project uses Cloudflare Turnstile for a real human/bot check. The widget may complete silently or show an interactive challenge depending on Cloudflare's risk assessment; it does not guarantee a visible puzzle for every visitor. The server validates every token with Cloudflare Siteverify before continuing to the sponsored-offer step.

1. Create a free Cloudflare account and open Turnstile: https://dash.cloudflare.com/?to=/:account/turnstile
2. Add a widget and allow your deployed hostname (for example, your Vercel domain). Choose **Managed** mode.
3. Copy its Site Key and Secret Key.
4. In Vercel, open Project → Settings → Environment Variables. Add:
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY` = the Site Key
   - `TURNSTILE_SECRET_KEY` = the Secret Key
5. Apply the variables to Production (and Preview if needed), then redeploy.

Do not commit the real secret key to GitHub. The secret belongs only in Vercel environment variables. Until both keys are configured, verification intentionally remains unavailable rather than pretending to verify.

**Important:** Turnstile only verifies that a visitor passed the human check. It does not prove that two sponsored offers were completed. Automatic download unlocking still requires the offer network's documented, authenticated server-to-server postback and persistent conversion storage; do not unlock downloads from a redirect alone.

## Cloudflare Turnstile setup

The human-check widget requires a real Turnstile site key and secret key from the Cloudflare dashboard. Add these environment variables to your Vercel project (and redeploy):

- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` — the public site key for your deployed hostname.
- `TURNSTILE_SECRET_KEY` — the private secret key. Keep this server-side; never prefix it with `NEXT_PUBLIC_`.

The verification page intentionally does not redirect visitors to an offer provider when they press **Verify**. It validates the Turnstile token on the server and displays a successful human-check state. Human verification is separate from any sponsored-offer completion or download authorization.

## Demo human verification
The current `/verify/[slug]` page uses a **client-side simulated challenge** (select the game controller) so the UI and download-unlock flow can be tested without Cloudflare or OGAds credentials. It is intentionally not a real CAPTCHA and does not prove a visitor is human. Do not use this demo bypass for production access control or paid/offer-gated downloads. Replace it with a server-validated anti-bot provider and genuine offer-completion postbacks before launch.

## Demo verification flow (testing only)
The PlayForge security puzzle is a visual demo challenge, not a real CAPTCHA. After it passes, the user reaches a two-step sponsor-offer screen. The sponsor CTA opens the configured tracking URL in a new tab. In this demo build, the two “Simulate offer completion” controls mimic offer-network callbacks so the download action can be tested after returning to the site. These controls do not verify real conversions and must be removed/replaced with authenticated, server-side offer-network postbacks before any live campaign. Never treat a browser-side click or self-reported completion as a real offer conversion.
