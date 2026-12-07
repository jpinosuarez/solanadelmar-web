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
- [x] Phase 2 - Block 2.1 (merged, PR #2): `BaseLayout`, UI atoms, `Navbar` (desktop anchors + `EN|DE` switcher + `open-booking-router` CTA) and mobile bottom bar. 0 KB bundled JS.
- [x] Phase 2 - Block 2.2 (merged, PR #3): bilingual zero-JS `Hero` (editorial collage, `data-photo-slot` placeholders) + `Marquee`; `LogoEmblem` class passthrough.
- [x] Phase 2 - Block 2.3 (branch `feat/about-reviews-faq`):
  - [x] i18n `about` / `reviews` / `faq` blocks added to both dictionaries (exact EN/DE copy).
  - [x] `AboutSolana.astro`: bg-ink philosophy section, tilted polaroid placeholder, blush blob (opacity-12), display h2 (>= 32px), 2x2 pillars.
  - [x] `Testimonials.astro`: 6 curated reviews, scroll-snap -> grid carousel, safe `<mark>` name highlighting (no innerHTML).
  - [x] `FaqSection.astro`: 5 native `<details>` accordions (first open), WhatsApp rescue card (`buildWhatsAppUrl`, external `target=_blank`), `waNotice`.
  - [x] Pages render About/Testimonials/FAQ below Marquee; SmokeTest kept last. `astro check` 0/0/0, build OK, 0 KB bundled JS.
- [ ] Phase 2 - Block 2.4: Locations cards, Services / booking-router entry points, Footer, `/links`, legal pages (replace SmokeTest).
- [ ] Phase 3: React islands `PortfolioGallery.tsx` (`client:visible`) and `BookingRouterModal.tsx` (`client:idle`).
