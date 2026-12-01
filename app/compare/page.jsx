"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useLanguage } from "../../context/LanguageContext";
import { getAllSchemes, getSchemeById } from "../../lib/schemes";

const slots = ["first", "second"];

function Comparison() {
  const params = useSearchParams();
  const router = useRouter();
  const { lang, t } = useLanguage();
  const gu = lang === "gu";
  const suffix = gu ? "Gu" : "En";
  const selected = slots.map(key => getSchemeById(params.get(key)));
  const fields = [
    ["benefitText", gu ? "લાભ" : "Benefit"],
    ["eligibilityPoints", gu ? "પાત્રતા" : "Eligibility"],
    ["documents", gu ? "જરૂરી દસ્તાવેજો" : "Required documents"],
  ];

  function selectScheme(key, id) {
    const next = new URLSearchParams(params.toString());
    if (id) next.set(key, id);
    else next.delete(key);
    router.replace(`/compare?${next}`, { scroll: false });
  }

  return (
    <div className="max-w-shell mx-auto px-4 sm:px-6">
      <Link href="/schemes" className="text-indigo underline">{t("backToSchemes")}</Link>
      <h1 className="font-display text-4xl sm:text-5xl font-bold mt-5">{gu ? "યોજનાઓની સરખામણી" : "Compare schemes"}</h1>
      <p className="mt-2 text-ink-soft">{gu ? "લાભ, પાત્રતા અને દસ્તાવેજોની સરખામણી કરવા બે યોજનાઓ પસંદ કરો." : "Choose two schemes to compare benefits, eligibility and paperwork."}</p>
      <div className="grid grid-cols-2 gap-3 sm:gap-6 mt-8 border-y-2 border-indigo bg-paper p-3 sm:p-6">
        {slots.map((key, i) => (
          <label key={key} className="min-w-0 font-semibold">
            {gu ? ["પ્રથમ યોજના","બીજી યોજના"][i] : ["First scheme","Second scheme"][i]}
            <select value={selected[i]?.id || ""} onChange={e => selectScheme(key, e.target.value)} className="block mt-2 min-h-12 w-full border border-line bg-salt px-2">
              <option value="">{gu ? "યોજના પસંદ કરો" : "Choose a scheme"}</option>
              {getAllSchemes().filter(s => s.id !== selected[1-i]?.id || s.id === selected[i]?.id).map(s => <option key={s.id} value={s.id}>{s["name" + suffix]}</option>)}
            </select>
          </label>
        ))}
      </div>
      {selected.some(Boolean) && <table className="w-full table-fixed text-left">
        <thead><tr>{slots.map((key,i) => <th scope="col" key={key} className="align-top p-3 sm:p-6 text-indigo font-display text-lg">{selected[i] ? <Link className="underline" href={`/schemes/${selected[i].id}`}>{selected[i]["name" + suffix]}</Link> : "—"}</th>)}</tr></thead>
        {fields.map(([field,label]) => <tbody key={field}>
          <tr><th colSpan={2} scope="rowgroup" className="border-y border-line bg-tint px-3 sm:px-6 py-2">{label}</th></tr>
          <tr>{slots.map((key,i) => {
            const value = selected[i]?.[field + suffix];
            return <td key={key} className="align-top bg-paper border border-line p-3 sm:p-6">{Array.isArray(value) ? <ul className="list-disc pl-4 space-y-2">{value.map(item => <li key={item}>{item}</li>)}</ul> : value || "—"}</td>;
          })}</tr>
        </tbody>)}
      </table>}
    </div>
  );
}

export default function ComparePage() {
  return <Suspense><Comparison /></Suspense>;
}
