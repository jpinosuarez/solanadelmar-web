import { defineConfig, fontProviders } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Temporary site URL; replace once final production domain is acquired and configured
  site: process.env.PUBLIC_SITE_URL ?? 'https://solanadelmar.example',
  output: 'static',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
    routing: {
      prefixDefaultLocale: false
    }
  },
  integrations: [
    react()
  ],
  vite: {
    plugins: [
      tailwindcss()
    ]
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