# PlayForge — Next.js landing page starter

A modern dark gaming discovery website built with Next.js App Router and plain CSS. Includes:
- Responsive game library homepage
- Individual game detail pages with screenshots and system requirements
- Transparent access/offer information page
- Placeholder OGAds postback endpoint that deliberately does not unlock anything

## Run locally

```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: Next.js. Build command: `npm run build`.
4. Deploy.

## Customize the game library

Edit `lib/games.ts`. Use accurate descriptions, images, requirements and access labels. Only publish titles that are free to redistribute or for which you have written distribution/giveaway permission. Do not advertise unauthorized cracked/modded copies of paid games.

## OGAds integration — not configured yet

The page at `/verify/[slug]` is a transparent placeholder. `app/api/ogads/postback/route.ts` returns HTTP 501 and never unlocks downloads. Before production integration:

1. Review the current OGAds publisher documentation and your account's permitted traffic/offer types.
2. Configure the approved offerwall/placement exactly as documented.
3. Validate provider postback authenticity server-side (signature/token, transaction/event status, campaign/placement and required parameters).
4. Add replay protection and persist verified conversions in a database (e.g. Supabase).
5. Issue short-lived, server-validated access tokens and only link to files you are authorized to distribute.
6. Disclose the sponsor, offer requirements, eligibility, privacy terms and any regional restrictions before the user opts in.

Never unlock access based only on a client-side redirect, query parameter or JavaScript button click. Never make users complete offers under the false impression that a sponsor offer is the game installer.
