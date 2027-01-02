import React, { createContext, useContext, useEffect, useState } from 'react';
import { UI_LANGUAGES, UI_TRANSLATIONS, type UILangCode, type UILangMeta, type UIStrings } from '../lib/i18n';

const STORAGE_KEY = 'noor_ui_lang_v1';

interface LanguageContextValue {
  lang: UILangCode;
  meta: UILangMeta;
  t: UIStrings;
  setLang: (code: UILangCode) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLang(): UILangCode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY) as UILangCode | null;
    if (saved && saved in UI_TRANSLATIONS) return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<UILangCode>(() =>
    typeof window !== 'undefined' ? getInitialLang() : 'en'
  );

  const meta = UI_LANGUAGES.find((l) => l.code === lang) ?? UI_LANGUAGES[0];

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (code: UILangCode) => {
    if (code in UI_TRANSLATIONS) {
      setLangState(code);
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, meta, t: UI_TRANSLATIONS[lang], setLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      lang: 'en',
      meta: UI_LANGUAGES[0],
      t: UI_TRANSLATIONS.en,
      setLang: () => {},
    };
  }
  return ctx;
}
