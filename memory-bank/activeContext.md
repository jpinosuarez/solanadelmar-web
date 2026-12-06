# Active Context

## Current Phase
- **Phase 0 (Definitions):** Completed. Typography (`Bricolage Grotesque` + `Manrope`), service mapping, bio, FAQs, and 6 curated real reviews are finalized.
- **Phase 1 — Blocks 1.1–1.3:** Completed. Astro 7 + TS strict + Tailwind v4 (`@theme inline` 10 OKLCH tokens) + React integration + Astro Fonts API (Bricolage 700/800, Manrope 400/500/600, self-hosted). `.clinerules/` and `memory-bank/` in repo on branch `chore/astro-setup`.
- **Bilingual i18n scaffold:** `src/i18n/en.json`, `src/i18n/de.json`, and typed `src/i18n/ui.ts` (single source of truth for `Locale`; `locations.ts` + `whatsapp.ts` now import `Locale` from it). Minimal zero-JS smoke routes at `/` and `/de/` render self-hosted fonts + OKLCH contrast tokens (`npx astro check` 0/0/0, `npm run build` OK, 0 `<script>` in output).

## Open Pending Inputs (Tracked, Non-Blocking for Phases 1–3)
1. **Real Photography (Assigned to Solana this week):** 16–20 macro nail photos + 2 portraits + § 22 KUG consents. Blocked before Phase 4 QA.
2. **Custom Domain (In evaluation this week):** Use `PUBLIC_SITE_URL` fallback `https://solanadelmar.example`.
3. **Wordmark SVG & Legal Impressum Details:** Pending before Phase 4 Go-Live.

## Next Immediate Step
Add the cookie-free first-visit locale detection (inline script on `/`, `navigator.language` startsWith `de` + `sessionStorage` opt-out flag) into the layout, then replace the SmokeTest routes with the Phase 2 0 KB-JS editorial core (hero, marquee, about, testimonials, FAQ, footer). Remaining Block 1.2 items: Content-Security-Policy headers in `astro.config.mjs` / Cloudflare config.