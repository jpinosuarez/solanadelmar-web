# System Patterns & Architecture

## Architecture Overview
- Static-first Astro 7 site deployed to Cloudflare Workers Static Assets / Pages (`wrangler.jsonc`).
- Core layout and editorial sections ship 0 KB of client JavaScript.
- Interactive functionality is strictly isolated into 2 React islands:
  1. `PortfolioGallery.tsx` (`client:visible`): Instagram Highlights-style circular category filters (`All`, `BIAB`, `Gellack / Shellac`, `Gel-X Extensions`) + asymmetric Bento/Masonry layout + accessible lightbox showing studio service equivalents + `"Book this look"` trigger.
  2. `BookingRouterModal.tsx` (`client:idle`): Listens to custom browser event (`open-booking-router`) from any static CTA or from the Portfolio lightbox, presenting neighborhood selection, direct EasyWeek exit, 3-step Treatwell Booking Guard, and prefilled WhatsApp rescue link.

## Visual & Component Patterns (Approved Doc 06 Freeze)
- Expressiveness calibrated to 6/10 (Editorial Craft x Refined Y2K Pop).
- Structural 1px borders (`border-brand/20` / `border-ink/15`), `rounded-3xl` card shells, `rounded-2xl` images, and `rounded-full` pill buttons.
- Micro-interactions: `transition-all duration-200 ease-out hover:-translate-y-0.5` without heavy drop shadows or brutalist solid offset shadows.
- Logo: 3-tier adaptive system (4-lobe organic emblem with `✦` for `>=72px`, single-line horizontal wordmark for Navbar, `S + ✦` favicon).
- Hero dual collage, asymmetric Bento/Masonry portfolio, subtle organic SVG curves (`aria-hidden="true"`), and bottom thumb-zone mobile sticky appointment bar (`min 48x48px` targets).

## Data & i18n Patterns
- `src/data/locations.ts`: Single source of truth for studio URLs, service equivalents, and `requiresBookingGuard` flags.
- `src/content.config.ts`: Zod 4 typed collections for `portfolio`, `testimonials`, and `faqs`.
- `src/i18n/en.json` and `src/i18n/de.json`: Strictly typed UI dictionaries.
- `src/lib/whatsapp.ts`: Pure TypeScript builder for `wa.me` URLs using `PUBLIC_WHATSAPP_PHONE`.
- `src/lib/schema-graph.ts`: JSON-LD `@type: "Person"` generator.

## Asset & Domain Placeholders Policy
- Until Solana delivers the 16–20 real macro nail photos and 2 portraits this week, use typed placeholder images/visual cards matching exact production aspect ratios (`3:4` Hero portrait, `4:5` macro/Polaroid, `1:1` detail/avatar, `16:10` wide Bento).
- Until the custom domain is purchased, read site URL from `PUBLIC_SITE_URL` env var with fallback `https://solanadelmar.example`.