import type { Locale } from '@/i18n/types';

const dateLocales: Record<Locale, string> = {
  en: 'en-US',
  es: 'es-ES',
  fr: 'fr-FR',
  de: 'de-DE'
};

export function formatDate(date: Date | string, locale: Locale) {
  return new Date(date).toLocaleDateString(dateLocales[locale], {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}
