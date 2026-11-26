import { Locale, LocaleInfo } from './types';

export const locales: Record<Locale, LocaleInfo> = {
  en: { code: 'en', label: 'English', shortLabel: 'EN' },
  es: { code: 'es', label: 'Español', shortLabel: 'ES' },
  fr: { code: 'fr', label: 'Français', shortLabel: 'FR' },
  de: { code: 'de', label: 'Deutsch', shortLabel: 'DE' }
};

export const localeList: LocaleInfo[] = Object.values(locales);

export const defaultLocale: Locale = 'en';

export const isSupportedLocale = (val: string): val is Locale => {
  return ['en', 'es', 'fr', 'de'].includes(val);
};
