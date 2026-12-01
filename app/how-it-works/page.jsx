"use client";

import Link from "next/link";
import { ArrowRight, ClipboardList, FileCheck2, Landmark } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { documentNames } from "../../lib/i18n";
import SectionHeading from "../../components/SectionHeading";
import FaqAccordion from "../../components/FaqAccordion";
import DisclaimerStrip from "../../components/DisclaimerStrip";

export default function HowItWorksPage() {
  const { t, lang } = useLanguage();
  const faq = [1, 2, 3, 4].map((n) => ({ q: t(`faq${n}q`), a: t(`faq${n}a`) }));

  return (
    <div className="max-w-shell mx-auto px-4 sm:px-6 py-8">
      <h1 className="font-display font-bold text-4xl sm:text-5xl text-ink">{t("navHow")}</h1>
      <p className="text-lg text-ink-soft mt-2">{t("checkSub")}</p>

      <ol className="grid gap-4 md:grid-cols-3 mt-8">
        {[
          { icon: ClipboardList, title: t("howStep1Title"), body: t("howStep1") },
          { icon: FileCheck2, title: t("howStep2Title"), body: t("howStep2") },
          { icon: Landmark, title: t("howStep3Title"), body: t("howStep3") },
        ].map((step, i) => (
          <li key={i} className="rounded-card border-t-4 border-indigo border-x border-b border-line bg-paper p-5 sm:p-6">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-haldi text-indigo-deep">
              <step.icon size={24} aria-hidden="true" />
            </span>
            <h2 className="font-display font-semibold text-xl text-ink mt-3">
              {i + 1}. {step.title}
            </h2>
            <p className="text-base text-ink-soft mt-1">{step.body}</p>
          </li>
        ))}
      </ol>

      <div className="mt-8">
        <Link
          href="/check"
          className="inline-flex items-center justify-center gap-2 min-h-[56px] px-6 rounded-lg bg-leaf text-card text-lg font-semibold hover:bg-leaf-dark transition-colors duration-150"
        >
          {t("heroCta")}
          <ArrowRight size={20} aria-hidden="true" />
        </Link>
      </div>

      <section className="mt-12">
        <SectionHeading title={t("howDocsTitle")} sub={t("howDocsHelp")} />
        <ul className="grid gap-3 sm:grid-cols-2">
          {documentNames.map((doc) => (
            <li
              key={doc.en}
              className="rounded-xl border border-line bg-card px-5 py-4 text-base text-ink"
            >
              {lang === "gu" ? doc.gu : doc.en}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <SectionHeading title={t("faqTitle")} />
        <FaqAccordion items={faq} />
      </section>

      <div className="mt-12">
        <DisclaimerStrip />
      </div>
    </div>
  );
}
