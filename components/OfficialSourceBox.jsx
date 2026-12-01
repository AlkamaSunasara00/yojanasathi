"use client";

import { ExternalLink, ShieldCheck, CircleAlert } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function OfficialSourceBox({ scheme }) {
  const { t, lang } = useLanguage();
  return (
    <div className="rounded-xl border border-line bg-card p-5">
      <h2 className="font-display font-semibold text-xl text-ink">{t("officialWebsite")}</h2>

      <a
        href={scheme.officialUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-2 min-h-[48px] px-5 rounded-lg bg-leaf text-card text-base font-semibold hover:bg-leaf-dark transition-colors duration-150"
      >
        {lang === "gu" ? "સત્તાવાર માહિતી જુઓ" : "View official guidance"}
        <ExternalLink size={18} aria-hidden="true" />
      </a>
      <p className="text-sm text-ink-soft mt-3">
        {scheme.sourceName}
      </p>
      {scheme.lastVerified ? (
        <p className="flex items-center gap-2 mt-3 text-base text-ink">
          <ShieldCheck size={18} className="text-leaf shrink-0" aria-hidden="true" />
          <span>
            {t("lastVerified")}: {scheme.lastVerified}
          </span>
        </p>
      ) : (
        <p className="flex items-start gap-2 mt-3 text-base text-ink-soft">
          <CircleAlert size={18} className="text-marigold shrink-0 mt-0.5" aria-hidden="true" />
          <span>{t("notVerified")}</span>
        </p>
      )}
    </div>
  );
}
