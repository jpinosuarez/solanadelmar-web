---
paths:
  - "src/**/*.astro"
  - "src/**/*.tsx"
  - "src/styles/**/*.css"
---

# Design System, OKLCH Tokens & WCAG Rules

## Visual Direction
- Concept: Editorial Craft x Y2K Pop (tactile luxury + clean 1px borders + pill controls + subtle `✦` accents).
- Surfaces proportion: ~60% Ivory (`canvas`/`surface`), ~25% Plum/Ink (`brand`/`ink`), ~10% Faded Rose (`blush`), ~5% Lime (`accent`).

## Strict Color & Contrast Rules (WCAG 2.1 AA/AAA)
- NEVER hardcode arbitrary hex colors (`bg-[#...]`, `text-[#...]`) in components. Use ONLY the Tailwind v4 semantic tokens declared in `src/styles/global.css`:
  - `canvas`, `surface`, `blush`, `blush-soft`, `brand`, `brand-hover`, `ink`, `muted`, `accent`, `accent-hover`.
- FORBIDDEN combinations (fail WCAG):
  - NEVER place white text (`#FFFFFF`) on `canvas`, `surface`, `blush`, `blush-soft`, `accent`, or `accent-hover`.
  - NEVER combine light tokens (`canvas`, `blush`, `accent`) against each other for readable text.
- APPROVED high-contrast text pairs:
  - On `canvas` / `surface`: `ink` (16.51:1 AAA), `brand` (10.00:1 AAA), `muted` (9.22:1 AAA).
  - On `blush`: `ink` (9.97:1 AAA), `brand` (6.04:1 AA).
  - On `accent` (Lime CTA): `ink` (11.65:1 AAA) or `brand` (7.05:1 AAA).
  - On `ink` / `brand` dark blocks: `canvas`, `surface`, or `accent`.

## Typography & Motion
- Display font: `Bricolage Grotesque` (weights 700, 800) via `--font-display`. Apply ONLY to headings `>= 32px` so ink traps stay legible.
- Body & UI font: `Manrope` (weights 400, 500, 600) via `--font-sans`.
- Fonts MUST be self-hosted via Astro Fonts API. NEVER load external Google Fonts `<link>` tags.
- Accessibility: Every interactive element requires visible focus styles (`focus-visible:outline-2 focus-visible:outline-offset-2`). Wrap animations and marquee motion with `motion-reduce:` support.