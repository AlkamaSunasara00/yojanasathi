"use client";

import { useLanguage } from "../context/LanguageContext";

export default function SearchBar({ value, onChange, placeholder }) {
  const { t } = useLanguage();
  return (
    <label className="block">
      <span className="sr-only">{t("searchPlaceholder")}</span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || t("searchPlaceholder")}
        className="w-full min-h-12 rounded-control border border-line bg-paper px-4 text-base text-ink placeholder:text-ink-soft focus:outline-none focus:border-indigo focus:ring-2 focus:ring-haldi"
      />
    </label>
  );
}
