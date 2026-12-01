"use client";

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
      <section className="relative overflow-hidden bg-indigo-deep text-white">
        <div className="absolute inset-0 bg-[url('/patterns/bandhani.svg')] opacity-10" aria-hidden="true" />
        <div className="relative max-w-shell mx-auto px-4 sm:px-6 py-12 md:py-16 lg:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h1 className="font-display font-bold text-[clamp(2.25rem,1.2rem+4.5vw,4.5rem)] leading-tight text-white max-w-3xl">{t("heroTitle")}</h1>
              <p className="text-lg sm:text-xl text-white/85 mt-5 max-w-2xl">{t("heroSub")}</p>
              <div className="flex flex-col sm:flex-row gap-3 mt-7">
                <Link href="/check" className="inline-flex items-center justify-center min-h-12 px-6 rounded-control bg-haldi text-indigo-deep font-semibold">{t("heroCta")}</Link>
                <Link href="/schemes" className="inline-flex items-center justify-center min-h-12 px-6 rounded-control border border-white/60 text-white font-semibold hover:bg-white/10">{t("heroSecondary")}</Link>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 mt-7 text-base text-white/85">
                <span>{schemes.length} {t("schemesCount")}</span><span>{t("heroTrust2")}</span><span>English / ગુજરાતી</span>
              </div>
            </div>
            <div className="rounded-card bg-paper p-4 sm:p-6 text-ink" aria-label="Example of how scheme results are sorted">
              <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
                <h2 className="font-display text-xl font-semibold">{lang === "gu" ? "પરિણામોનું ઉદાહરણ" : "A clearer way to check"}</h2>
                <span className="text-sm text-ink-soft">{lang === "gu" ? "માત્ર ઉદાહરણ" : "Example only"}</span>
              </div>
              <div className="grid gap-3 md:grid-cols-3 mt-4">
                {[
                  { label: lang === "gu" ? "સંભવિત" : "Likely", cls: "bg-ok-bg text-ok-text border-ok", items: schemes.slice(0, 2) },
                  { label: lang === "gu" ? "દસ્તાવેજો તપાસો" : "Check documents", cls: "bg-warn-bg text-warn-text border-warn", items: schemes.slice(2, 4) },
                  { label: lang === "gu" ? "પાત્ર નથી" : "Not eligible", cls: "bg-no-bg text-no-text border-no", items: schemes.slice(4, 6) },
                ].map((lane) => <div key={lane.label} className={`sort-lane min-w-0 border-t-4 ${lane.cls} p-3`}><h3 className="font-semibold text-sm">{lane.label}</h3><ul className="mt-2 space-y-2">{lane.items.map((s) => <li key={s.id} className="sort-chip break-words rounded-control border border-line bg-white px-3 py-2 text-sm leading-5 text-ink">{lang === "gu" ? s.nameGu : s.nameEn}</li>)}</ul></div>)}
              </div>
              <p className="sr-only">{schemes.slice(0, 6).map((s) => lang === "gu" ? s.nameGu : s.nameEn).join(", ")}</p>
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

