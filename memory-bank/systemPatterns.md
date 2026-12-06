# System Patterns & Architecture

## Architecture Overview
- Static-first Astro 7 site deployed to Cloudflare Pages (commercial free tier).
- Core layout and 7 editorial sections ship 0 KB of client JavaScript.
- Interactive functionality is strictly isolated into 2 React islands:
  1. `PortfolioGallery.tsx` (`client:visible`): Instagram Highlights-style circular category filters (`All`, `BIAB`, `Gellack / Shellac`, `Gel-X Extensions`) + accessible lightbox showing studio service equivalents + `"Book this look"` trigger.
  2. `BookingRouterModal.tsx` (`client:idle`): Listens to custom browser event (`open-booking-router`) from any static CTA or from the Portfolio lightbox, presenting neighborhood selection, direct EasyWeek exit, 3-step Treatwell Booking Guard, and prefilled WhatsApp rescue link.

## Data & i18n Patterns
- `src/data/locations.ts`: Single source of truth for studio URLs, service equivalents, and `requiresBookingGuard` flags.
- `src/content.config.ts`: Zod 4 typed collections for `portfolio`, `testimonials`, and `faqs`.
- `src/i18n/en.json` and `src/i18n/de.json`: Strictly typed UI dictionaries.
- `src/lib/whatsapp.ts`: Pure TypeScript builder for `wa.me` URLs using `PUBLIC_WHATSAPP_PHONE`.
- `src/lib/schema-graph.ts`: JSON-LD `@type: "Person"` generator.

## Asset & Domain Placeholders Policy
- Until Solana delivers the 16–20 real macro nail photos and 2 portraits this week, use typed placeholder images in `src/assets/images/placeholders/` matching exact production aspect ratios (4:5 portfolio, 3:4 portrait, 1:1 avatar).
- Until the custom domain is purchased, read site URL from `PUBLIC_SITE_URL` env var with fallback `https://solanadelmar.example`.