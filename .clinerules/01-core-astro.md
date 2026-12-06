# Core Astro & Engineering Rules

## Language Standard
- 100% of the codebase must be written in English: file names, folder names, component names, variables, TypeScript types, comments, tests, and documentation.
- User-facing German copy (`de`) is ONLY allowed inside `src/i18n/de.json`, `.de` fields in `src/content/**`, legal pages (`/impressum`, `/datenschutz`), and literal third-party UI labels (e.g., Treatwell `"EXPERTEN WÄHLEN"`, `"Hinzufügen"`).

## Stack & Architecture
- Framework: Astro 7+ on Node.js 22+ with TypeScript `strict` mode (`output: "static"`).
- Styling: Tailwind CSS v4 via `@tailwindcss/vite` (`@theme inline` in `src/styles/global.css`). Do NOT create `tailwind.config.js`.
- Zero-JS Core: Keep layouts, navigation, hero, marquee, about, testimonials, FAQ (`<details>`), footer, `/links`, and legal pages as static `.astro` components shipping 0 KB of client JS.
- React Islands Limit: Use React (`@astrojs/react`) ONLY for:
  1. `src/components/islands/PortfolioGallery.tsx` (hydrate with `client:visible`).
  2. `src/components/islands/BookingRouterModal.tsx` (hydrate with `client:idle`).
- Never use `client:load` below the fold.
- Content Collections: Define schemas using `astro/zod` (Zod 4) in `src/content.config.ts`.
- Images: Always import local images via `astro:assets` (`<Image />`) with explicit aspect ratios to prevent CLS.
- Strict HTML: Astro 7 Rust compiler enforces valid HTML. Close all tags cleanly and avoid malformed nesting.

## Quality Verification
- After completing any task, always run `npx astro check && npm run build` and fix all type or build errors before reporting completion.
- Keep tasks atomic (max 15–20 agent iterations per task). Do not bypass type checks with `any` or `@ts-ignore`.