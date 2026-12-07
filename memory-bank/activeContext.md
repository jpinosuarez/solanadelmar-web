# Active Context

## Current Phase
- **Phase 0 (Definitions):** Completed Blocks 0.1 & 0.2.
- **Phase 1 (Setup & CI/CD):** Completed; deployed to Cloudflare Workers Static Assets from GitHub `main`.
- **Phase 2 — Block 2.0 (UX/UI Spec & Prototype Approved):** Frozen in Document 06 (expressiveness 6/10, 3-variant logo system, dual-image Hero collage, asymmetric Bento Portfolio, subtle organic curves, thumb-zone mobile bottom bar).
- **Phase 2 — Block 2.1 (Base Layout & Nav Shell): COMPLETED & MERGED** (PR #2 into main): `BaseLayout.astro`, UI atoms (`Button`, `BadgeStarburst`, `SectionHeading`, `SparkleIcon`, `LogoEmblem`), `Navbar.astro` with `EN|DE` switcher and mobile thumb-zone bottom bar; only two minimal `is:inline` scripts; 0 KB bundled client JS.
- **Phase 2 — Block 2.2 (Hero & Marquee): COMPLETED** on branch `feat/hero-marquee`:
  - Bilingual copy: restructured `hero` (`eyebrow`, `titleIntro` + `titleHighlight`, `subtitle`, `primaryCta`, `secondaryCta`, `trust[3]`, localized `collage` object) and added a single `marquee` string to `en.json`/`de.json`. DE primary CTA = `Termin bei Solana`; DE secondary = `Portfolio ansehen`.
  - `src/components/sections/Hero.astro` (0 KB JS): full-bleed `bg-canvas`, 12-col grid (`lg:col-span-7` copy / `lg:col-span-5` collage); eyebrow pill with brand dot; display H1 (`text-[2.5rem] sm:text-[3.4rem] lg:text-[4.25rem]`) with `bg-blush-soft` highlight span; subtitle; accent (`data-open-booking`) + outline (`#portfolio`) CTAs; trust strip; right double editorial collage with decorative `text-blush-soft` blob (`aria-hidden`, clipped by `overflow-hidden` section), three `data-photo-slot` placeholder cards (`hero-portrait` / `hero-macro-biab` / `hero-macro-detail`) carrying localized collage labels, and a full `LogoEmblem` (>=72px). Collage wrapper `max-w-[335px] sm:max-w-[360px] lg:max-w-[460px]` => zero horizontal overflow at 375px.
  - `src/components/sections/Marquee.astro` (0 KB JS): `bg-brand` band, two identical tracks (second `aria-hidden`), smooth `animate-marquee` paused on hover/focus-within, reduced-motion fallback (`animate-none` + wrap + hidden duplicate). `--animate-marquee` + `@keyframes marquee` added to `global.css`.
  - `LogoEmblem.astro` now merges incoming `class` with `min-w-[72px]`.
  - Both `/` and `/de/` render `<Hero>` + `<Marquee>` above `<SmokeTest>` (kept temporarily). `astro check` 0/0/0; `npm run build` OK (2 pages); still 0 KB bundled JS (EN 2 inline scripts / DE 1); zero hardcoded hex, zero white-on-light.

## Open Pending Inputs (Tracked, Non-Blocking for Phases 2-3)
1. **Real Photography (Solana):** 16-20 macro nail photos + 2 portraits + § 22 KUG consents. Blocked before Phase 4 QA. (`og:image` omitted until a real 1200x630 asset exists; Hero uses `data-photo-slot` markers for the eventual `astro:assets` `<Image />` swap.)
2. **Custom Domain (in evaluation):** uses `PUBLIC_SITE_URL` fallback `https://solanadelmar.example`.
3. **Final Vector SVG Export & Legal Impressum Details:** pending before Phase 4 Go-Live.

## Next Immediate Step
Proceed to **Phase 2 — Block 2.3**: build the remaining static editorial sections (Services / booking routers, Locations, About, Testimonials, FAQ via `<details>`) and the Footer, replacing `SmokeTest`; then **Phase 3** React islands (`PortfolioGallery`, `BookingRouterModal`).
