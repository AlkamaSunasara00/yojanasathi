"use client";

import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="max-w-shell mx-auto min-h-[55dvh] px-4 sm:px-6 py-16 flex flex-col items-center justify-center text-center">
      <p className="font-display font-bold text-7xl text-leaf">404</p>
      <h1 className="font-display font-bold text-3xl text-ink mt-4">{t("notFoundTitle")}</h1>
      <p className="text-lg text-ink-soft mt-2">{t("notFoundHelp")}</p>
      <div className="flex flex-wrap justify-center gap-3 mt-8">
        <Link
          href="/"
          className="inline-flex items-center justify-center min-h-[48px] px-5 rounded-lg bg-leaf text-card text-base font-semibold hover:bg-leaf-dark transition-colors duration-150"
        >
          {t("goHome")}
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
