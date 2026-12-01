"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import LevelBadge from "./LevelBadge";
import SaveButton from "./SaveButton";

export default function SchemeCard({ scheme, status }) {
  const { lang, tc, t } = useLanguage();
  const name = lang === "gu" ? scheme.nameGu : scheme.nameEn;
  const benefit = lang === "gu" ? scheme.benefitTextGu : scheme.benefitTextEn;
  return (
    <article className={`scheme-card flex flex-col rounded-card border-l-[6px] border-y border-r border-line bg-paper p-5 transition-colors hover:border-indigo ${status === "likely" ? "border-l-ok" : status === "check" ? "border-l-warn" : status === "not" ? "border-l-no" : "border-l-line"}`}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap"><LevelBadge level={scheme.level} /><span className="rounded-full bg-salt px-3 py-1.5 text-sm font-medium text-ink-soft">{tc(scheme.category)}</span></div>
        <span className="text-sm text-ink-soft">{scheme.code}</span>
      </div>
      <h3 className="font-display font-semibold text-xl text-ink mt-3 leading-snug">
        {name}
      </h3>
      <p className="font-display text-lg font-bold tabular-nums text-indigo mt-2">{benefit}</p>
      <div className="mt-auto pt-4 flex items-center gap-2">
        <Link
          href={`/schemes/${scheme.id}`}
          className="inline-flex flex-1 items-center justify-center gap-1.5 min-h-[48px] px-4 rounded-control bg-indigo text-white text-base font-semibold hover:bg-indigo-deep transition-colors duration-150"
        >
          <span className="whitespace-nowrap">{t("viewDetails")}</span>
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <SaveButton schemeId={scheme.id} />
      </div>
    </article>
  );
}
