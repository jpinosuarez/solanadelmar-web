# Active Context

## Current Phase
- **Phase 0 (Definitions):** Completed Blocks 0.1 & 0.2.
- **Phase 1 (Setup & CI/CD):** Completed; deployed to Cloudflare Workers Static Assets from GitHub `main`.
- **Phase 2 — Block 2.0 (UX/UI Spec & Prototype Approved):** Frozen in Document 06 (expressiveness 6/10, 3-variant logo system, dual-image Hero collage, asymmetric Bento Portfolio, subtle organic curves, thumb-zone mobile bottom bar).
- **Phase 2 — Block 2.1 (Base Layout & Nav Shell): COMPLETED** on branch `feat/base-layout-navbar`:
  - `src/layouts/BaseLayout.astro`: semantic HTML5 shell, self-hosted `<Font preload>` (Bricolage Grotesque + Manrope), `<html lang={locale}>`, canonical + bidirectional hreflang (`en`/`de`/`x-default`), Open Graph tags, skip-to-content link, and a gated `is:inline` first-visit DE redirect on `/` (navigator.language starts with `de` AND `sessionStorage['lang-manual']` unset; zero cookies).
  - UI atoms in `src/components/ui/`: `Button.astro` (accent/brand/outline, `...rest` attribute passthrough, motion-reduce safe), `BadgeStarburst.astro` (lime pill/scalloped badge, ink text 11.65:1 AAA), `SectionHeading.astro` (eyebrow + display h2 >= 32px), `SparkleIcon.astro` (4-point sparkle), `LogoEmblem.astro` (4-lobe brand blob + stacked wordmark + accent sparkle, min-w-[72px]).
  - `src/components/sections/Navbar.astro`: typographic wordmark lockup, 4 desktop anchors (`#portfolio`/`#locations`/`#about`/`#faq`), `EN|DE` switcher (sets `lang-manual`), desktop accent CTA dispatching `open-booking-router`, and a mobile-only thumb-zone bottom sticky bar with two 48px pill CTAs (Book Appointment + Portfolio). Only two minimal `is:inline` scripts; 0 KB bundled client JS.
  - `SmokeTest.astro` refactored to a body fragment; both `/` and `/de/` wrapped in `BaseLayout` for inspection.
  - `npx astro check` 0/0/0; `npm run build` OK (2 static pages); no hardcoded hex, no white-on-light, exactly two inline scripts.

## Open Pending Inputs (Tracked, Non-Blocking for Phases 2-3)
1. **Real Photography (Solana):** 16-20 macro nail photos + 2 portraits + § 22 KUG consents. Blocked before Phase 4 QA. (`og:image` intentionally omitted until a real 1200x630 asset exists.)
2. **Custom Domain (in evaluation):** uses `PUBLIC_SITE_URL` fallback `https://solanadelmar.example`.
3. **Final Vector SVG Export & Legal Impressum Details:** pending before Phase 4 Go-Live.

## Next Immediate Step
Proceed to **Phase 2 — Block 2.2**: build the editorial Hero section (dual-image collage + emblem) and marquee as static `.astro`, consuming the new UI atoms and `LogoEmblem`.
