"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "../../context/LanguageContext";
import { displayAnswer } from "../../lib/answerLabels";
import { checkAllSchemes, checkScheme, explainRules } from "../../lib/eligibility";
import { getAllSchemes } from "../../lib/schemes";
import SchemeCard from "../../components/SchemeCard";
import EligibilityBadge from "../../components/EligibilityBadge";
import DisclaimerStrip from "../../components/DisclaimerStrip";
import EmptyState from "../../components/EmptyState";

const ANSWERS_KEY = "yojanasathi-answers-v1";

export default function ResultsPage() {
  const { t, lang } = useLanguage();
  const [answers, setAnswers] = useState(null);
  const [previous, setPrevious] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(ANSWERS_KEY);
      if (raw) setAnswers(JSON.parse(raw));
      setPrevious(JSON.parse(sessionStorage.getItem("yojanasathi-previous-answers")));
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

  const gu = lang === "gu";
  const statusText = value => t({likely:"likelyEligible",check:"checkDocuments",not:"notEligible"}[value]);
  const changes = previous ? [...likely,...check,...not].map(r => ({ ...r, before: checkScheme(r.scheme,previous).status })).filter(r => r.before !== r.status) : [];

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
                <details className="mt-3 border-l-2 border-indigo pl-4">
                  <summary className="cursor-pointer font-semibold">{gu ? "આ પરિણામ કેમ?" : "Why this result?"}</summary>
                  <ul className="my-2 space-y-2">{explainRules(r.scheme, answers).map(({rule, result, fields}, i) => <li key={i}>
                    <strong>{result === true ? (gu ? "મેળ" : "Met") : result === false ? (gu ? "મેળ નથી" : "Unmet") : (gu ? "તપાસો" : "Unknown")}</strong> · {gu ? rule.reasonGu : rule.reasonEn}
                    <p className="text-sm">{gu ? "તમારો જવાબ" : "Your answer"}: {fields.map(f => displayAnswer(f,answers,t)).join(" / ")}</p>
                  </li>)}</ul>
                  {r.scheme.requiresVerification && <p>{gu ? r.scheme.checkNoteGu : r.scheme.checkNoteEn}</p>}
                </details>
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

      <section className="mt-6 border-y border-line py-4">
        <h2 className="font-semibold">{t("changeAnswers")}</h2>
        <div className="flex flex-wrap gap-4">{(gu ? ["ઉંમર અને ઓળખ","રાજ્ય અને કામ","આવક અને અભ્યાસ","વર્ગ અને જમીન","ખાસ સ્થિતિ"] : ["Age and identity","State and work","Income and study","Category and land","Special circumstances"]).map((label,i) => <Link key={i} className="underline py-2 text-indigo" href={`/check?edit=${i}`}>{label}</Link>)}</div>
        {previous && <details><summary>{gu ? "બદલાયેલાં પરિણામો" : "Changed outcomes"} ({changes.length})</summary>
          {changes.map(r => <p key={r.id}>{gu ? r.scheme.nameGu : r.scheme.nameEn} · {statusText(r.before)} → {statusText(r.status)}</p>)}
        </details>}
      </section>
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
          href="/check?edit=0"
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
