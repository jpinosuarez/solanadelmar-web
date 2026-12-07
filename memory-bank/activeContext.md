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

## Open Pending Inputs (Tracked)
1. **Real Photography (Solana):** 16-20 macro photos + 2 portraits + § 22 KUG consents (before Phase 4 QA).
2. **Custom Domain (in evaluation):** `PUBLIC_SITE_URL` fallback `https://solanadelmar.example`.
3. **Legal Impressum details:** replace `[PENDING LEGAL DETAILS]` (full name, citable address, email, Steuernummer/USt-IdNr.) before go-live.
4. **Instagram/TikTok handles:** replace placeholder `footer.instagramUrl`/`tiktokUrl` (`https://www.instagram.com/`, `https://www.tiktok.com/`) once confirmed.

## Next Immediate Step
**Phase 3:** re-enable `react()` in `astro.config.mjs`, build `PortfolioGallery.tsx` (`client:visible`) and `BookingRouterModal.tsx` (`client:idle`); wire the `#portfolio` grid, Locations section, and `open-booking-router` CTAs to the router.
