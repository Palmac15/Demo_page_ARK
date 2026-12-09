# ARK — Static Demo App Guide

This repository is a **100% frontend demo**. There is no database, no server
runtime, no private API route and no required environment variable. It deploys
as static files to Vercel.

## Commands

- **Dev:** `pnpm dev`
- **Build:** `pnpm build` (runs TypeScript check, then Vite build into `dist/`)
- **Preview:** `pnpm preview`
- **Typecheck:** `pnpm typecheck`

## Structure

- `src/data/site.ts` — all mock content: company details, services, areas,
  navigation, metrics, copy and local media paths.
- `src/lib/storage.ts` — `localStorage` helpers for simulated submissions and
  chat messages.
- `src/components/` — the full landing page split into sections.
- `src/site.css` — the original ARK visual design (unchanged).
- `src/demo.css` — reset plus demo feedback (toasts, confirmation note).
- `public/assets/` — self-hosted logo, photos and hero video.

## Rules

- Never add `fetch`, `axios`, server SDKs, DB clients, private API routes or
  required env vars. The build must work with an empty environment.
- Keep business information in `src/data/site.ts`, not inside components.
- Simulated actions (contact form, chat, unavailable channel) must persist to
  `localStorage` and show visible feedback through `useToast()`.
- Keep the existing navigation anchors and visual design intact.

## Verification

Run `pnpm build` after every change. It fails on TypeScript errors and produces
the static bundle that Vercel serves from `dist/`.
