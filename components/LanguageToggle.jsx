"use client";

import { useLanguage } from "../context/LanguageContext";

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  return (
    <div
      className="flex items-stretch rounded-control border border-white/40 overflow-hidden"
      role="group"
      aria-label="Language / ભાષા"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`min-h-[48px] px-3 text-sm font-semibold transition-colors duration-150 ${
          lang === "en" ? "bg-white text-indigo" : "bg-transparent text-white"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("gu")}
        aria-pressed={lang === "gu"}
        className={`min-h-[48px] px-3 text-sm font-semibold transition-colors duration-150 ${
          lang === "gu" ? "bg-white text-indigo" : "bg-transparent text-white"
        }`}
      >
        ગુજરાતી
      </button>
    </div>
  );
}
