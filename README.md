# AI Feature Workshop — Ship Saturday

A portfolio demo landing page for a one-day AI feature workshop, built with React 19, TypeScript, and Vite.

## Demo safeguards

- **Sample content:** All pricing, dates, instructor names, builds, and quotes are fictional sample content for this portfolio demo. No real data is used.
- **Noindex, nofollow:** The page includes `<meta name="robots" content="noindex, nofollow">` to prevent fictional facts from being indexed.
- **No network submission:** The reservation form simulates locally after validation. No request is sent, no data is stored, and no seat is held.
- **No analytics or cookies:** No tracking scripts, cookies, or external requests are included.
- **Demo mode:** `isDemo: true` drives all demo behavior; `reserve.endpoint` is `null`.

## Tech stack

- React 19, TypeScript
- Vite 8
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Phosphor icons (`@phosphor-icons/react`)
- Manrope variable font (`@fontsource-variable/manrope`)

## Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start local development server |
| `npm run build` | Type-check and produce production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |

## Project structure

- `src/content/workshop.ts` — authoritative copy and demo facts; all visible strings and data live here
- `src/index.css` — tokens, named text styles, base rules, reduced motion, focus baseline
- `src/main.tsx` — entry point; root div and module script untouched
- `src/App.tsx` — page composition and dialog state
- `src/lib/reserve.ts` — demo submission (local, no network)
- `src/hooks/` — useReveal, useActiveSection, useTaglineReveal
- `src/components/ui/` — shared primitives (Button, Accordion, etc.)
- `src/components/` — page sections (Hero, BuildBoard, Pricing, FAQ, etc.)
- `public/` — static assets and pages

## Static pages (generated into `dist/`)

- `index.html` — main page with metadata, Open Graph, FAQPage JSON-LD
- `favicon.svg` — branded mark
- `og-image.png` — 1200 × 630 social card
- `robots.txt` — crawl policy
- `legal.css` — shared stylesheet for all static pages
- `privacy.html` — demo privacy notice
- `terms.html` — demo terms and cancellation
- `404.html` — branded not-found page

## Deployment note

The production build outputs to `dist/`. Hosts must serve `dist/404.html` for unknown paths (e.g. copy `404.html` from `public/` to `dist/` as `404.html`). All static pages use absolute-root links (`/`, `/privacy.html`, `/terms.html`, `/legal.css`, `/favicon.svg`) so nested paths resolve correctly.

## Before a real launch

1. Replace all sample facts (brand, instructor, price, dates, seats, tools, quotes, builds) with real values.
2. Set `isDemo` to `false` in `src/content/workshop.ts`.
3. Remove visible demo notes and sample-content labels.
4. Switch robots to `index, follow` and add a canonical URL + `og:url`.
5. Add a real reservation endpoint and payment processing (out of scope for this demo).