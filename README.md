# PlayForge — Next.js landing page

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Configure real human verification

The Verify button is now always visible. It remains disabled until the real Cloudflare challenge has been completed; if keys are missing, the page shows exactly which environment variables must be added. No client-side or fake verification is used.

1. Create a Cloudflare Turnstile **Managed** widget and allow your deployed hostname.
2. Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` in `.env.local` for local testing and in your hosting provider for production.
3. Set `OGADS_OFFER_URL` to the OGAds tracking URL supplied for your campaign. The current campaign URL is retained as the default.
4. Redeploy after changing environment variables.

The browser submits the Turnstile token to `/api/verify-human`; the server validates it with Cloudflare Siteverify before redirecting to the configured OGAds URL. The header logo links to the homepage.

## Important: offer completion / download unlocking

The OGAds postback route is intentionally still locked as a placeholder. A tracking-link click or browser redirect is not proof that an offer was completed. Automatic unlock requires the exact authenticated OGAds postback format, a secure validation method, and persistent server-side conversion storage. Do not enable download access until those are implemented and tested with the campaign's actual OGAds postback settings.
