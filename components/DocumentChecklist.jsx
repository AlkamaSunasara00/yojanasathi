"use client";

import { CheckCircle2, Info } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function DocumentChecklist({ documents, note }) {
  const { t, lang } = useLanguage();
  return (
    <div className="rounded-card border border-line bg-paper p-5 sm:p-6">
      <h2 className="font-display font-semibold text-xl text-ink">{t("documentsTitle")}</h2>
      <p className="text-base text-ink-soft mt-1">{t("documentsSub")}</p>
      <ul className="mt-4 space-y-3">
        {documents.map((doc, i) => (
          <li key={i} className="flex items-start gap-3 text-base text-ink">
            <CheckCircle2 size={20} className="text-leaf shrink-0 mt-0.5" aria-hidden="true" />
            <span>{doc}</span>
          </li>
        ))}
      </ul>
      {note ? (
        <p className="flex items-start gap-2 mt-4 text-base text-ink-soft">
          <Info size={18} className="text-leaf shrink-0 mt-0.5" aria-hidden="true" />
          <span>{note}</span>
        </p>
      ) : null}
    </div>
  );
}
