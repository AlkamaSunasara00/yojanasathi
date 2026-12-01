"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "../../context/LanguageContext";
import { categories } from "../../lib/i18n";
import { getAllSchemes, guidedSearches, searchSchemes, sortSchemes } from "../../lib/schemes";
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
      <header className="border-l-4 border-haldi bg-indigo-deep px-5 py-6 sm:px-8 sm:py-9 text-white">
      <h1 className="font-display font-bold text-4xl sm:text-5xl">{t("navSchemes")}</h1>
      <p className="text-lg text-white/85 mt-2">{t("allSchemesSub").replace("{count}", String(getAllSchemes().length))}</p>

      <Link href="/compare" className="mt-4 inline-flex min-h-12 items-center border-b-2 border-haldi font-semibold text-white">{lang === "gu" ? "યોજનાઓની સરખામણી" : "Compare two schemes"}</Link>
      </header>

      <div className="mt-6 space-y-4 rounded-card border border-line bg-paper p-4 sm:p-5">
        <SearchBar value={query} onChange={setQuery} />
        <div className="flex flex-wrap gap-2" aria-label={lang === "gu" ? "જરૂરિયાત મુજબ શોધ" : "Search by need"}>{guidedSearches.map(g => <button key={g.en} onClick={() => { setQuery(g[lang]); setCategory("all"); setLevel("all"); }} className="border-b border-indigo px-2 py-2 text-indigo">{g[lang]}</button>)}</div>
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
        <div className="mt-6 space-y-10">
          {categories.map(({ id }) => {
            const matches = filtered.filter(scheme => scheme.category === id);
            if (!matches.length) return null;
            return (
              <section key={id} aria-labelledby={`group-${id}`}>
                <div className="mb-4 flex items-baseline justify-between gap-3 border-b-2 border-indigo pb-2">
                  <h2 id={`group-${id}`} className="font-display text-2xl font-semibold text-indigo">{tc(id)}</h2>
                  <span className="text-sm text-ink-soft">{matches.length} {t("schemesCount")}</span>
                </div>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {matches.map(scheme => <SchemeCard key={scheme.id} scheme={scheme} />)}
                </div>
              </section>
            );
          })}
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
