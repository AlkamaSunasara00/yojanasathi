"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "../../context/LanguageContext";
import { categories } from "../../lib/i18n";
import { getAllSchemes, searchSchemes, sortSchemes } from "../../lib/schemes";
import SearchBar from "../../components/SearchBar";
import FilterChips from "../../components/FilterChips";
import SchemeCard from "../../components/SchemeCard";
import EmptyState from "../../components/EmptyState";

function SchemesInner() {
  const { t, tc, lang } = useLanguage();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [level, setLevel] = useState("all");

  useEffect(() => {
    const preset = searchParams.get("category");
    setCategory(categories.some(c => c.id === preset) ? preset : "all");
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = searchSchemes(query);
    if (category !== "all") list = list.filter((s) => s.category === category);
    if (level !== "all") list = list.filter((s) => s.level === level);
    return sortSchemes(list);
  }, [query, category, level]);

  const categoryOptions = [
    { value: "all", label: t("filterAll") },
    ...categories.map((c) => ({ value: c.id, label: tc(c.id) })),
  ];
  const levelOptions = [
    { value: "all", label: t("filterAll") },
    { value: "central", label: t("levelCentral") },
    { value: "gujarat", label: t("levelGujarat") },
  ];

  const clearFilters = () => {
    setQuery("");
    setCategory("all");
    setLevel("all");
  };

  return (
    <div className="max-w-shell mx-auto px-4 sm:px-6 py-8">
      <h1 className="font-display font-bold text-4xl sm:text-5xl text-ink">{t("navSchemes")}</h1>
      <p className="text-lg text-ink-soft mt-2">{t("allSchemesSub")}</p>

      <Link href="/compare" className="mt-4 inline-flex min-h-12 items-center border-b-2 border-indigo font-semibold text-indigo">{lang === "gu" ? "યોજનાઓની સરખામણી" : "Compare two schemes"}</Link>

      <div className="mt-6 space-y-4 rounded-card border border-line bg-paper p-4 sm:p-5">
        <SearchBar value={query} onChange={setQuery} />
        <FilterChips options={categoryOptions} value={category} onChange={setCategory} />
        <FilterChips options={levelOptions} value={level} onChange={setLevel} />
      </div>

      <p aria-live="polite" className="text-base font-semibold text-ink mt-6">
        {t("schemesFound")}: {filtered.length} / {getAllSchemes().length}
      </p>

      {filtered.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title={t("noResultsTitle")}
            body={t("noResultsHelp")}
          />
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 inline-flex items-center justify-center min-h-[48px] px-5 rounded-lg border border-line bg-card text-base font-semibold text-ink hover:border-leaf transition-colors duration-150"
          >
            {t("clearFilters")}
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 mt-6">
          {filtered.map((s) => (
            <SchemeCard key={s.id} scheme={s} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SchemesPage() {
  return (
    <Suspense>
      <SchemesInner />
    </Suspense>
  );
}
