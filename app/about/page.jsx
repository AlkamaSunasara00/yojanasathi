"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import SectionHeading from "../../components/SectionHeading";
import DisclaimerStrip from "../../components/DisclaimerStrip";

export default function AboutPage() {
  const { t } = useLanguage();
  return (
    <div className="max-w-shell mx-auto px-4 sm:px-6 py-8">
      <h1 className="font-display font-bold text-4xl sm:text-5xl text-ink">{t("aboutTitle")}</h1>
      <div className="max-w-2xl mt-6 space-y-4 text-lg text-ink">
        <p>{t("aboutP1")}</p>
        <p>{t("aboutP2")}</p>
        <p>{t("aboutP3")}</p>
      </div>

      <section className="mt-12 max-w-2xl">
        <SectionHeading title={t("sourcesTitle")} />
        <ul className="space-y-2 text-base text-ink">
          <li>myScheme — myscheme.gov.in</li>
          <li>Digital Gujarat — digitalgujarat.gov.in</li>
          <li>PMAY-G — pmayg.nic.in</li>
          <li>PMAY-Urban — pmay-urban.gov.in</li>
          <li>NSAP — nsap.nic.in</li>
          <li>MUDRA — mudra.org.in</li>
          <li>PM Vishwakarma — pmvishwakarma.gov.in</li>
          <li>PM SVANidhi — pmsvanidhi.mohua.gov.in</li>
          <li>KVIC — kviconline.gov.in</li>
        </ul>
      </section>

      <div className="mt-8 max-w-2xl">
        <Link
          href="/check"
          className="inline-flex items-center justify-center gap-2 min-h-[56px] px-6 rounded-lg bg-leaf text-card text-lg font-semibold hover:bg-leaf-dark transition-colors duration-150"
        >
          {t("heroCta")}
          <ArrowRight size={20} aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-10 max-w-2xl">
        <DisclaimerStrip />
      </div>
    </div>
  );
}
