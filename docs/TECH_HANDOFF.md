# Tech handoff — Mamlaka New Website

This document helps engineers reproduce, extend, and deploy the site from the GitHub repo alone.

## 1. What is in the repo

- Full Vite + React + TypeScript source
- `package-lock.json` — use **`npm ci`** in CI and on new machines (not `npm install` unless you intend to change the lockfile)
- `public/` static assets (images, favicon)
- Brand guidelines in `docs/BRAND.md`
- `scripts/` — one-off build/asset utilities from earlier exports; not required for `npm run dev`
- **No secrets** — nothing in `.env` is required to build or run the marketing UI

## 2. Active application surface

- **Entry:** `index.html` → `src/main.tsx` → `src/App.yera.tsx`
- **Routing:** client-side hash only (`window.location.hash`). No React Router package.
- **CSS:** global tokens in `src/index.css`; page styles in `yera-*.css`

Legacy files `App.tsx` / `AppRoot.tsx` remain for reference; do not switch `main.tsx` to them unless you intend to maintain two apps.

## 3. Key components by page type

| Area | Component(s) |
|------|----------------|
| Home shell | `MamlakaYeraLanding.tsx`, sections in `App.yera.tsx` (`PaymentTriptych`, `IndustrySolutions`, etc.) |
| Product detail | `YeraProductPage.tsx`, `ProductHeroDark.tsx`, `ProductUseCasesSection.tsx`, `ProductContactSection.tsx` |
| Industry vertical | `YeraIndustryPage.tsx` + data in `src/data/industryPages/` |
| About | `AboutPage.tsx`, `AboutHistoryTimeline.tsx` |
| Blog | `YeraBlogPage.tsx`, `YeraBlogPostPage.tsx`, posts in `App.yera.tsx` |
| Policy | `YeraPolicyPage.tsx` + `mamlakaPrivacyPolicy.tsx` |
| Layout chrome | `YeraFooter.tsx`, `FloatingAgentChat.tsx`, `YeraPageFlow.tsx`, `nav-glass.css` |

## 4. External images

Some heroes and team cards use **Pexels URLs** in source (industry/about). They load at runtime; no API key. Replace with your own CDN or `public/` paths for production hardening.

Product/industry **use-case** images are defined in industry data and `productUseCases.ts`.

## 5. Dependencies note

`@supabase/supabase-js` is listed in `package.json` but **not used** in the current `src/` tree. Safe to remove later if you do not plan a Supabase-backed forms layer.

## 6. CI

GitHub Actions workflow `.github/workflows/ci.yml` runs install, typecheck, lint, and production build on push/PR.

## 7. Checklist — “can we replicate?”

- [ ] `git clone` + `npm ci` + `npm run dev` → `#home` loads
- [ ] `npm run build` → `dist/` created without errors
- [ ] Spot-check `#product/mobile-money`, `#industry/travel-tourism`, `#about`, `#policy`
- [ ] Confirm logos under `public/images/mamlaka-logo.png` render in nav
- [ ] Plan backend for forms (onboarding / contact) before go-live

## 8. Contact / ownership

Content and brand: see `docs/BRAND.md`.  
Do not scrape **mam-laka.com** for copy; use repo content and approved assets.