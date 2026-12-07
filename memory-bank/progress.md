# Project Progress

## Completed
- [x] Business model, bilingual strategy, signature services, platform flows audited.
- [x] Official EN/DE copy, service equivalence table, bio, 5 FAQs, 6 curated reviews.
- [x] Visual system: 10 OKLCH WCAG tokens + `Bricolage Grotesque` & `Manrope`.
- [x] AI governance & GitHub version control protocol.

## Blocks
- [x] Phase 1: repo, Astro 7, TS strict, Tailwind v4, i18n EN/DE, fonts + tokens, `.clinerules/` + `memory-bank/`. [ ] CSP pending. [ ] Cloudflare Pages connection pending.
- [x] Phase 2 – Block 2.1 (PR #2): `BaseLayout`, UI atoms, `Navbar` + mobile bottom bar. 0 KB JS.
- [x] Phase 2 – Block 2.2 (PR #3): zero-JS `Hero` + `Marquee`.
- [x] Phase 2 – Block 2.3 (PR #4): `AboutSolana`, `Testimonials`, `FaqSection` (+ mobile overflow containment).
- [x] Phase 2 – Block 2.4 (branch `feat/footer-links-legal`) — **PHASE 2 COMPLETE**:
  - [x] i18n `footer` (expanded) + `linksHub` + `legal` + `notFound` (EN/DE parity).
  - [x] `Navbar` subpage anchor fix (`localeRoot` prepend).
  - [x] `Footer.astro` + mounted in `BaseLayout` (`path`/`noindex` props, redirect gated to root).
  - [x] `LinksLayout` + `/links` + `/de/links` (4 pill actions, `<details>` Treatwell guide, `data-lang-switch`).
  - [x] `/impressum` (§ 5 DDG), `/datenschutz` (DSGVO Art. 13 / § 25 TDDDG), `/404` (noindex).
  - [x] Removed `SmokeTest`; disabled React integration → 0 KB JS. `astro check` 0/0/0, build 7 routes.
- [x] Phase 3 – Block 3.1 (branch `feat/portfolio-gallery`): re-enabled `react()`; 8 SVG placeholders + 8 bilingual `portfolio` entries; i18n `portfolio`; `.card-hover`; `PortfolioGallery.tsx` (`client:visible`, filters + 3-row bento + portal lightbox) + `PortfolioSection.astro` mounted on `/` & `/de/`. `astro check` 0/0/0, build 7 routes, 8 SVGs passthrough.
- [x] Phase 3 – Block 3.2 (branch `feat/booking-router-locations`): i18n `locations` + `bookingModal` (neighborhood-first CRO CTAs); `LocationsSection.astro` (`#locations`, data-driven cards, EasyWeek direct vs Unframed Treatwell guard, Maps links, 0 KB bundled JS); `BookingRouterModal.tsx` (`client:idle`, portal + focus trap + Escape + focus restore + scroll lock, selector + 3-step Treatwell guard + WhatsApp rescue); `PortfolioSection` bottom wave → `text-canvas`; mounted on `/` & `/de/`. `astro check` 0/0/0, build 7 routes.
- [ ] Phase 3 – Block 3.3 / 3.4: swap SVG placeholders + `SM` avatar for real photos (`data-photo-slot` hooks) after KUG consents; visual QA at 375px + Lighthouse.
- [x] Phase 4 – Block 4.1 (branch `feat/seo-schema-headers`): `src/lib/schema-graph.ts` (Person + WebSite + landing-only FAQPage `@graph`; `workLocation` studios as address-only `NailSalon`; `inLanguage` on FAQPage); `BaseLayout` `application/ld+json` injection gated by `!noindex` (`\u003c`-escaped) + `faqs` prop; index pages pass sorted `faqs`; `@astrojs/sitemap` (filter `/404`, i18n en/de) → `sitemap-index.xml`/`sitemap-0.xml`; dynamic `src/pages/robots.txt.ts`; `public/_headers` (4 security headers); `LinksLayout` `og:locale:alternate` parity. `astro check` 0/0/0, build 7 routes + robots.txt.
- [x] Brand Vector Integration + Case Study (branch `chore/brand-vectors-and-docs`): generated `LogoEmblem.astro` from `logo-emblem.svg` (text-brand/text-accent via currentColor, min-w-[72px]); added `LogoWordmark.astro` (decorative prop, aria-hidden); rewrote `public/favicon.svg` with dark-mode `prefers-color-scheme` `<style>` + added favicon/apple-touch links to BaseLayout & LinksLayout `<head>`; created `docs/07-brand-system-case-study.md`. `astro check` 0/0/0, build 7 routes, dist JS unchanged (2 islands only), no hex in `.astro`.
- [x] Brand visuals polish (branch `chore/brand-vectors-and-docs`): `LogoEmblem.astro` `onDark` prop adds `text-blush/45` + `stroke=currentColor` (2.2) outline to the outer splash for `bg-ink` Footer (`h-20 w-20`), adjacent `<span>SOLANA DEL MAR</span>` removed; `LinksLayout` header now uses `LogoWordmark decorative` (`h-5 max-w-[155px] text-brand`) matching Navbar. `astro check` 0/0/0, build 7 routes, 0 hex in `.astro`, dist JS unchanged.
- [x] Legal Pages + Real Social Sync (branch `feat/legal-pages-and-social`): `/impressum` + `/datenschutz` populated with official Parte 1 German text (§ 5 DDG / DSGVO / TDDDG, Dezember 2026; TikTok omitted from both); external URLs as accessible `<a target="_blank" rel="noopener noreferrer">` links; every `<h2>/<h3>` < 32px `font-sans`; semantic tokens only (0 hex); 0 KB bundled JS. Footer TikTok removed + real Instagram (`instagram.com/solana.delmar`); JSON-LD `Person.sameAs` synced; i18n `legal` placeholder block removed (en/de parity); WhatsApp `4915225391849` in `.env.example` + `whatsapp.ts` fallback (`.env` untouched); temp source files deleted. `astro check` 0/0/0, build 7 routes + robots.txt.
- [ ] Phase 4 (remaining go-live): real photography bank, visual QA, final vector assets, custom domain (`PUBLIC_SITE_URL`), final CSP.
