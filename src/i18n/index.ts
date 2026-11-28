import { en } from './en';
import { fr, type Dictionary } from './fr';

export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'fr';

const dictionaries: Record<Locale, Dictionary> = { fr, en };

export function t(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Préfixe une route avec la langue (le français, langue par défaut, n'a pas de préfixe). */
export function localizePath(path: string, locale: Locale): string {
  const clean = path.replace(/^\/(en)(\/|$)/, '/');
  return locale === defaultLocale ? clean : `/${locale}${clean}`;
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'fr' ? 'en' : 'fr';
}
