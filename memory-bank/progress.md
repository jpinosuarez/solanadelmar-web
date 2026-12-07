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
- [x] Phase 1 - Block 1.1: Git repo, Astro 7, TS strict, Tailwind v4, React integrated, i18n EN/DE configured.
- [x] Phase 1 - Block 1.2 (fonts + tokens): Astro Fonts API self-hosting + `global.css` OKLCH tokens verified building. [ ] CSP still pending.
- [x] Phase 1 - Block 1.3: `.clinerules/` and `memory-bank/` added.
- [ ] Phase 1 - Block 1.4: `locations.ts`, `whatsapp.ts`, Zod schemas, testimonials/FAQs JSON present; [ ] Cloudflare Pages connection pending.
- [x] i18n scaffold: typed `en.json`/`de.json`/`ui.ts` + zero-JS smoke routes `/` and `/de/`.
- [x] Phase 2 - Block 2.1 (merged, PR #2): `BaseLayout`, UI atoms (`Button`, `BadgeStarburst`, `SectionHeading`, `SparkleIcon`, `LogoEmblem`), `Navbar` (desktop anchors + `EN|DE` switcher + `open-booking-router` CTA) and mobile thumb-zone bottom bar. 0 KB bundled JS.
- [x] Phase 2 - Block 2.2 (branch `feat/hero-marquee`):
  - [x] Bilingual `hero` copy (eyebrow, titleIntro + titleHighlight, subtitle, CTAs, trust[3], localized `collage` object) + `marquee` string in `en.json`/`de.json`; DE primary CTA `Termin bei Solana`.
  - [x] `Hero.astro`: editorial 12-col layout, display H1 + blush-soft highlight, trust strip, double collage with `data-photo-slot` placeholders + blob + `LogoEmblem`; mobile-safe wrapper (no 375px overflow).
  - [x] `Marquee.astro`: infinite `animate-marquee` band (paused on hover/focus, reduced-motion fallback, duplicate track `aria-hidden`); keyframes in `global.css`.
  - [x] `LogoEmblem.astro` merges incoming `class`; pages render Hero + Marquee above SmokeTest. `astro check` 0/0/0, build OK.
- [ ] Phase 2 - Block 2.3: static Services / Locations / About / Testimonials / FAQ + Footer (replace SmokeTest).
- [ ] Phase 3: React islands `PortfolioGallery.tsx` (`client:visible`) and `BookingRouterModal.tsx` (`client:idle`).
