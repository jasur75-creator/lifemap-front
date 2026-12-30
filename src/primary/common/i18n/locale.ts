import type { TreeLocale } from '@/domain/tree/TreeLocale';
const APP_LOCALES = ['en', 'fr', 'es', 'de', 'el', 'uz-Latn', 'uz-Cyrl'] as const;
export type AppLocale = (typeof APP_LOCALES)[number];
const TREE_LOCALES: { [key in AppLocale]: TreeLocale } = {
  en: 'en', fr: 'fr', es: 'es', de: 'de', el: 'el',
  'uz-Latn': 'en', 'uz-Cyrl': 'en',
};
export const DEFAULT_LOCALE: AppLocale = 'en';
function validAppLocale(locale: string): locale is AppLocale {
  return APP_LOCALES.includes(locale as AppLocale);
}
export function resolveTreeLocale(locale: AppLocale): TreeLocale { return TREE_LOCALES[locale]; }
export function getAppLocale(): AppLocale {
  const stored = window.localStorage.getItem('app-language');
  if (stored && validAppLocale(stored)) return stored;
  const browser = navigator.language;
  if (validAppLocale(browser)) return browser;
  const short = browser.substring(0, 2);
  if (validAppLocale(short)) return short;
  return DEFAULT_LOCALE;
}
