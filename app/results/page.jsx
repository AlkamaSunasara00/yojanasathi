"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "../../context/LanguageContext";
import { checkAllSchemes } from "../../lib/eligibility";
import { getAllSchemes } from "../../lib/schemes";
import SchemeCard from "../../components/SchemeCard";
import EligibilityBadge from "../../components/EligibilityBadge";
import DisclaimerStrip from "../../components/DisclaimerStrip";
import EmptyState from "../../components/EmptyState";

const ANSWERS_KEY = "yojanasathi-answers-v1";

export default function ResultsPage() {
  const { t, lang } = useLanguage();
  const [answers, setAnswers] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(ANSWERS_KEY);
      if (raw) setAnswers(JSON.parse(raw));
    } catch (e) {
      // no answers stored
    }
    setLoaded(true);
  }, []);

  if (!loaded) {
    return (
      <div className="max-w-shell mx-auto px-4 sm:px-6 py-8">
        <p className="text-base text-ink-soft">…</p>
      </div>
    );
  }

  if (!answers) {
    return (
      <div className="max-w-shell mx-auto px-4 sm:px-6 py-8">
        <EmptyState
          title={t("resultsTitle")}
          body={t("checkAgain")}
          actionLabel={t("heroCta")}
          actionHref="/check"
        />
      </div>
    );
  }

  const { likely, check, not } = checkAllSchemes(getAllSchemes(), answers);

  const renderGroup = (list, status) => {
    if (list.length === 0) return null;
    return (
      <section className="mt-10">
        <div className="flex items-center gap-3 flex-wrap">
          <h2 className="font-display font-semibold text-2xl text-ink">
            {status === "likely" ? t("likelyEligible") : status === "check" ? t("checkDocuments") : t("notEligible")}
          </h2>
          <EligibilityBadge status={status} />
          <span className="text-base text-ink-soft">
            {list.length} {lang === "gu" ? "યોજનાઓ" : "schemes"}
          </span>
        </div>
        <div className="results-list grid gap-4 mt-5">
          {list.map((r) => {
            const reason = lang === "gu" ? r.reasonGu : r.reasonEn;
            const reasonLabel =
              status === "likely" ? t("whyMatched") : status === "check" ? t("checkNoteLabel") : t("whyNotMatched");
            return (
              <div key={r.scheme.id}>
                <SchemeCard scheme={r.scheme} status={status} />
                {reason ? (
                  <p className="text-base text-ink-soft mt-3 px-1">
                    <span className="font-semibold text-ink">{reasonLabel}: </span>
                    {reason}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  return (
    <div className="max-w-shell mx-auto px-4 sm:px-6 py-8">
      <h1 className="font-display font-bold text-4xl sm:text-5xl text-ink">{t("resultsTitle")}</h1>
      <p className="text-lg text-ink-soft mt-2">{t("resultsSub")}</p>

      <div aria-live="polite" className="grid grid-cols-1 sm:grid-cols-3 mt-5 overflow-hidden rounded-card border border-line bg-paper">
        <span className="inline-flex items-center justify-between gap-3 border-b border-line px-4 py-3 text-base font-semibold text-ok-text sm:border-b-0 sm:border-r">
          {t("likelyEligible")}: {likely.length}
        </span>
        <span className="inline-flex items-center justify-between gap-3 border-b border-line px-4 py-3 text-base font-semibold text-warn-text sm:border-b-0 sm:border-r">
          {t("checkDocuments")}: {check.length}
        </span>
        <span className="inline-flex items-center justify-between gap-3 px-4 py-3 text-base font-semibold text-no-text">
          {t("notEligible")}: {not.length}
        </span>
      </div>

      <div className="mt-6">
        <DisclaimerStrip />
      </div>

      {renderGroup(likely, "likely")}
      {renderGroup(check, "check")}

      <details className="mt-10">
        <summary className="cursor-pointer min-h-[48px] inline-flex items-center gap-2 text-base font-semibold text-ink">
          {t("notEligible")} ({not.length})
        </summary>
        {renderGroup(not, "not")}
      </details>

      <div className="flex flex-wrap gap-3 mt-10">
        <Link
          href="/check"
          className="inline-flex items-center justify-center min-h-[48px] px-5 rounded-lg bg-leaf text-card text-base font-semibold hover:bg-leaf-dark transition-colors duration-150"
        >
          {t("changeAnswers")}
        </Link>
        <Link
          href="/schemes"
          className="inline-flex items-center justify-center min-h-[48px] px-5 rounded-lg border border-line bg-card text-base font-semibold text-ink hover:border-leaf transition-colors duration-150"
        >
          {t("browseAll")}
        </Link>
      </div>
    </div>
  );
}
