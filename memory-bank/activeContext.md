# Active Context

## Current Phase
- **Phase 0 (Definitions), Phase 1 (Setup & CI/CD):** Completed.
- **Phase 2 — Blocks 2.0–2.3:** Completed & merged (PR #2–#4).
- **Phase 2 — Block 2.4 (Footer, /links hub, legal pages, 404): COMPLETED** on branch `feat/footer-links-legal` — **PHASE 2 COMPLETE**:
  - i18n: extended `footer` and added `linksHub`, `legal`, `notFound` to `en.json`/`de.json` (parity via `UI = typeof en` + `satisfies`).
  - `Navbar`: section anchors prepend `localeRoot` when `Astro.url.pathname !== localeRoot` (verified `/de/#about` on legal pages).
  - `Footer.astro` (0 KB JS): `bg-ink` + `LogoEmblem` ≥72px, tagline, socials (Instagram/TikTok placeholder URLs + WhatsApp via `buildWhatsAppUrl`), `/links` hub, 1-click `/impressum` & `/datenschutz`; mounted in `BaseLayout` (old spacer removed).
  - `BaseLayout`: added `path` + `noindex` props; DE first-visit redirect now gated to the root pathname only (no 404 bounce).
  - `LinksLayout` + `/links` + `/de/links`: mobile hub `max-w-[420px]`, 4 pill actions (booking URLs from `STUDIO_LOCATIONS` via `getLocationById`, WhatsApp via `buildWhatsAppUrl`), native `<details>` Treatwell 3-step guide, `data-lang-switch` zero-cookie persistence.
  - Legal: `/impressum` (§ 5 DDG) + `/datenschutz` (DSGVO Art. 13 / § 25 TDDDG) single-language German (`locale="de"`, canonical self) with `[PENDING LEGAL DETAILS]` placeholders; `/404` `noindex,nofollow` with bilingual CTAs.
  - Removed `SmokeTest`. **React integration intentionally disabled** in `astro.config.mjs` (re-enable in Phase 3) → `dist` has **zero `.js` bundles**.
  - `astro check` 0/0/0; `npm run build` produces 7 routes (`/`, `/de/`, `/links`, `/de/links`, `/impressum`, `/datenschutz`, `/404.html`); 0 KB client JS; no hex / no white-on-light.
- **Phase 3 — Block 3.1 (Island #1: PortfolioGallery): COMPLETED** on branch `feat/portfolio-gallery`:
  - `astro.config.mjs`: re-enabled `react()` (`integrations: [react()]`) — the only client JS now comes from the PortfolioGallery island (`client:visible`); every other section stays static.
  - `src/content.config.ts`: `bookingHints.charlottenburg`/`prenzlauerBerg` switched to localized `{ en, de }`; added `aspectVariant: z.enum(['portrait','square','wide']).default('portrait')`.
  - 8 editorial SVG placeholders in `src/assets/images/placeholders/set-01…08.svg` (4× `4:5` 800×1000, 3× `1:1` 800×800, 1× `16:10` 1600×1000). Verified Astro `image()` + `getImage({ format:'svg' })` pass them through unchanged (sharp SVG passthrough branch, no `dangerouslyProcessSVG`).
  - 8 bilingual entries `src/content/portfolio/set-01…08.json` (BIAB ×3, Gellack ×3, Gel-X ×2) with `bookingHints` aligned to `src/data/locations.ts` (EasyWeek labels + Treatwell 3-step guard).
  - i18n: added `portfolio` (`eyebrow`, `title`, `subtitle`, `filtersLabel`, `filters`, `badges`, `lightbox`) to `en.json`/`de.json` (parity via `UI = typeof en`).
  - `src/styles/global.css`: `.card-hover` component utility (translateY lift + 200ms, `prefers-reduced-motion` guarded).
  - `PortfolioGallery.tsx` (`client:visible`): 4 circular Instagram-Highlight filters (`aria-pressed`, stroke-1.75 SVG icons), `md:grid-cols-12` bento closing in 3 complete rows (`4+4+4 / 8+4 / 4+4+4`; wide tile = `set-04`) + mobile `grid-cols-2` stagger, portal lightbox (`role="dialog"`, `aria-modal`, focus trap, ESC, focus restore), Lime "Book this look" (`open-booking-router` + scroll to `#locations`→`#about` fallback) + WhatsApp link.
  - `PortfolioSection.astro`: `id="portfolio"`, `bg-blush text-ink`, `OrganicWave` top `text-brand` + bottom `text-ink`; heading uses `text-brand`/`text-ink` (no `text-muted` on blush); mounts island `client:visible`. Mounted below `<Marquee />` in `index.astro` & `de/index.astro`.
  - `astro check` 0/0/0; `npm run build` → 7 routes, 8 SVGs passthrough. NOTE: React runtime now ships (~208 KB `client.*.js` + `react-dom`) because of the island — expected per 2-island architecture; hydrates only on `client:visible`. Zero hex in `.astro/.tsx/.css`; no white/`text-muted` on `blush`/`accent`.
- **Phase 3 — Block 3.2 (Island #2: BookingRouterModal + LocationsSection): COMPLETED** on branch `feat/booking-router-locations`:
  - i18n: added `locations` + `bookingModal` (EN/DE parity). Neighborhood-first CRO CTAs (`Check Charlottenburg Dates` / `Book in Prenzlauer Berg`; `Termine in Charlottenburg` / `Termin in Prenzlauer Berg`); modal selector cards carry `optionCharlottenburgStudio`/`optionPrenzlauerStudio` (`at/bei …`) + `badgeDirect`/`badgeGuide`.
  - `LocationsSection.astro` (0 KB bundled JS): `#locations` on `bg-canvas`, data-driven over `STUDIO_LOCATIONS` — two `card-hover rounded-3xl border-brand/25 bg-surface` cards (`grid-cols-1 md:grid-cols-2`): neighborhood H3 (`font-sans`), `at/bei {studio}`, badge, 3 service rows with `removalIncluded` transparency, EasyWeek direct `accent` CTA (`ctaCharlottenburg`) vs Unframed `brand` `data-open-booking-guard` CTA (`ctaPrenzlauer`), static Google Maps links, micro-notices. `is:inline` delegated handler uses `event.target instanceof Element ? .closest(...)` so inner `SparkleIcon` SVG clicks still dispatch `open-booking-router` with `{ detail: { locationId } }`.
  - `BookingRouterModal.tsx` (`client:idle`): listens `open-booking-router` (`{ lookTitle?, locationId? }`); `locationId==='prenzlauer-berg'` → guard view, else selector view. `createPortal(document.body)` z-70, `role="dialog"`/`aria-modal`, focus trap + Escape + focus restore + scroll lock; `SM` monogram avatar (`data-photo-slot="booking-guard-avatar"`, Block 3.4 swap); 3 Treatwell step cards; Lime CTA → `prenzlauerBerg.bookingUrl`; back-to-selector; WhatsApp rescue via `buildWhatsAppUrl({ locale, lookTitle })`. All modal `<h2>`/`<h3>` `<32px` use `font-sans`.
  - `PortfolioSection.astro`: bottom `OrganicWave` `text-ink` → `text-canvas` (seamless blush→canvas into LocationsSection). `LocationsSection.astro`: bottom `OrganicWave` `text-ink` (canvas→ink into AboutSolana). Wave flow now: Marquee(brand) → Portfolio(blush, canvas wave) → Locations(canvas, ink wave) → About(ink, canvas wave) → Testimonials → Faq(surface, ink wave) → Footer(ink).
  - Mounted `<LocationsSection />` (between Portfolio & About) + `<BookingRouterModal client:idle locale ui={ui.bookingModal} />` once per landing page in `index.astro` & `de/index.astro`.
  - `astro check` 0/0/0; `npm run build` → 7 routes. Second island `BookingRouterModal.*.js` (~10 KB) ships `client:idle` on landing pages. Zero hex; no white/`text-muted` on light tokens; `motion-reduce:` respected.

## Open Pending Inputs (Tracked)
1. **Real Photography (Solana):** 16-20 macro photos + 2 portraits + § 22 KUG consents (before Phase 4 QA).
2. **Custom Domain (in evaluation):** `PUBLIC_SITE_URL` fallback `https://solanadelmar.example`.
3. **Legal Impressum details:** replace `[PENDING LEGAL DETAILS]` (full name, citable address, email, Steuernummer/USt-IdNr.) before go-live.
4. **Instagram/TikTok handles:** replace placeholder `footer.instagramUrl`/`tiktokUrl` (`https://www.instagram.com/`, `https://www.tiktok.com/`) once confirmed.

## Next Immediate Step
**Phase 3 — Block 3.3 / 3.4:** swap the SVG placeholders and the `SM` monogram for Solana's real macro photos + portraits once § 22 KUG consents arrive (hooks: `hero-portrait`, `hero-macro-biab`/`hero-macro-detail`, `about-polaroid`, portfolio `set-01…08`, `booking-guard-avatar`). Then full visual QA at 375px / high-DPI + a Lighthouse/`astro check` pass before Phase 4 go-live (legal details, domain, CSP).
