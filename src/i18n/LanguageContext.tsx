'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore
} from 'react';

import { defaultLocale, isSupportedLocale, locales } from './locales';
import { translations } from './translations';
import { Locale, LocaleInfo, Translations } from './types';

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Translations;
  currentLocaleInfo: LocaleInfo;
  availableLocales: Record<Locale, LocaleInfo>;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

const STORAGE_KEY = 'preferred-locale';

let currentLocale: Locale = defaultLocale;
let isInitialized = false;
const listeners = new Set<() => void>();

function getLocaleFromEnvironment(): Locale {
  if (typeof window === 'undefined') return defaultLocale;
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');
    if (urlLang && isSupportedLocale(urlLang)) {
      return urlLang;
    }

    const storedLang = localStorage.getItem(STORAGE_KEY);
    if (storedLang && isSupportedLocale(storedLang)) {
      return storedLang;
    }

    const browserLang = navigator.language?.split('-')[0];
    if (browserLang && isSupportedLocale(browserLang)) {
      return browserLang;
    }
  } catch {
    // Ignore restricted access
  }
  return defaultLocale;
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getSnapshot(): Locale {
  if (!isInitialized && typeof window !== 'undefined') {
    currentLocale = getLocaleFromEnvironment();
    document.documentElement.lang = currentLocale;
    isInitialized = true;
  }
  return currentLocale;
}

function getServerSnapshot(): Locale {
  return defaultLocale;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const setLocale = useCallback((newLocale: Locale) => {
    if (newLocale === currentLocale) return;
    currentLocale = newLocale;
    try {
      localStorage.setItem(STORAGE_KEY, newLocale);
      document.documentElement.lang = newLocale;

      const url = new URL(window.location.href);
      url.searchParams.set('lang', newLocale);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore storage errors in restricted contexts
    }
    listeners.forEach((listener) => listener());
  }, []);

  const currentLocaleInfo = useMemo(() => locales[locale], [locale]);
  const t = useMemo(() => translations[locale], [locale]);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t,
      currentLocaleInfo,
      availableLocales: locales
    }),
    [locale, setLocale, t, currentLocaleInfo]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (!context) {
    return {
      locale: defaultLocale,
      setLocale: () => {},
      t: translations[defaultLocale],
      currentLocaleInfo: locales[defaultLocale],
      availableLocales: locales
    };
  }
  return context;
}
