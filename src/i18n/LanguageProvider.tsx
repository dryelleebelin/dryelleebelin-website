import { useCallback, useLayoutEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  DEFAULT_LANG,
  LANG_STORAGE_KEY,
  SUPPORTED_LANGS,
  type Lang,
  type Localized,
} from "./types";
import { LanguageContext } from "./useLanguage";

/** O armazenamento pode estar bloqueado (navegação privada, cookies desligados). */
function readStoredLang(): string | null {
  try {
    return window.localStorage.getItem(LANG_STORAGE_KEY);
  } catch {
    return null;
  }
}

function readInitialLang(): Lang {
  const stored = readStoredLang();
  if (stored && SUPPORTED_LANGS.includes(stored as Lang)) {
    return stored as Lang;
  }

  const browser = window.navigator.language?.slice(0, 2).toLowerCase();
  if (browser === "en") return "en";
  return DEFAULT_LANG;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang);

  useLayoutEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Sem armazenamento, a escolha vale só para esta visita.
    }
  }, []);

  const value = useMemo(
    () => ({ lang, setLang, t: <T,>(text: Localized<T>) => text[lang] }),
    [lang, setLang]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
