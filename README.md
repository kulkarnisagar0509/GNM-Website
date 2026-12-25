# GNM — Vite + React (JSX)

A 1:1 migration of the Global Nurse Mentor website from **Next.js** to **Vite +
React (JSX)**. The UI, design, layout, responsiveness, animations and behaviour
are preserved exactly — this was a technology migration only.

## What changed (and what didn't)

| Next.js feature | Vite / React replacement |
| --- | --- |
| `next/link` | `react-router-dom` `Link` (`href` → `to`) |
| `next/image` | `src/components/ui/Image.jsx` — a drop-in `<img>` shim that reproduces `fill` (absolute, fills a positioned parent) and fixed `width`/`height` modes. JSX is otherwise unchanged. |
| `next/navigation` `usePathname` | `react-router-dom` `useLocation().pathname` |
| App Router file-based routing | `react-router-dom` `<Routes>` in `src/App.jsx` (folder structure under `src/app/<route>/page.jsx` kept) |
| `next/font/google` (Inter, Poppins) | Google Fonts `<link>` + `--font-inter` / `--font-poppins` CSS variables in `index.html` (globals.css untouched) |
| `export const metadata` per page | `src/lib/usePageMeta.js` hook (title template `%s | Global Nurse Mentor`, OG/Twitter/description sync) |
| `manifest.js` / `robots.js` / `sitemap.js` | static `public/manifest.webmanifest`, `public/robots.txt`, `public/sitemap.xml` |
| `"use client"` directives | removed (Vite is client-only) |
| API route handlers (`/api/contact`, `/api/reserve`, `/api/subscribe`, `/api/webinar-register`) | Express router in `server/api.js` — same validation, honeypot, rate-limiting and nodemailer logic |

**Unchanged:** all CSS (`src/app/globals.css`), all class names, all component
JSX/structure, all business logic in `src/lib/site.js`, `src/lib/mail.js` and
`src/lib/rate-limit.js`, and all `public/` assets.

## Architecture

A single Express server (`server/index.js`) serves everything on one port:

- **Dev** (`npm run dev`): Vite runs in middleware mode — HMR, source transforms,
  SPA fallback, and the `/api` routes all on `http://localhost:3000`.
- **Production** (`npm run build` + `npm start`): serves the built `dist/` bundle
  (long-cache, immutable assets) with SPA fallback, plus the `/api` routes.
- SMTP env is loaded from `.env.local` (then `.env`) before `mail.js` builds its
  transporter (see `server/env.js`).
- Security headers mirror the original `next.config.mjs` `headers()` block.

## Scripts

```bash
npm install        # install deps
npm run dev        # dev server with HMR  → http://localhost:3000
npm run build      # production build into dist/
npm start          # serve the built app + API  → http://localhost:3000
npm run preview    # build then serve
```

## Environment

Copy `.env.example` to `.env.local` and fill in SMTP credentials (same vars and
semantics as the Next.js project):

```
SMTP_HOST / SMTP_PORT / SMTP_SECURE / SMTP_USER / SMTP_PASS
CONTACT_FROM / CONTACT_TO
```

## Path alias

`@/*` → `src/*` is configured in `vite.config.js` (mirrors the original
`jsconfig.json`), so all existing imports are unchanged.