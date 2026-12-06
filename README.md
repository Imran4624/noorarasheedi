# Nora Rasheedi

Bilingual (English / Arabic) website for **Nora Rasheedi Plumbing & Electrical Maintenance Company** — a home-services portfolio in Saudi Arabia: plumbing, electrical, tile and paint, and building maintenance.

The design is blue and white: a light page, a strong blue accent, and photographs of the work.

## Requirements

- Node.js 20 or newer

## Install and run

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run lint
npm run build
npm run preview
```

## Edit the business info

All facts the owner is likely to change live in **`src/config/site.ts`**:

- public site URL (`siteUrl`)
- names, tagline, logo lockup
- commercial registration
- phone, `tel:` link, and WhatsApp link
- Google Maps link
- working hours text **and** the `periods` used by the “Open now / Closed” badge (Asia/Riyadh)
- map embed URL

Sentences and labels live in `src/locales/en.json` and `src/locales/ar.json`. The language toggle stores the choice in `localStorage` under `nr-lang`. Arabic visitors are detected from the browser when nothing is stored.

After changing `siteUrl`, update the same origin in:

- `public/robots.txt`
- `public/sitemap.xml`
- the canonical and Open Graph URLs in `index.html`

## Replace the map embed

Short `maps.app.goo.gl` links cannot be embedded. `site.maps.mapEmbedUrl` currently uses a Google search embed as a fallback.

1. Open the company in Google Maps.
2. Choose **Share → Embed a map**.
3. Copy the `src` of the iframe.
4. Paste it into `mapEmbedUrl` in `src/config/site.ts`.

The “Open in Google Maps” button already uses `site.maps.link`.

## Swap the service photos

Service photographs live in `public/images/services/` (`hero`, `plumbing-1`, `plumbing-2`, `electrical-1`, `electrical-2`, `tile-1`, `tile-2`, `maintenance-1`, `maintenance-2`). Each name has a JPEG plus `-960.webp` and `-1600.webp`. Replace a JPEG, rebuild the WebP files at those widths, and update the matching `width` and `height` in `src/components/ui/ServicePhoto.tsx`.

## Logo, favicon, and social image

Source SVGs:

- `src/assets/logo/logo-mark.svg`
- `src/assets/logo/logo-full.svg`
- `src/assets/logo/logo-full-ar.svg` (Arabic set in Cairo as `<text>`)
- `src/assets/logo/logo-full-ar-paths.svg` (same lockup with the Arabic converted to paths, for places that cannot load the webfont)

The on-page logo is the React component `src/components/brand/Logo.tsx` (`variant="full" | "mark"`, `lang="en" | "ar"`).

Regenerate the PNG icons and the 1200×630 share image:

```bash
npm run generate:icons
```

This writes `public/favicon.svg`, `public/favicon-32.png`, `public/apple-touch-icon.png`, `public/icon-192.png`, `public/icon-512.png`, and `public/og-image.png`.

## Reviews

The carousel copy is sample text. In `src/components/sections/Testimonials.tsx`, replace the entries marked `Replace with real customer reviews`, and the matching strings in both locale files.

## Deploy

The site is a static Vite build (`dist/`). `vercel.json` and `netlify.toml` are included: SPA fallback, long cache for hashed `/assets`, and security headers. The content security policy allows the Google Maps iframe.

**Vercel:** import the repo, framework preset Vite, and deploy. No extra settings.

**Netlify:** the `netlify.toml` build command and publish directory are already set.

Set the real domain in `site.ts`, `index.html`, `robots.txt`, and `sitemap.xml` before you point DNS at the deploy.
