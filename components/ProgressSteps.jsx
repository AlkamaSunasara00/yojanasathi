"use client";

import { useLanguage } from "../context/LanguageContext";

export default function ProgressSteps({ current, steps }) {
  const { t } = useLanguage();
  return (
    <div className="space-y-2">
      <ol aria-label={`${t("step")} ${current + 1} / ${steps.length}`} className="flex items-center gap-2">
        {steps.map((step, i) => <li key={i} className="flex-1" aria-current={i === current ? "step" : undefined}><span className={`block h-1.5 rounded-full transition-colors duration-200 ${i < current ? "bg-indigo" : i === current ? "bg-haldi" : "bg-line"}`} /></li>)}
      </ol>
      <p className="text-sm font-semibold text-ink">{t("stepOf").replace("{current}", String(current + 1)).replace("{total}", String(steps.length))}: {steps[current]?.label}</p>
    </div>
  );
}
