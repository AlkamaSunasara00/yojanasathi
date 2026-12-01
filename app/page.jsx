"use client";

import Image from "next/image";
import Link from "next/link";
import {
  GraduationCap,
  Tractor,
  HeartHandshake,
  HeartPulse,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { categories } from "../lib/i18n";
import { getAllSchemes, getPopularSchemes, getSchemesByCategory } from "../lib/schemes";
import SectionHeading from "../components/SectionHeading";
import CategoryCard from "../components/CategoryCard";
import SchemeCard from "../components/SchemeCard";
import FaqAccordion from "../components/FaqAccordion";
import DisclaimerStrip from "../components/DisclaimerStrip";

const ICONS = {
  students: GraduationCap,
  farmers: Tractor,
  women: HeartHandshake,
  health: HeartPulse,
  business: Briefcase,
};

const CATEGORY_DESC = {
  students: { en: "Scholarships and education support", gu: "શિષ્યવૃત્તિ અને શિક્ષણ સહાય" },
  farmers: { en: "Farming, crop insurance and support", gu: "ખેતી, પાક વીમો અને સહાય" },
  women: { en: "Schemes for women and girls", gu: "મહિલાઓ અને દીકરીઓ માટેની યોજનાઓ" },
  health: { en: "Health cover and housing", gu: "આરોગ્ય સહાય અને આવાસ" },
  business: { en: "Small business and employment support", gu: "વ્યવસાય, લોન અને રોજગાર સહાય" },
};

export default function HomePage() {
  const { t, lang } = useLanguage();
  const schemes = getAllSchemes();
  const popular = getPopularSchemes();
  const catCards = categories.map((c) => ({
    ...c,
    icon: ICONS[c.id],
    image: {
      students: "/student-support.png",
      farmers: "/farmer-support.png",
      women: "/family-support.png",
      health: "/health-housing.png",
      business: "/business-jobs.png",
    }[c.id],
    descEn: CATEGORY_DESC[c.id].en,
    descGu: CATEGORY_DESC[c.id].gu,
    count: getSchemesByCategory(c.id).length,
  }));

  const faq = [1, 2, 3, 4].map((n) => ({ q: t(`faq${n}q`), a: t(`faq${n}a`) }));

  return (
    <div>
      {/* Hero */}
      <section className="max-w-shell mx-auto px-4 sm:px-6 pt-6 sm:pt-10">
        <div className="grid overflow-hidden border-y-4 border-indigo-deep bg-paper lg:grid-cols-2">
          <div className="p-5 sm:p-9 lg:py-12 self-center">
            <p className="mb-5 border-l-4 border-haldi pl-3 font-semibold text-indigo">
              {lang === "gu" ? "ગુજરાત અને કેન્દ્ર સરકારની યોજનાઓ" : "Gujarat & Central Government schemes"}
            </p>
            <h1 className="font-display text-[clamp(2.4rem,5vw,4.3rem)] leading-[1.12] font-bold text-indigo-deep">{t("heroTitle")}</h1>
            <p className="mt-4 text-lg text-ink-soft">{t("heroSub")}</p>
            <div className="flex flex-wrap items-center gap-4 mt-7">
              <Link href="/check" className="inline-flex items-center min-h-12 px-5 bg-indigo text-white font-semibold hover:bg-indigo-deep">{t("heroCta")}</Link>
              <Link href="/schemes" className="inline-flex items-center gap-2 min-h-12 text-indigo underline underline-offset-4">{t("heroSecondary")} <ArrowRight size={16} /></Link>
            </div>
          </div>
          <div className="relative flex flex-col">
            <div className="relative min-h-52 flex-1">
              <Image src="/hero-scheme-help.png" alt="" fill priority sizes="(min-width:1024px) 560px, 100vw" className="object-cover object-[65%_50%]" />
            </div>
            <div className="bg-indigo-deep text-white flex flex-wrap justify-between gap-2 px-5 py-3">
              <span>{schemes.length} {t("schemesCount")}</span><span>English / ગુજરાતી</span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-shell mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16 sm:space-y-20">
        {/* Categories */}
        <section>
          <SectionHeading title={t("categoriesTitle")} sub={t("categoriesSub")} />
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {catCards.map((c) => (
              <CategoryCard key={c.id} category={c} />
            ))}
          </div>
        </section>

        {/* Popular */}
        <section>
          <SectionHeading title={t("popularTitle")} />
          <div className="grid grid-flow-col auto-cols-[85%] sm:auto-cols-[45%] lg:auto-cols-auto lg:grid-flow-row lg:grid-cols-3 gap-4 overflow-x-auto snap-x snap-mandatory lg:overflow-visible pb-3 lg:pb-0">
            {popular.map((s) => (
              <SchemeCard key={s.id} scheme={s} />
            ))}
          </div>
        </section>

        {/* How it works */}
        <section>
          <SectionHeading title={t("howTitle")} />
          <ol className="grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
            <li key={n} className="rounded-2xl border border-line bg-card p-6 shadow-card">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-leaf-tint text-leaf font-display font-bold text-lg">
                  {n}
                </span>
                <h3 className="font-display font-semibold text-xl text-ink mt-3">
                  {t(`howStep${n}Title`)}
                </h3>
                <p className="text-base text-ink-soft mt-1">{t(`howStep${n}`)}</p>
              </li>
            ))}
          </ol>
          <div className="mt-5">
            <Link
              href="/check"
              className="inline-flex items-center justify-center gap-2 min-h-[56px] px-6 rounded-lg bg-leaf text-card text-lg font-semibold hover:bg-leaf-dark transition-colors duration-150"
            >
              {t("heroCta")}
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section>
          <SectionHeading title={t("faqTitle")} />
          <FaqAccordion items={faq} />
        </section>

        <DisclaimerStrip />
      </div>
    </div>
  );
}

