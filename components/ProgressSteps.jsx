"use client";

import { useLanguage } from "../context/LanguageContext";

export default function ProgressSteps({ current, steps }) {
  const { t } = useLanguage();
  return (
    <div className="space-y-2">
      <p className="font-semibold">{t("stepOf").replace("{current}", String(current + 1)).replace("{total}", String(steps.length))}</p>
      <ol className="flex gap-2 lg:flex-col lg:gap-0">
        {steps.map((step, i) => <li key={step.label} aria-current={i === current ? "step" : undefined} className="flex-1 lg:flex lg:items-center lg:gap-3 lg:py-3 lg:border-t lg:border-white/20">
          <span className={`block h-1.5 lg:h-3 lg:w-3 ${i === current ? "bg-haldi" : i < current ? "bg-white" : "bg-white/30"}`} />
          <span className="hidden lg:inline">{step.label}</span>
        </li>)}
      </ol>
      <p className="lg:hidden">{steps[current]?.label}</p>
    </div>
  );
}
