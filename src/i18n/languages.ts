export const languages = {
  pt: 'Português',
  en: 'English',
  es: 'Español',
} as const;

export const defaultLang = 'pt' as const;

export type Lang = keyof typeof languages;
