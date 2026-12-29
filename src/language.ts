import { reactive } from 'vue';
import { translations } from './i18n';

export type Language = keyof typeof translations;

const languages: Language[] = [
  'uzLatn',
  'uzCyrl',
  'en',
  'fr'
];

function initialLanguage(): Language {
  try {
    const saved = localStorage.getItem('lifemap-language');

    if (languages.includes(saved as Language)) {
      return saved as Language;
    }
  } catch {
    // Brauzer saqlash imkoniyatini cheklagan bo‘lishi mumkin.
  }

  return 'uzLatn';
}

export const languageState = reactive({
  current: initialLanguage()
});

export function setLanguage(language: Language): void {
  if (!languages.includes(language)) return;

  languageState.current = language;

  try {
    localStorage.setItem('lifemap-language', language);
  } catch {
    // Til joriy sessiyada ishlashda davom etadi.
  }

  document.documentElement.lang = {
    uzLatn: 'uz-Latn',
    uzCyrl: 'uz-Cyrl',
    en: 'en',
    fr: 'fr'
  }[language];
}

export function translate(
  key: keyof typeof translations.en
): string {
  return translations[languageState.current][key];
}
