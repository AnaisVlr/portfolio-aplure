import { fr, type Dictionary } from './fr';

export const locales = ['fr'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'fr';

const dictionaries: Record<Locale, Dictionary> = { fr };

export function t(locale: Locale): Dictionary {
  return dictionaries[locale];
}
