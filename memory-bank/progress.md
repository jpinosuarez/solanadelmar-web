# Project Progress

## Completed
- [x] Business model defined (Freelance Berlin Nail Artist across 2 studios, variable days).
- [x] Bilingual strategy defined (`/` EN default + `/de/` DE + cookie-free first-visit browser detection).
- [x] Signature services defined (`BIAB`, `Gellack / Shellac`, `Nagelmodellage / Gel-X Extensions`).
- [x] Real platform flows audited (EasyWeek direct link vs. Treatwell 3-step `EXPERTEN WAHLEN -> Nail Artist -> Solana`).
- [x] Official EN/DE copy, service equivalence table, bio, 5 FAQs, and 6 curated real reviews finalized.
- [x] Visual system finalized: 10 OKLCH WCAG AA/AAA tokens + `Bricolage Grotesque` & `Manrope`.
- [x] AI governance & GitHub version control protocol defined.

## In Progress / Next Up
- [x] Phase 1 - Block 1.1: Git repo (`chore/astro-setup`), Astro 7, TS strict, Tailwind v4, React integrated, i18n EN/DE configured.
- [x] Phase 1 - Block 1.2 (fonts + tokens): Astro Fonts API self-hosting + `global.css` OKLCH tokens verified building. [ ] CSP still pending.
- [x] Phase 1 - Block 1.3: `.clinerules/` and `memory-bank/` added.
- [ ] Phase 1 - Block 1.4: `locations.ts`, `whatsapp.ts`, Zod schemas, testimonials/FAQs JSON present; [ ] Cloudflare Pages connection pending.
- [x] i18n scaffold: typed `en.json`/`de.json`/`ui.ts` + zero-JS smoke routes `/` and `/de/`.
- [x] Phase 2 - Block 2.1 (branch `feat/base-layout-navbar`):
  - [x] `BaseLayout.astro` (semantic shell, Font preloads, canonical + hreflang, OG tags, skip link, gated cookie-free DE redirect).
  - [x] UI atoms: `Button`, `BadgeStarburst`, `SectionHeading`, `SparkleIcon`, `LogoEmblem`.
  - [x] `Navbar.astro` (typographic wordmark, desktop anchors, `EN|DE` switcher setting `lang-manual`, `open-booking-router` CTA) + mobile thumb-zone bottom bar (two 48px CTAs).
  - [x] `SmokeTest` wrapped in `BaseLayout`; `global.css` scroll-padding + reduced-motion smooth scroll. `astro check` 0/0/0, build OK.
- [ ] Phase 2 - Block 2.2: Hero (dual-image collage + emblem) and marquee static sections.
- [ ] Phase 3: Build `PortfolioGallery.tsx` and `BookingRouterModal.tsx` React islands.
