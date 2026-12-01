"use client";

import Link from "next/link";
import { Check, Landmark } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { categories } from "../lib/i18n";
import LanguageToggle from "./LanguageToggle";

export default function Footer() {
  const { t, tc } = useLanguage();
  return (
    <footer className="mt-16 bg-indigo-deep text-white">
      <div className="h-3 bg-[url('/patterns/ajrakh.svg')] bg-repeat-x bg-center opacity-10" aria-hidden="true" />
      <div className="max-w-shell mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div>
            <Link href="/" className="inline-flex items-center gap-3" aria-label="YojanaSathi home">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-haldi text-haldi"><Check size={21} aria-hidden="true" /></span>
              <span className="font-display text-2xl font-bold text-white">YojanaSathi</span>
            </Link>
            <p className="mt-4 max-w-xs text-base leading-7 text-white/80">{t("footerNote")}</p>
          </div>
          <div>
            <h2 className="font-semibold text-white">{t("navSchemes")}</h2>
            <ul className="mt-3 space-y-2 text-base">
              <li><Link href="/check" className="text-white/80 hover:text-white">{t("navCheck")}</Link></li>
              <li><Link href="/schemes" className="text-white/80 hover:text-white">{t("navSchemes")}</Link></li>
              <li><Link href="/saved" className="text-white/80 hover:text-white">{t("navSaved")}</Link></li>
              <li><Link href="/how-it-works" className="text-white/80 hover:text-white">{t("navHow")}</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold text-white">{t("categoriesTitle")}</h2>
            <ul className="mt-3 space-y-2 text-base">
              {categories.map((c) => <li key={c.id}><Link href={`/schemes?category=${c.id}`} className="text-white/80 hover:text-white">{tc(c.id)}</Link></li>)}
            </ul>
          </div>
          <div className="space-y-4">
            <LanguageToggle />
            <p className="text-sm leading-6 text-white/75">Not an official government website. Always confirm on the official portal.</p>
            <Link href="/about" className="inline-flex min-h-12 items-center gap-2 border-b border-white/40 text-white hover:border-haldi">{t("aboutTitle")} <Landmark size={16} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="mt-8 border-t border-white/20 pt-4 text-sm text-white/65">© 2026 YojanaSathi</div>
      </div>
    </footer>
  );
}
