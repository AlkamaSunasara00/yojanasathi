"use client";

import { Check, FileSearch, X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function EligibilityBadge({ status }) {
  const { t } = useLanguage();
  if (status === "likely") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-ok-bg px-3 py-1.5 text-sm font-semibold text-ok-text whitespace-nowrap">
        <Check size={16} aria-hidden="true" />
        {t("likelyEligible")}
      </span>
    );
  }
  if (status === "check") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-warn-bg px-3 py-1.5 text-sm font-semibold text-warn-text whitespace-nowrap">
        <FileSearch size={16} aria-hidden="true" />
        {t("checkDocuments")}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-no-bg px-3 py-1.5 text-sm font-semibold text-no-text whitespace-nowrap">
      <X size={16} aria-hidden="true" />
      {t("notEligible")}
    </span>
  );
}
