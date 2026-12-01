"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { strings } from "../lib/i18n";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("en");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("yojanasathi-lang-v1");
      if (saved === "gu" || saved === "en") setLangState(saved);
    } catch (e) {
      // storage unavailable — keep default English
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem("yojanasathi-lang-v1", lang);
    } catch (e) {
      // ignore
    }
  }, [lang, ready]);

  const setLang = (next) => {
    if (next === "en" || next === "gu") setLangState(next);
  };

  const t = (key) => {
    const value = strings[lang] && strings[lang][key];
    if (value !== undefined) return value;
    return strings.en[key] !== undefined ? strings.en[key] : key;
  };

  const tc = (categoryId) => {
    const cats = strings[lang].categories || {};
    return cats[categoryId] || strings.en.categories[categoryId] || categoryId;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, tc }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
