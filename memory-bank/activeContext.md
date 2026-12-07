# Active Context

## Current Phase
- **Phase 0 (Definitions):** Completed Blocks 0.1 & 0.2.
- **Phase 1 (Setup & CI/CD):** Completed; deployed to Cloudflare Workers Static Assets from GitHub `main`.
- **Phase 2 — Block 2.0 (UX/UI Spec & Prototype Approved):** Frozen in Document 06 (expressiveness 6/10, 3-variant logo system, dual-image Hero collage, asymmetric Bento Portfolio, subtle organic curves, thumb-zone mobile bottom bar).
- **Phase 2 — Block 2.1 (Base Layout & Nav Shell): COMPLETED & MERGED** (PR #2): `BaseLayout.astro`, UI atoms (`Button`, `BadgeStarburst`, `SectionHeading`, `SparkleIcon`, `LogoEmblem`), `Navbar.astro` with `EN|DE` switcher + mobile bottom bar; only two minimal `is:inline` scripts; 0 KB bundled client JS.
- **Phase 2 — Block 2.2 (Hero & Marquee): COMPLETED & MERGED** (PR #3): bilingual Hero + Marquee, `data-photo-slot` collage placeholders, localized `collage` labels, mobile-safe wrapper.
- **Phase 2 — Block 2.3 (About, Testimonials, FAQ): COMPLETED** on branch `feat/about-reviews-faq`:
  - i18n: added `about` (eyebrow/title/bio/polaroidTag/polaroidCaption/polaroidSub/pillars[4]), `reviews` (eyebrow/title/swipeHint), `faq` (eyebrow/title/waTitle/waBody/waCta/waNotice) to `en.json`/`de.json`; `ui.ts` unchanged (`satisfies Record<Locale, UI>` parity holds).
  - `AboutSolana.astro` (0 KB JS): `bg-ink` section, low-opacity `text-blush` blob (`opacity-12`, clipped, never behind body copy), tilted polaroid (`-rotate-2` + `motion-reduce:rotate-0` + gradient `aspect-[4/5]` placeholder + lime `polaroidTag` pill + SM monogram), copy column with `text-accent` eyebrow, display `h2` (`text-[2rem] md:text-5xl`), bio, 2x2 pillar cards.
  - `Testimonials.astro` (0 KB JS): `getCollection('testimonials')` sorted by `order`; `SectionHeading` + `md:hidden` swipeHint; CSS scroll-snap carousel that becomes `md:grid-cols-3`; safe name highlight via `split` regex into `<mark>` (no `set:html`).
  - `FaqSection.astro` (0 KB JS): `getCollection('faqs')` sorted by `order`; 12-col; WhatsApp rescue card (`buildWhatsAppUrl`, `target=_blank`/`rel=noopener` via Button passthrough) + `waNotice`; native `<details>`/`<summary>` accordions (first `open`), `+` icon `group-open:rotate-45`, `focus-visible` ring.
  - Pages render About/Testimonials/FAQ below `<Marquee>`; `<SmokeTest>` kept last. `astro check` 0/0/0; `npm run build` OK (2 pages, 21 files); still 0 KB bundled JS (EN 2 inline scripts / DE 1); zero hardcoded hex, zero white-on-light.

## Open Pending Inputs (Tracked, Non-Blocking for Phases 2-3)
1. **Real Photography (Solana):** 16-20 macro photos + 2 portraits + § 22 KUG consents. Blocked before Phase 4 QA. (`og:image` omitted until a real 1200x630 asset exists; Hero/About use `data-photo-slot` markers for the eventual `astro:assets` `<Image />` swap.)
2. **Custom Domain (in evaluation):** uses `PUBLIC_SITE_URL` fallback `https://solanadelmar.example`.
3. **Final Vector SVG Export & Legal Impressum Details:** pending before Phase 4 Go-Live.

## Next Immediate Step
Phase 2 — Block 2.4: remaining static sections (Locations cards, Services / booking-router entry points, Footer, `/links`, legal pages), then Phase 3 React islands (`PortfolioGallery`, `BookingRouterModal`).
