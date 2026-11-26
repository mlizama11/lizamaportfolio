import { Locale, Translations } from '../types';
import { de } from './de';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';

export const translations: Record<Locale, Translations> = {
  en,
  es,
  fr,
  de
};

export { de, en, es, fr };
