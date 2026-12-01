"use client";

import { Info } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function DisclaimerStrip() {
  const { t } = useLanguage();
  return (
    <p className="flex items-start gap-3 border-t-4 border-haldi bg-tint px-4 py-3 text-base text-ink">
      <Info size={20} className="shrink-0 mt-0.5" aria-hidden="true" />
      <span>{t("disclaimer")}</span>
    </p>
  );
}
