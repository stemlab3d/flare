# Huidong Footwear

A responsive English editorial website introducing Huidong's women's footwear industry. Semantic HTML, CSS, and accessible JavaScript interactions; no database or application server.

## Local preview

```sh
npm ci
npm run build
npm run dev
```

Open the local URL printed by Wrangler (normally http://localhost:8787).

## Cloudflare deployment

This repository targets **Cloudflare Workers with Static Assets**, managed in the **Workers & Pages** dashboard. `wrangler.jsonc` serves `public/` directly.

Use these settings in the existing Git-connected Worker:

- Repository: `stemlab3d/flare`
- Production branch: `main`
- Root directory: `/`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Worker name: `flare` (must match `wrangler.jsonc`)

Once Workers Builds is connected, each push to `main` runs the build and deployment in Cloudflare:

```sh
git add .
git commit -m "Update Huidong footwear website"
git push origin main
```

View logs under **Workers & Pages → flare → Builds** and open the production URL from the overview. Cloudflare manages credentials for its Git-connected build; do not commit tokens. Preview URLs can be enabled in Worker settings.

For an authenticated local deployment, `npm run deploy` also runs `wrangler deploy`. A Pages-only project uses `wrangler pages deploy public`; use the connected Worker for the requested `npx wrangler deploy` workflow.

## Content and imagery

This is an independent editorial introduction, not an official government or manufacturer website. It does not claim certifications, sales figures, or product availability. Photography illustrates styles and does not verify Huidong origin.

Locally hosted photographs from Unsplash: `photo-1543163521-1bf539c55dd2` and `photo-1515347619252-60a4bf4fff4f`. Google Fonts supply DM Sans and Playfair Display with system fallbacks. Style tabs support arrow keys, Home, and End; FAQs work without JavaScript; reduced-motion preferences are respected.
