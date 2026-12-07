import type { Locale } from '../i18n/ui';
import { STUDIO_LOCATIONS } from '../data/locations';

/**
 * Localized text record, mirroring the `faqs` content collection shape so the
 * FAQPage JSON-LD reuses the exact same copy rendered by `<FaqSection>`.
 */
export interface SchemaLocalizedText {
  en: string;
  de: string;
}

export interface SchemaFaqSource {
  question: SchemaLocalizedText;
  answer: SchemaLocalizedText;
}

export interface BuildPersonSchemaGraphOptions {
  locale: Locale;
  /** Absolute site origin, e.g. `https://solanadelmar.example` (trailing slash optional). */
  siteUrl: string;
  /** Localized FAQ entries; when empty the FAQPage node is omitted. */
  faqs: readonly SchemaFaqSource[];
}

export type JsonLdGraphNode = Record<string, unknown>;

export interface JsonLdGraph {
  '@context': 'https://schema.org';
  '@graph': JsonLdGraphNode[];
}

/** Languages in which Solana can serve clients. */
const KNOWS_LANGUAGE: readonly string[] = ['en', 'de'];

/** Signature services (matches the visible service copy across the site). */
const KNOWS_ABOUT: readonly string[] = [
  'Russian Manicure',
  'Combined Manicure',
  'BIAB',
  'Builder in a Bottle',
  'Gellack',
  'Shellac',
  'Gel-X Extensions',
  'Nail Art',
];

/** Verified public social profiles (Instagram only; no short-form video platform). */
const SAME_AS: readonly string[] = ['https://www.instagram.com/solana.delmar/'];

function trimTrailingSlash(url: string): string {
  return url.replace(/\/+$/, '');
}

/**
 * Builds a Schema.org `@graph` describing the freelance nail artist as a
 * `Person` (never a standalone `NailSalon`), the bilingual `WebSite`, and —
 * on landing pages only (when `faqs` is non-empty) — a `FAQPage` whose
 * questions and answers match the visible `<FaqSection>` copy 1:1.
 *
 * Partner studios are modelled strictly as `NailSalon` `workLocation` places
 * with name + postal address only (no ownership-claiming fields such as
 * url / telephone / sameAs / aggregateRating), per the German privacy and
 * multi-studio anti-leakage rules.
 */
export function buildPersonSchemaGraph({
  locale,
  siteUrl,
  faqs,
}: BuildPersonSchemaGraphOptions): JsonLdGraph {
  const origin = trimTrailingSlash(siteUrl);
  const personId = `${origin}/#person`;
  const websiteId = `${origin}/#website`;

  const workLocation = STUDIO_LOCATIONS.map((studio) => ({
    '@type': 'NailSalon',
    name: studio.studioName,
    address: {
      '@type': 'PostalAddress',
      addressLocality: studio.neighborhood,
      addressRegion: 'Berlin',
      addressCountry: 'DE',
    },
  }));

  const graph: JsonLdGraphNode[] = [
    {
      '@type': 'Person',
      '@id': personId,
      name: 'Solana del Mar',
      jobTitle: 'Nail Artist',
      url: origin,
      knowsLanguage: [...KNOWS_LANGUAGE],
      knowsAbout: [...KNOWS_ABOUT],
      sameAs: [...SAME_AS],
      areaServed: {
        '@type': 'City',
        name: 'Berlin',
      },
      workLocation,
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: origin,
      name: 'Solana del Mar',
      inLanguage: ['en', 'de'],
      publisher: {
        '@id': personId,
      },
    },
  ];

  if (faqs.length > 0) {
    const localeRoot = locale === 'en' ? `${origin}/` : `${origin}/de/`;
    graph.push({
      '@type': 'FAQPage',
      '@id': `${localeRoot}#faq`,
      inLanguage: locale,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question[locale],
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer[locale],
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
