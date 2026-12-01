"use client";

import { useEffect, useState } from "react";
import { Bookmark } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { isSaved, toggleSaved } from "../lib/saved";

export default function SaveButton({ schemeId, fullWidth = false }) {
  const { t } = useLanguage();
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(isSaved(schemeId));
  }, [schemeId]);

  const onClick = () => {
    setSaved(toggleSaved(schemeId));
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={saved}
      className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-lg border text-base font-semibold transition-colors duration-150 ${
        saved
          ? "border-indigo bg-tint text-indigo"
          : "border-line bg-paper text-ink hover:border-indigo"
      } ${fullWidth ? "w-full" : ""}`}
    >
      <Bookmark size={18} aria-hidden="true" fill={saved ? "currentColor" : "none"} />
      {saved ? t("saved") : t("save")}
    </button>
  );
}
