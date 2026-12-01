"use client";

import { useEffect, useState } from "react";
import { paperTip } from "../lib/paperwork";
import { useLanguage } from "../context/LanguageContext";

export default function DocumentChecklist({ scheme }) {
  const { t, lang } = useLanguage();
  const [checked, setChecked] = useState([]);
  const key = `yojanasathi-documents-v1:${scheme.id}`;
  const documents = lang === "gu" ? scheme.documentsGu : scheme.documentsEn;

  useEffect(() => {
    try {
      const stored = JSON.parse(sessionStorage.getItem(key));
      setChecked(Array.isArray(stored) ? scheme.documentsEn.filter(name => stored.includes(name)) : []);
    } catch { setChecked([]); }
  }, [key, scheme.documentsEn]);

  function toggle(name) {
    const next = checked.includes(name) ? checked.filter(item => item !== name) : [...checked, name];
    setChecked(next);
    try { sessionStorage.setItem(key, JSON.stringify(next)); }
    catch { /* Keep the checklist usable when storage is disabled. */ }
  }

  return (
    <section className="border-t-4 border-indigo bg-paper p-5 sm:p-6">
      <h2 className="font-display font-semibold text-2xl">{t("documentsNeeded")}</h2>
      <p className="text-ink-soft mt-1">{t("documentsHelp")}</p>
      <p aria-live="polite" className="mt-4 font-semibold text-indigo">{checked.length} / {documents.length} {lang === "gu" ? "તૈયાર" : "ready"}</p>
      <ul className="mt-2 divide-y divide-line border-y border-line">
        {documents.map((doc, i) => (
          <li key={scheme.documentsEn[i]}>
            <label className="flex min-h-12 items-center gap-3 py-2 cursor-pointer">
              <input type="checkbox" checked={checked.includes(scheme.documentsEn[i])} onChange={() => toggle(scheme.documentsEn[i])} className="size-5" />
              {doc}
            </label>
            {paperTip(scheme.documentsEn[i], lang === "gu") && <p className="pb-3 pl-8 text-sm text-ink-soft">{paperTip(scheme.documentsEn[i], lang === "gu")}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
