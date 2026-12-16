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
