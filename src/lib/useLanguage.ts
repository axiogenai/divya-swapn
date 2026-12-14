import { useEffect, useState } from 'react';

export type AppLanguage = 'en' | 'mr';

export const LANG_STORAGE_KEY = 'dsf_lang_choice';
export const LANG_CHANGE_EVENT = 'dsf-lang-change';

export function getStoredLanguage(): AppLanguage {
  try {
    return window.localStorage.getItem(LANG_STORAGE_KEY) === 'mr' ? 'mr' : 'en';
  } catch {
    return 'en';
  }
}

export function notifyLanguageChange(lang: AppLanguage) {
  window.dispatchEvent(new CustomEvent<AppLanguage>(LANG_CHANGE_EVENT, { detail: lang }));
}

export function useLanguage(): AppLanguage {
  const [lang, setLang] = useState<AppLanguage>(() => getStoredLanguage());

  useEffect(() => {
    const handler = (e: Event) => {
      const next = (e as CustomEvent<AppLanguage>).detail;
      if (next === 'en' || next === 'mr') {
        setLang(next);
      } else {
        setLang(getStoredLanguage());
      }
    };
    window.addEventListener(LANG_CHANGE_EVENT, handler);
    return () => window.removeEventListener(LANG_CHANGE_EVENT, handler);
  }, []);

  return lang;
}
