
'use client';

import { createContext, useContext, useState, ReactNode, useMemo, useCallback } from 'react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import en from '@/locales/en.json';
import ar from '@/locales/ar.json';

type Locale = 'en' | 'ar';

type Translations = {
    [key: string]: any;
}

const translations: { [key in Locale]: Translations } = { en, ar };

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, values?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useLocalStorage<Locale>('locale', 'en');

  const t = useCallback((key: string, values?: Record<string, string | number>): string => {
    const keys = key.split('.');
    
    const findTranslation = (localeToTry: Locale) => {
        let result: any = translations[localeToTry];
        for (const k of keys) {
            result = result?.[k];
            if (result === undefined) return null;
        }
        return result;
    }

    let translation = findTranslation(locale) ?? findTranslation('en') ?? key;

    if (values) {
        Object.keys(values).forEach(valueKey => {
            const regex = new RegExp(`{${valueKey}}`, 'g');
            translation = translation.replace(regex, String(values[valueKey]));
        });
    }

    return translation;
  }, [locale]);
  
  const value = useMemo(() => ({
    locale,
    setLocale,
    t,
  }), [locale, setLocale, t]);


  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

export function useTranslation() {
    const { t } = useLanguage();
    return { t };
}
