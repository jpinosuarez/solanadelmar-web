---
paths:
  - "src/**/*.astro"
  - "src/**/*.tsx"
  - "src/styles/**/*.css"
---

# Design System, OKLCH Tokens & WCAG Rules (Approved Doc 06 Specification)

## Visual Direction & Expressiveness
- Concept: Editorial Craft x Y2K Pop — tactile luxury meets playful precision (Expressiveness 6/10).
- Proportions: ~60% Ivory (`canvas`/`surface`), ~25% Plum/Ink (`brand`/`ink`), ~10% Faded Rose (`blush`), ~5% Lime (`accent`).
- Borders: Clean 1px solid structural borders (`border-brand/20` or `border-ink/15`). No harsh brutalist thick offsets.
- Corner Radii: Strict hierarchy — `rounded-3xl` for main cards and Bento containers, `rounded-2xl` for photography / media, `rounded-full` for all buttons, badges, and pill controls.
- Micro-interactions: Subtle, refined hover transitions (`transition-all duration-200 ease-out hover:-translate-y-0.5`). Never apply heavy drop shadows, harsh 3D borders, or neo-brutalist solid black cast shadows.
- Organic Geometries: SVG curved shapes and decorative organic blobs must use `aria-hidden="true"`, `pointer-events-none`, and low opacity in dark containers (`opacity-12` to `opacity-15`). NEVER position decorative SVG geometries behind body copy or readable paragraphs.

## Logo System (3 Responsive Variants)
1. Organic 4-Lobe Emblem: Full primary brand mark (`#6E1E3B` base, `#C9D863` lime core, inner `✦` star). Render this full emblem ONLY at sizes `>= 72px` (Hero collage stamp, `/links` header, Footer).
2. Compact Horizontal Wordmark: Single-line `SOLANA DEL MAR` + 4-point `✦` sparkle in `brand` (`#6E1E3B`) optimized for the sticky desktop & mobile Navbar (`height: 28px–34px`, max width `170px` on mobile).
3. Favicon & App Icon: Compact glyph combining stylized `S + ✦` tailored for `16x16` / `32x32` viewports.

## Layout Patterns
- Hero Section: Dual-image editorial collage (`3:4` portrait + `4:5` & `1:1` macro nail photos + organic emblem + subtle `blush-soft` curved blob behind).
- Portfolio Gallery: Asymmetrical Bento/Masonry grid with circular Instagram Highlights filter pills (`All`, `BIAB`, `Gellack`, `Gel-X`) and accessible modal preview.
- Mobile Sticky Bar (`375px`): Compact `60px` top header (Wordmark + `EN | DE` switcher) + fixed bottom bar in the natural thumb zone (`pb-[env(safe-area-inset-bottom)]`) with WCAG-compliant touch targets (`min-h-[48px]`, `min-w-[48px]`, `gap-2.5`).

## Strict Color & Contrast Rules (WCAG 2.1 AA/AAA)
- NEVER hardcode arbitrary hex colors (`bg-[#...]`, `text-[#...]`) in components. Use ONLY the Tailwind v4 semantic tokens declared in `src/styles/global.css`:
  - `canvas` (`#F7F6D7`), `surface` (`#FCFBF0`), `blush` (`#EAB0C8`), `blush-soft` (`#F6DCE7`), `brand` (`#6E1E3B`), `brand-hover` (`#54152C`), `ink` (`#2A0B16`), `muted` (`#593844`), `accent` (`#C9D863`), `accent-hover` (`#B8C94B`).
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