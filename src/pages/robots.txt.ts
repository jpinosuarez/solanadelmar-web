import type { APIRoute } from 'astro';

const FALLBACK_SITE = 'https://solanadelmar.example';

/**
 * Dynamic `robots.txt` endpoint. Deriving the sitemap URL from `site`
 * (Astro `site` → `PUBLIC_SITE_URL` in astro.config.mjs) keeps the
 * `Sitemap:` directive in sync automatically once the custom domain is
 * connected, with no manual edits required.
 */
export const GET: APIRoute = ({ site }) => {
  const sitemapUrl = new URL('/sitemap-index.xml', site ?? FALLBACK_SITE).toString();
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
