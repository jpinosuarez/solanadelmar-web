import { defineConfig, fontProviders } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

function resolveSiteUrl(rawUrl) {
  const fallback = 'https://solanadelmar.example';
  const trimmed = rawUrl?.trim();
  if (!trimmed) return fallback;
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    return new URL(withProtocol).toString();
  } catch {
    return fallback;
  }
}

export default defineConfig({
  // Temporary site URL; replace once final production domain is acquired and configured
  site: resolveSiteUrl(process.env.PUBLIC_SITE_URL),
  output: 'static',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
    routing: {
      prefixDefaultLocale: false
    }
  },
  // React is enabled in Phase 3 strictly for the two islands:
  // PortfolioGallery (client:visible) and BookingRouterModal (client:idle).
  // All other sections remain static and ship zero client JS.
  // Sitemap emits sitemap-index.xml (+ sitemap-0.xml) with bilingual
  // hreflang alternates; the client error page (404) is excluded.
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          de: 'de',
        },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()]
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Bricolage Grotesque',
      weights: [700, 800],
      cssVariable: '--font-bricolage-grotesque'
    },
    {
      provider: fontProviders.google(),
      name: 'Manrope',
      weights: [400, 500, 600],
      cssVariable: '--font-manrope'
    }
  ]
});
