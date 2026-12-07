import { defineConfig, fontProviders } from 'astro/config';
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
  // React integration is intentionally DISABLED during Phase 2 (zero-JS core).
  // Re-enable `react()` in Phase 3 when the two islands (PortfolioGallery,
  // BookingRouterModal) are introduced.
  integrations: [],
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
