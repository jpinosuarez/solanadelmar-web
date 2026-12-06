# Project Progress

## Completed
- [x] Business model defined (Freelance Berlin Nail Artist across 2 studios, variable days).
- [x] Bilingual strategy defined (`/` EN default + `/de/` DE + cookie-free first-visit browser detection).
- [x] Signature services defined (`BIAB`, `Gellack / Shellac`, `Nagelmodellage / Gel-X Extensions`).
- [x] Real platform flows audited (EasyWeek direct link vs. Treatwell 3-step `EXPERTEN WÄHLEN -> Nail Artist -> Solana`).
- [x] Official EN/DE copy, service equivalence table, bio, 5 FAQs, and 6 curated real reviews finalized.
- [x] Visual system finalized: 10 OKLCH WCAG AA/AAA tokens + `Bricolage Grotesque` & `Manrope`.
- [x] AI governance & GitHub version control protocol defined.

## In Progress / Next Up
- [x] Phase 1 — Block 1.1: Git repo (branch `chore/astro-setup`), Astro 7, TS strict, Tailwind v4, React integrated, i18n EN/DE configured.
- [x] Phase 1 — Block 1.2 (fonts + tokens): Astro Fonts API self-hosting (`<Font preload>`) and `global.css` OKLCH tokens verified building. [ ] CSP still pending.
- [x] Phase 1 — Block 1.3: `.clinerules/` and `memory-bank/` added.
- [ ] Phase 1 — Block 1.4: `locations.ts`, `whatsapp.ts`, Zod schemas, testimonials/FAQs JSON present; [ ] Cloudflare Pages connection pending.
- [x] i18n scaffold: typed `en.json`/`de.json`/`ui.ts` + zero-JS smoke routes `/` and `/de/` (fonts, OKLCH contrast, canonical/hreflang). `npx astro check` 0/0/0, `npm run build` OK.
- [ ] Next: cookie-free first-visit locale detection, then Phase 2 0 KB JS editorial core sections.
- [ ] Phase 3: Build `PortfolioGallery.tsx` and `BookingRouterModal.tsx` React islands.