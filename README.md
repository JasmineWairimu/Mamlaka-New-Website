# Mamlaka Hub & Spoke — marketing website

B2B marketing site for Mamlaka Hub & Spoke (aggregators, collections, payouts, industry pages). Built with **Vite**, **React 18**, and **TypeScript**. Routing uses the **URL hash** (`#home`, `#product/mobile-money`, etc.) so the app can be hosted as static files.

**Repository:** https://github.com/JasmineWairimu/Mamlaka-New-Website

---

## Quick start (tech team)

| Requirement | Version |
|-------------|---------|
| Node.js | 20+ (see `.nvmrc`) |
| npm | 10+ (comes with Node) |

```bash
git clone https://github.com/JasmineWairimu/Mamlaka-New-Website.git
cd Mamlaka-New-Website
npm ci
npm run dev
```

Open **http://localhost:5173/#home**

### Verify before you ship

```bash
npm run typecheck
npm run lint
npm run build
npm run preview    # serves dist/ — open http://localhost:4173/#home
```

No `.env` file is required for local dev or static build (forms are UI-only until wired to your API).

---

## Routes (hash)

| Page | Hash URL |
|------|----------|
| Home | `#home` |
| About | `#about` |
| All products | `#products` |
| Product detail | `#product/{key}` — see product keys below |
| Industry | `#industry/{key}` — see industry keys below |
| Blog index | `#blog` |
| Blog post | `#blog/{slug}` |
| FAQ | `#faq` |
| Privacy / policies | `#policy` |
| Onboarding form | `#onboarding` |

**Product keys:** `mobile-money`, `card-payments`, `pay-by-link`, `qr-payments`, `virtual-cards`, `pay-by-whatsapp`, `api-integrations`

**Industry keys:** `ecommerce`, `airlines`, `hospitality`, `insurance`, `school`, `travel-tourism`

---

## Project layout

| Path | Purpose |
|------|---------|
| `src/main.tsx` | App entry — loads **`App.yera.tsx`** (active app) |
| `src/App.yera.tsx` | Router, products data, blog posts, home sections |
| `src/App.tsx`, `src/AppRoot.tsx` | Legacy shells — **not** used by `main.tsx` |
| `src/components/` | Pages and UI (landing, product, industry, about, blog, policy) |
| `src/data/industryPages/` | Industry page content (per vertical) |
| `src/content/mamlakaPrivacyPolicy.tsx` | Privacy policy copy |
| `src/brandAssets.ts` | Logo paths and brand constants |
| `src/index.css` | Design tokens (`--brand-*`, `--purple`, etc.) |
| `public/images/` | Logos, hero images, dashboard shots |
| `docs/BRAND.md` | Brand colors, logo, and content guidelines |

Styling is split across `yera-*.css` files imported from `main.tsx`.

---

## Customize content

- **Products (names, copy, images):** `src/App.yera.tsx` — `products` array and `homeFeaturedProductKeys`
- **Industry pages:** `src/data/industryPages/ecommerce.ts`, `src/data/industryPages/rest.ts`, model in `industryPageModel.ts`
- **Blog:** `blogPosts` in `src/App.yera.tsx`
- **Privacy policy:** `src/content/mamlakaPrivacyPolicy.tsx`
- **About / team:** `src/components/AboutPage.tsx`
- **Logo:** `public/images/mamlaka-logo.png` and `MAMLAKA_LOGO_SRC` in `brandAssets.ts`

Search the repo for `partnerships@mamlaka.com` (or your contact strings) to update CTAs.

**Forms** (onboarding, product contact, newsletter, email popup) currently **do not POST** to a backend. Wire them to your CRM, API, or Supabase when ready.

---

## Share a preview (Cloudflare quick tunnel)

For a temporary public URL while `npm run dev` is running (laptop must stay on):

```bash
npm run share
```

Copy the `https://….trycloudflare.com` URL from the terminal. Details: `internal/cloudflare-tunnel.md`.

---

## Production deploy

```bash
npm run build
```

Upload the **`dist/`** folder to any static host (Cloudflare Pages, Netlify, Vercel, S3 + CDN, etc.). Configure the host to serve `index.html` for unknown paths if you move off hash routing later; **with hash routing, no server rewrite is required.**

---

## More detail

See **[docs/TECH_HANDOFF.md](docs/TECH_HANDOFF.md)** for architecture notes, asset checklist, and optional integrations.