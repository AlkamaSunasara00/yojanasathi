"use client";

import Link from "next/link";
import { ArrowLeft, CircleAlert, Landmark } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { getSchemesByCategory } from "../lib/schemes";
import LevelBadge from "./LevelBadge";
import SaveButton from "./SaveButton";
import ApplicationForms from "./ApplicationForms";
import DocumentChecklist from "./DocumentChecklist";
import OfficialSourceBox from "./OfficialSourceBox";
import DisclaimerStrip from "./DisclaimerStrip";
import SchemeCard from "./SchemeCard";
import SectionHeading from "./SectionHeading";

export default function SchemeDetail({ scheme }) {
  const { t, lang } = useLanguage();
  const name = lang === "gu" ? scheme.nameGu : scheme.nameEn;
  const benefitDetail = lang === "gu" ? scheme.benefitDetailGu : scheme.benefitDetailEn;
  const description = lang === "gu" ? scheme.descriptionGu : scheme.descriptionEn;
  const eligibility = lang === "gu" ? scheme.eligibilityPointsGu : scheme.eligibilityPointsEn;
  const related = getSchemesByCategory(scheme.category)
    .filter((s) => s.id !== scheme.id)
    .slice(0, 3);

  return (
    <div className="max-w-shell mx-auto px-4 sm:px-6 py-8">
      <Link
        href="/schemes"
        className="inline-flex items-center gap-2 min-h-[48px] text-base font-semibold text-leaf"
      >
        <ArrowLeft size={18} aria-hidden="true" />
        {t("backToSchemes")}
      </Link>

      <div className="mt-4 rounded-card border-t-4 border-indigo border-x border-b border-line bg-paper p-5 sm:p-8">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <LevelBadge level={scheme.level} />
          <span className="text-sm text-ink-soft">{scheme.code}</span>
        </div>
        <h1 className="font-display font-bold text-4xl sm:text-5xl text-ink mt-4 leading-tight">
          {name}
        </h1>
        <p className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-indigo mt-3">
          {lang === "gu" ? scheme.benefitTextGu : scheme.benefitTextEn}
        </p>
        <p className="text-lg text-ink mt-3">{benefitDetail}</p>
        <p className="text-base text-ink-soft mt-3">{description}</p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link className="inline-flex min-h-12 items-center font-semibold text-indigo underline" href={`/compare?first=${scheme.id}`}>{lang === "gu" ? "બીજી યોજના સાથે સરખાવો" : "Compare with another scheme"}</Link>
          <SaveButton schemeId={scheme.id} />
        </div>

        {(scheme.id === "mukhyamantri-amrutum" || scheme.id === "ayushman-pmjay") && (
          <p className="flex items-start gap-3 border-l-4 border-haldi bg-tint px-4 py-3 text-base text-ink mt-6">
            <CircleAlert size={20} className="shrink-0 mt-0.5" aria-hidden="true" />
            <span>{t("noDoubleCount")}</span>
          </p>
        )}
        {scheme.id === "pm-vidyalaxmi" && (
          <p className="flex items-start gap-3 border-l-4 border-haldi bg-tint px-4 py-3 text-base text-ink mt-6">
            <Landmark size={20} className="shrink-0 mt-0.5" aria-hidden="true" />
            <span>{t("checkInstitution")}</span>
          </p>
        )}
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-12 mt-6">
        <div className="space-y-6 lg:col-span-8">
          <section className="rounded-card border border-line bg-paper p-5 sm:p-6">
            <h2 className="font-display font-semibold text-xl text-ink">{t("whoCanGet")}</h2>
            <ul className="mt-4 space-y-3">
              {eligibility.map((point, i) => (
                <li key={i} className="flex items-start gap-3 text-base text-ink">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-tint text-indigo text-sm font-bold shrink-0 mt-0.5">{i + 1}</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>
          <ApplicationForms scheme={scheme} gu={lang === "gu"} />
          <DocumentChecklist key={scheme.id} scheme={scheme} />
          <DisclaimerStrip />
        </div>
        <aside className="space-y-4 lg:col-span-4 lg:sticky lg:top-24">
          <OfficialSourceBox scheme={scheme} />
          <Link href="/check" className="inline-flex w-full items-center justify-center min-h-12 rounded-control bg-indigo px-5 text-center font-semibold text-white hover:bg-indigo-deep">{t("heroCta")}</Link>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-12">
          <SectionHeading title={t("moreLikeThis")} />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {related.map((s) => (
              <SchemeCard key={s.id} scheme={s} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
