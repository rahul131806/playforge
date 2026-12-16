# PlayForge

A responsive PC game discovery catalogue built with **Next.js 14 App Router**, React, TypeScript and custom CSS.

## Features

- Search games by title, genre, platform or category.
- Filter by genre and sort by title or release year.
- Responsive game cards and individual detail pages.
- Dynamic catalogue counts and per-game SEO metadata.
- Direct Steam store links where a Steam app ID is present in the catalogue.
- Clear distinction between discovery information and legitimate purchase/download sources.
- Accessible search controls, category state and keyboard focus styles.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Deploy to Vercel

1. Import this GitHub repository into Vercel.
2. Select the Next.js framework preset.
3. Use `npm install` for installation and `npm run build` for the build command.
4. Deploy the production branch after the GitHub Actions checks pass.

No runtime environment variables are required for the current catalogue.

## Update the game catalogue

Edit `lib/games.ts`. Each game can include a Steam app ID; the catalogue then generates its Steam store URL and Steam artwork URL. Only add app IDs after verifying that they match the listed title. For games without a verified ID, the site deliberately does not invent an external store URL.

Use accurate descriptions, platform labels and access categories. Prices, system requirements and regional availability can change, so direct users to publisher/store pages for current details.

Only publish artwork and promotional material that you are permitted to use. Game names, artwork and trademarks belong to their respective owners.

## OGAds integration — intentionally disabled

The route at `/api/ogads/postback` is a security placeholder and returns HTTP 501. It does not unlock downloads.

Before enabling any offerwall:

1. Review the current provider documentation and permitted offer types.
2. Disclose the sponsor, requirements, eligibility, privacy terms and regional restrictions before opt-in.
3. Validate postback authenticity server-side using the provider's documented signature/token and transaction status.
4. Persist verified conversions and enforce replay protection.
5. Issue short-lived, server-validated access tokens only for content you are authorized to distribute.

Never unlock access from a client-side redirect, query parameter or JavaScript click. Never imply that a sponsor offer is the game installer.
