import en from './en.json';
import de from './de.json';

export const locales = ['en', 'de'] as const;
export type Locale = (typeof locales)[number];

/**
 * Shape of the UI dictionary. English is the canonical source of truth for
 * the dictionary shape; the German dictionary is validated against it via
 * `satisfies` so both locales are guaranteed to expose identical keys.
 */
export type UI = typeof en;

const dictionaries = {
  en,
  de,
} satisfies Record<Locale, UI>;

/**
 * Returns the typed UI dictionary for the given locale.
 */
export function getUI(locale: Locale): UI {
  return dictionaries[locale];
}
