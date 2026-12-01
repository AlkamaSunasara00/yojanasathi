"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { getAllSchemes } from "../../lib/schemes";
import { getSavedIds } from "../../lib/saved";
import SchemeCard from "../../components/SchemeCard";
import EmptyState from "../../components/EmptyState";

export default function SavedPage() {
  const { t, lang } = useLanguage();
  const [savedSchemes, setSavedSchemes] = useState(null);

  useEffect(() => {
    const ids = getSavedIds();
    const all = getAllSchemes();
    setSavedSchemes(all.filter((s) => ids.includes(s.id)));
  }, []);

  if (savedSchemes === null) {
    return (
      <div className="max-w-shell mx-auto px-4 sm:px-6 py-8">
        <p className="text-base text-ink-soft">…</p>
      </div>
    );
  }

  return (
    <div className="max-w-shell mx-auto px-4 sm:px-6 py-8">
      <h1 className="font-display font-bold text-4xl sm:text-5xl text-ink">{t("savedTitle")}</h1>
      <Link href="/planner" className="my-4 inline-flex bg-indigo px-5 py-3 text-white">{lang === "gu" ? "દસ્તાવેજ યોજના અને પ્રિન્ટ પૅક" : "Open document planner and print pack"}</Link>
      {savedSchemes.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title={t("savedEmptyTitle")}
            body={t("savedEmptyHelp")}
            actionLabel={t("browseAll")}
            actionHref="/schemes"
          />
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 mt-6">
          {savedSchemes.map((s) => (
            <SchemeCard key={s.id} scheme={s} />
          ))}
        </div>
      )}
    </div>
  );
}
