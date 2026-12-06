# Tech Context & Tooling

## Core Dependencies
- Runtime: Node.js 22+
- Framework: Astro 7+ (`output: "static"`)
- Language: TypeScript (`strict: true`)
- Styling: Tailwind CSS v4 (`@tailwindcss/vite`) with OKLCH tokens in `src/styles/global.css`
- Islands: `@astrojs/react` + React 19
- Fonts: Astro Fonts API (`Bricolage Grotesque` 700/800 + `Manrope` 400/500/600, self-hosted)
- Deployment: Cloudflare Pages (GitHub integration with per-branch preview URLs)

## Environment Variables (`.env.example`)
- `PUBLIC_SITE_URL=https://solanadelmar.example`
- `PUBLIC_WHATSAPP_PHONE=4900000000000` (international format without `+` or leading zeros)

## Quality Commands
- Type & Astro validation: `npx astro check`
- Production build: `npm run build`
- Background dev server (AI-safe): `npx astro dev --background`