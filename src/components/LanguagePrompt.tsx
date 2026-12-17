import { useEffect, useState } from 'react';
import { Globe, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  LANG_STORAGE_KEY,
  notifyLanguageChange,
  type AppLanguage,
} from '@/lib/useLanguage';

type LangCode = AppLanguage;

const STORAGE_KEY = LANG_STORAGE_KEY;
const SCRIPT_ID = 'google-translate-script';

declare global {
  interface Window {
    __dsfGoogleTranslateInit?: () => void;
    google?: {
      translate?: {
        TranslateElement?: new (
          options: {
            pageLanguage: string;
            includedLanguages?: string;
            autoDisplay?: boolean;
          },
          elementId: string,
        ) => unknown;
      };
    };
  }
}

function setGoogTransCookie(lang: LangCode) {
  const value = lang === 'mr' ? '/en/mr' : '/en/en';
  document.cookie = `googtrans=${value}; path=/; SameSite=Lax`;
  if (window.location.hostname && window.location.hostname !== 'localhost') {
    document.cookie = `googtrans=${value}; path=/; domain=.${window.location.hostname}; SameSite=Lax`;
  }
}

function triggerGoogleCombo(lang: LangCode): boolean {
  const select = document.querySelector<HTMLSelectElement>('.goog-te-combo');
  if (!select) return false;
  select.value = lang;
  select.dispatchEvent(new Event('change'));
  return true;
}

function loadGoogleTranslate(onReady?: () => void) {
  if (window.google?.translate?.TranslateElement) {
    onReady?.();
    return;
  }

  window.__dsfGoogleTranslateInit = () => {
    const TranslateEl = window.google?.translate?.TranslateElement;
    if (TranslateEl && !document.querySelector('.goog-te-combo')) {
      new TranslateEl(
        {
          pageLanguage: 'en',
          includedLanguages: 'en,mr',
          autoDisplay: false,
        },
        'google_translate_element',
      );
    }
    window.setTimeout(() => {
      onReady?.();
    }, 150);
  };

  if (document.getElementById(SCRIPT_ID)) return;

  const script = document.createElement('script');
  script.id = SCRIPT_ID;
  script.src =
    'https://translate.google.com/translate_a/element.js?cb=__dsfGoogleTranslateInit';
  script.async = true;
  document.body.appendChild(script);
}

export function LanguagePrompt() {
  const [lang, setLang] = useState<LangCode>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'mr' ? 'mr' : 'en';
    } catch {
      return 'en';
    }
  });

  const [promptOpen, setPromptOpen] = useState(false);

  // Always show the top language bar on every visit/refresh, and restore Marathi if previously selected.
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      saved = null;
    }

    if (saved === 'mr') {
      setGoogTransCookie('mr');
      loadGoogleTranslate(() => {
        triggerGoogleCombo('mr');
      });
    }

    const showTimer = window.setTimeout(() => {
      setPromptOpen(true);
    }, 500);
    const hideTimer = window.setTimeout(() => {
      setPromptOpen(false);
    }, 5500);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  const applyLanguage = (nextLang: LangCode) => {
    setLang(nextLang);
    setPromptOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage errors in private browsing
    }
    notifyLanguageChange(nextLang);

    setGoogTransCookie(nextLang);

    if (nextLang === 'mr') {
      if (!triggerGoogleCombo('mr')) {
        loadGoogleTranslate(() => {
          triggerGoogleCombo('mr');
        });
      }
    } else {
      if (!triggerGoogleCombo('en')) {
        // Reload only if Google Translate already modified the DOM without combo access
        if (document.documentElement.classList.contains('translated-ltr')) {
          window.location.reload();
        }
      }
    }
  };

  const handleDismissPrompt = () => {
    setPromptOpen(false);
    try {
      if (!window.localStorage.getItem(STORAGE_KEY)) {
        window.localStorage.setItem(STORAGE_KEY, lang);
      }
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <>
      <div id="google_translate_element" className="hidden" aria-hidden="true" />

      <div
        translate="no"
        className="notranslate pointer-events-none fixed left-3 top-3 z-50 w-[calc(100vw-1.5rem)] max-w-[320px] sm:left-6 sm:top-4"
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <AnimatePresence>
          {promptOpen && (
            <motion.div
              key="lang-top-popover"
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              role="dialog"
              aria-label="Choose website language"
              className="pointer-events-auto rounded-xl border border-[#dcd4c0] bg-[#faf9f5] p-4 shadow-[0_20px_48px_-14px_rgba(13,35,22,0.28)]"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-[13px] font-semibold tracking-tight text-[#142218]">
                  Divyaswapn Foundation
                </p>
                <button
                  type="button"
                  onClick={handleDismissPrompt}
                  aria-label="Close language prompt"
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[#58675c] transition-colors hover:bg-[#142218]/6 hover:text-[#142218] active:scale-[0.985]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-2.5 flex items-center gap-2.5 text-xs text-[#3b4a40]">
                <Globe className="h-4 w-4 shrink-0 text-[#4e7a25]" />
                <span>View this website in Marathi or English</span>
              </div>

              <div className="mt-4 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => applyLanguage('en')}
                  className={`inline-flex min-h-[34px] items-center rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 active:scale-[0.985] ${
                    lang === 'en'
                      ? 'border-[#142218] bg-[#142218] text-[#faf9f5]'
                      : 'border-[#dcd4c0] bg-white text-[#142218] hover:border-[#4e7a25]'
                  }`}
                >
                  English
                </button>

                <button
                  type="button"
                  onClick={() => applyLanguage('mr')}
                  className={`inline-flex min-h-[34px] items-center rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 active:scale-[0.985] ${
                    lang === 'mr'
                      ? 'border-[#142218] bg-[#142218] text-[#faf9f5]'
                      : 'border-[#dcd4c0] bg-white text-[#142218] hover:border-[#4e7a25]'
                  }`}
                >
                  मराठी
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
