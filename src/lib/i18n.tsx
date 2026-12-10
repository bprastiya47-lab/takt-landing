import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { id } from '../i18n/id';
import { en } from '../i18n/en';
import type { Dictionary, Locale } from '../i18n/types';

interface I18nContextValue {
  locale: Locale;
  t: Dictionary;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

const STORAGE_KEY = 'refourx_locale';
const LEGACY_STORAGE_KEYS = ['klyx_locale', 'takt_locale'];

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'id';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') return saved;

    for (const legacyKey of LEGACY_STORAGE_KEYS) {
      const legacySaved = window.localStorage.getItem(legacyKey);
      if (legacySaved === 'id' || legacySaved === 'en') {
        window.localStorage.setItem(STORAGE_KEY, legacySaved);
        return legacySaved;
      }
    }
  } catch {
    // ignore storage errors
  }
  return 'id';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
  };

  const toggleLocale = () => {
    setLocale(locale === 'id' ? 'en' : 'id');
  };

  const t = locale === 'id' ? id : en;

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t.meta.description);
  }, [locale, t]);

  const value = useMemo(
    () => ({ locale, t, setLocale, toggleLocale }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [locale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
