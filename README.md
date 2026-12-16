# PlayForge — Next.js landing page starter

A responsive gaming discovery website built with Next.js App Router.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## OGAds tracking link

The game verification page now has a **Verify with OGAds** button that opens the publisher-provided tracking URL:

`https://trkoffer.net/cl/i/27o3mk`

**Important:** this is only the outbound tracking-link step. The project does not yet verify two completed offers or unlock downloads. The current postback endpoint intentionally returns HTTP 501. Before enabling automatic unlocking, configure the approved OGAds offerwall/postback using the current instructions in your OGAds publisher dashboard, validate postback authenticity server-side, prevent duplicate/replayed conversions, and persist confirmed conversions in a database. A browser redirect or button click is not proof of offer completion.

Only link to game files you are authorized to distribute. Disclose offer requirements and sponsor terms clearly to visitors.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import it into Vercel as a Next.js project.
3. Deploy after configuring the required production environment and database settings.
