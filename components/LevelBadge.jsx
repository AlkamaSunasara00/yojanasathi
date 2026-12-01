"use client";

import { useLanguage } from "../context/LanguageContext";

export default function LevelBadge({ level }) {
  const { t } = useLanguage();
  if (level === "central") {
    return (
      <span className="inline-flex items-center rounded-full bg-tint px-3 py-1.5 text-sm font-semibold text-indigo">
        {t("levelCentral")}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full bg-haldi px-3 py-1.5 text-sm font-semibold text-indigo-deep">
      {t("levelGujarat")}
    </span>
  );
}
