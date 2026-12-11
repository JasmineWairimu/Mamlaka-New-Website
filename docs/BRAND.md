# Mamlaka Hub & Spoke brand

Guidelines for design and content changes.

## Colors (use CSS variables in `src/index.css`)

| Token | Hex | Use |
|-------|-----|-----|
| `--brand-black` | `#000000` | Dark backgrounds, logo context |
| `--brand-blue` | `#3d4fd4` | Gradient start (logo icon) |
| `--brand-violet` | `#7b2d9e` | Gradient mid |
| `--brand-purple` / `--purple` | `#5b2c83` | Primary buttons, links, icons |
| `--brand-purple-hero` | `#4b287c` | Hero / full-bleed sections |
| `--brand-purple-dark` | `#1a0b2e` | Dark sections, footer |
| `--brand-purple-soft` | `#eee7f7` | Light purple panels |
| `--brand-magenta` | `#e0389e` | Taglines (“Trade Network”), accents |
| `--brand-gradient` | blue → violet → purple | Primary CTAs |
| `--mint` | `#c7f1df` | Highlights on **dark** purple only |

Do **not** introduce Cellulant-style sky blue (`#eaf7fb`, `#e3eff2`) or generic fintech blue as primary UI. Keep the site **purple-first**.

## Implementation

- Prefer `var(--purple)`, `var(--brand-gradient)`, and `--brand-*` tokens over new hex values.
- New sections: dark = `--purple-dark` + optional `--mint` text; light = white/cream + purple accents.

## Logo

- Official mark: `public/images/mamlaka-logo.png` (`MAMLAKA_LOGO_SRC` in `src/brandAssets.ts`).
- Pair with wordmark text: **mamlaka** / **hub & spoke** (magenta tagline). Do not crop the old full-width wordmark asset.

## Content

- Do **not** fetch or scrape **mam-laka.com**. Use approved copy and assets in this repository.