# Bilingual i18n (EN/DE), SEO & German Privacy Compliance

## Internationalization (EN & DE)
- Default canonical locale at `/`: English (`en`). German locale at `/de/`.
- First-visit locale detection on `/`: Lightweight inline script checks `navigator.language` and redirects to `/de/` ONLY when the browser language starts with `de` AND the user has not manually switched languages via `sessionStorage` flag (zero cookies).
- Every page must emit accurate `<html lang="en|de">`, canonical URL, and bidirectional `hreflang` links (`en`, `de`, `x-default`).

## Multi-Studio Conversion Rules (Anti-Leakage)
- Never hardcode fixed weekly studio days; availability is variable week by week and checked live.
- Single source of truth for studio URLs and booking instructions: `src/data/locations.ts`.
- Charlottenburg (Bravas Nails / EasyWeek): Direct personal specialist link to Solana.
- Prenzlauer Berg (Unframed / Treatwell): MUST trigger the 3-step Booking Guard before opening Treatwell:
  1. Choose service in German (e.g., `mit BIAB/Builder Gel` or `mit Gellack`).
  2. In `"EXPERTEN WÄHLEN"` modal, pick `"Nail Artist"` (NOT `"Senior Nail Artist"`) and tap `"Hinzufügen"`.
  3. Pick `"Solana"` by name.
- Always display a brief external-provider notice on outbound booking and WhatsApp links.

## German Privacy (Zero-Cookie Architecture — DSGVO / § 25 TDDDG / § 5 DDG)
- Zero non-essential cookies, zero Google Analytics, zero Meta Pixel, zero third-party Google Maps iframes without user click.
- Use static location cards with external Google Maps links instead of embedded map iframes.
- Footer must link directly to `/impressum` and `/datenschutz` within 2 clicks on all pages.
- Use Schema.org `@type: "Person"` (NOT standalone `NailSalon`) representing freelance nail artist Solana del Mar working in Berlin (Prenzlauer Berg & Charlottenburg).