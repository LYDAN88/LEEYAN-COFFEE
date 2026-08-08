"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { content, type Content, type Lang } from "@/lib/content";

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: Content;
}

const LangContext = createContext<LangContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // English is the default (rendered in the static HTML for international SEO)
  const [lang, setLangState] = useState<Lang>("en");

  // Restore saved preference after mount (does not affect the SSG HTML)
  useEffect(() => {
    const saved = (typeof window !== "undefined" && window.localStorage.getItem("leeyan-lang")) as Lang | null;
    if (saved === "en" || saved === "vi") setLangState(saved);
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("leeyan-lang", l);
      document.documentElement.lang = l;
    }
  }, []);

  const toggle = useCallback(() => setLang(lang === "en" ? "vi" : "en"), [lang, setLang]);

  return (
    <LangContext.Provider value={{ lang, setLang, toggle, t: content[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
