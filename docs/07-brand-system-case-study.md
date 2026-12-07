# Brand System Case Study — Solana del Mar (Berlin Nail Artist)

Between design intent and engineering delivery for the bilingual (EN/DE) editorial portfolio of Solana del Mar, a freelance nail artist operating across two Berlin studios (Bravas Nails in Charlottenburg, Unframed in Prenzlauer Berg).

---

## 1. Client Inputs

The identity began with two creative inputs from the client:

1. **Moodboard** — Curated nail-art and editorial fashion references establishing the intended feeling: tactile luxury meets playful precision (Editorial Craft x Y2K Pop).
2. **Provisional JPG Sketch** — A flat-layout JPG sketch locating the wordmark, the 4-lobe organic emblem, and the sparkle motif in the composition. This sketch was the provisional source of truth until the final vectors were exported.

These inputs were formalized into the approved design specification (Doc 06) and then into an engineering-viable token and asset system.

---

## 2. Perceptual OKLCH Color Engineering and WCAG AA/AAA Audit

All color decisions were authored in OKLCH (perceptually uniform) and mapped onto strict Tailwind v4 semantic tokens so no arbitrary hex color ever appears in component markup.

| Token | OKLCH | Hex (reference) | Use |
| --- | --- | --- | --- |
| `canvas` | oklch(0.9659 0.0405 105.62) | #F7F6D7 | Ivory base |
| `surface` | oklch(0.9859 0.0145 102.45) | #FCFBF0 | Ivory light |
| `blush` | oklch(0.8173 0.0740 352.24) | #EAB0C8 | Faded rose accent |
| `blush-soft` | oklch(0.9189 0.0320 350.26) | #F6DCE7 | Soft blush fill |
| `brand` | oklch(0.3722 0.1151 2.44) | #6E1E3B | Dried plum — primary |
| `ink` | oklch(0.2061 0.0533 0.78) | #2A0B16 | Deep plum ink |
| `muted` | oklch(0.3837 0.0500 356.29) | #593844 | Muted plum |
| `accent` | oklch(0.8473 0.1427 115.60) | #C9D863 | Lime green — CTA |
| `accent-hover` | oklch(0.7988 0.1503 116.44) | #B8C94B | Lime hover |

### Approved WCAG 2.1 AA/AAA contrast pairs

| Foreground / Background | Contrast | Level |
| --- | --- | --- |
| `ink` on `canvas` / `surface` | 16.51:1 | AAA |
| `brand` on `canvas` / `surface` | 10.00:1 | AAA |
| `muted` on `canvas` / `surface` | 9.22:1 | AAA |
| `ink` on `blush` | 9.97:1 | AAA |
| `brand` on `blush` | 6.04:1 | AA |
| `ink` on `accent` | 11.65:1 | AAA |
| `brand` on `accent` | 7.05:1 | AAA |

**Forbidden pairings** (rejected during audit): white text on light tokens (`canvas`, `surface`, `blush`, `blush-soft`, `accent`) and light tokens combined against each other for readable copy.

---

## 3. Three-Tier Responsive Vector Logo System and 9 Graphic Deliverables

The single brand mark was decomposed into a **3-tier responsive vector system**:

1. **`logo-emblem.svg`** - Full 4-lobe organic emblem (brand base + accent lettering + top-right sparkle). Rendered only at sizes >= 72px via `min-w-[72px]` (Hero collage stamp, /links header, Footer).
2. **`logo-wordmark.svg`** - Compact horizontal single-line lockup (`SOLANA DEL MAR` + sparkle) for the sticky Navbar (`h-6 sm:h-7 md:h-8 w-auto max-w-[175px] text-brand`).
3. **`logo-mark.svg` + adaptive `favicon.svg`** - Compact `S` glyph for tabs and app icons, with an embedded `@media (prefers-color-scheme: dark)` style block that inverts the plum disc and lime `S` for dark mode.

### 9 graphic deliverables

| # | Deliverable | File / location | Purpose |
| -- | --- | --- | --- |
| 1 | Organic emblem | `src/assets/brand/logo-emblem.svg` | Full brand mark >= 72px |
| 2 | Horizontal wordmark | `src/assets/brand/logo-wordmark.svg` | Sticky Navbar lockup |
| 3 | Compact mark | `src/assets/brand/logo-mark.svg` | Favicon and app icon source |
| 4 | Adaptive favicon | `public/favicon.svg` | Browser tab (light and dark) |
| 5 | Favicon 32x32 | `public/favicon-32x32.png` | Legacy icon |
| 6 | Apple touch icon | `public/apple-touch-icon.png` | iOS home screen |
| 7 | Social avatar | `public/avatar-social.png` | Profile and OG fallback |
| 8 | Hero collage stamp | `LogoEmblem.astro` in Hero | Hero editorial collage |
| 9 | Footer emblem | `LogoEmblem.astro` in Footer | Brand anchor and legal footer |

All vectors render with `fill="currentColor"` mapped to the semantic `text-brand` / `text-accent` tokens, and layout is driven by the inline `viewBox` so no hex color leaks into `.astro` markup.

---

## 4. Zero-JS Astro 7 Core and 2 React Islands (Anti-Leakage Architecture)

### Static-first core (0 KB client JS)

The site is an Astro 7 static build. Layout, Navbar, Hero, Marquee, Portfolio section shell, Locations, About, Testimonials, FAQ (`details`), Footer, `/links` hub, and legal pages ship zero client JavaScript. The brand lockups (`LogoEmblem`, `LogoWordmark`) are plain inline SVG components rendered at build time.

### Two React islands only

| Island | Hydration | Role |
| --- | --- | --- |
| `PortfolioGallery.tsx` | `client:visible` | Category filters (All / BIAB / Gellack / Gel-X) plus Bento grid and accessible lightbox |
| `BookingRouterModal.tsx` | `client:idle` | Neighborhood booking router plus Treatwell 3-step guard and WhatsApp rescue |

### Anti-leakage booking guardrails

1. **Neighborhood-first routing** - global CTAs resolve by Berlin neighborhood, keeping Solana as the primary brand.
2. **Treatwell 3-step Booking Guard** (Prenzlauer Berg) - pick the service in German, then in `EXPERTEN WÄHLEN` choose `Nail Artist` (not `Senior Nail Artist`), then pick `Solana` by name.
3. **Charlottenburg direct link** - a personal EasyWeek link straight to Solana, no intermediate widget.
4. **External-provider notices** - outbound booking and WhatsApp links always carry a brief external-service disclosure.

This layered system keeps the core fast and compliant while protecting the artist client relationships from platform leakage.
