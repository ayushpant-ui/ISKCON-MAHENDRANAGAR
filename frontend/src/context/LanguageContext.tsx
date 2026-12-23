"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { Lang, translations, TranslationKey } from "@/lib/translations";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem("iskcon_lang") as Lang | null;
    if (saved === "en" || saved === "np") {
      setLangState(saved);
      document.documentElement.lang = saved === "np" ? "ne" : "en";
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    localStorage.setItem("iskcon_lang", next);
    document.documentElement.lang = next === "np" ? "ne" : "en";
  };

  const t = (key: TranslationKey) => translations[lang][key] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return ctx;
}
