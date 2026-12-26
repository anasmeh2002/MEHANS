import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { translations, Language, Translation } from './translations';
import { HOME, Page, alternates } from '../seo/pages';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translation;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'mehans_language';

export function LanguageProvider({ children, page }: { children: ReactNode; page: Page }) {
  // /fr and /ar say which language to show; only "/" follows ?lang= or the saved choice
  const [language, setLanguageState] = useState<Language>(page.lang);

  useEffect(() => {
    if (page.path !== '/') return;
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    const stored = (fromUrl && fromUrl in translations ? fromUrl : localStorage.getItem(STORAGE_KEY)) as Language | null;
    if (stored && translations[stored]) {
      setLanguageState(stored);
    }
  }, [page]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = page.guide ? page.title : translations[language].meta.title;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';

    if (language === 'ar') {
      document.documentElement.classList.add('rtl');
    } else {
      document.documentElement.classList.remove('rtl');
    }
  }, [language, page]);

  const setLanguage = (lang: Language) => {
    localStorage.setItem(STORAGE_KEY, lang);
    if (page.guide) {
      window.location.href = alternates(page).find((p) => p.lang === lang)?.path ?? HOME[lang];
      return;
    }
    setLanguageState(lang);
    window.history.replaceState(null, '', HOME[lang]);
  };

  const value: LanguageContextType = {
    language,
    setLanguage,
    t: translations[language],
    isRTL: language === 'ar',
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
