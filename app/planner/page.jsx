"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { paperTip } from "../../lib/paperwork";
import { getSavedIds } from "../../lib/saved";
import { getAllSchemes } from "../../lib/schemes";
import { checkScheme } from "../../lib/eligibility";
import ApplicationForms from "../../components/ApplicationForms";

function read(key, fallback) {
  try { return JSON.parse(sessionStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function write(key, value) {
  try { sessionStorage.setItem(key, JSON.stringify(value)); } catch { /* In-memory use remains available. */ }
}
const docKey = id => "yojanasathi-documents-v1:" + id;
const pickKey = "yojanasathi-planner-selection-v1";

export default function Planner() {
  const { lang, t } = useLanguage();
  const gu = lang === "gu";
  const [saved, setSaved] = useState(null);
  const [ids, setIds] = useState([]);
  const [checked, setChecked] = useState({});
  const [answers, setAnswers] = useState(null);
  useEffect(() => {
    const savedIds = getSavedIds();
    const choices = getAllSchemes().filter(s => savedIds.includes(s.id));
    const selected = read(pickKey, null);
    setSaved(choices);
    setIds(choices.filter(s => !Array.isArray(selected) || selected.includes(s.id)).map(s => s.id));
    setChecked(Object.fromEntries(choices.map(s => {
      const existing = read(docKey(s.id), []);
      return [s.id, Array.isArray(existing) ? existing : []];
    })));
    setAnswers(read("yojanasathi-answers-v1", null));
  }, []);
  if (!saved) return null;
  const chosen = saved.filter(s => ids.includes(s.id));
  const name = s => gu ? s.nameGu : s.nameEn;
  const groups = new Map();
  for (const scheme of chosen) {
    scheme.documentsEn.forEach((doc, i) => {
      // Only merge identical evidence or this explicit alias. Forms, school years
      // and person-specific evidence must not be inferred from similar wording.
      const key = doc === "Aadhaar" ? "Aadhaar Card" : doc;
      if (!groups.has(key)) groups.set(key, { label: gu ? scheme.documentsGu[i] : doc, uses: [] });
      groups.get(key).uses.push({ scheme, doc });
    });
  }
  function toggle(group, value) {
    const next = { ...checked };
    for (const {scheme, doc} of group.uses) {
      const list = new Set(next[scheme.id]);
      if (value) list.add(doc); else list.delete(doc);
      next[scheme.id] = [...list];
      write(docKey(scheme.id), next[scheme.id]);
    }
    setChecked(next);
  }
  return <div className="max-w-shell mx-auto px-4 sm:px-6 py-8">
    <h1 className="font-display text-4xl font-bold">{gu ? "મારી દસ્તાવેજ યોજના" : "My document plan"}</h1>
    <p className="mt-2">{gu ? "એક જ અરજદાર માટે યોજનાઓ પસંદ કરો. દરેક અરજી માટે દસ્તાવેજનું વર્ષ અને પ્રમાણિત નકલની શરત તપાસો." : "Select schemes for one applicant. Confirm the required year, holder and certified-copy rules for each application."}</p>
    <fieldset className="my-5 border-y border-line py-4 print:hidden"><legend>{gu ? "સાચવેલી યોજનાઓ" : "Saved schemes"}</legend>
      {saved.map(s => <label key={s.id} className="block py-2"><input type="checkbox" checked={ids.includes(s.id)} onChange={e => {
        const next = e.target.checked ? [...ids,s.id] : ids.filter(id => id !== s.id);
        setIds(next); write(pickKey,next);
      }} /> {name(s)}</label>)}
      {!saved.length && <Link className="underline" href="/schemes">{gu ? "પહેલાં યોજનાઓ સાચવો" : "Browse and save schemes to start your plan"}</Link>}
    </fieldset>
    {chosen.length > 0 && <>
      <button onClick={() => window.print()} className="print:hidden bg-indigo text-white px-5 py-3">{gu ? "પ્રિન્ટ કરો / PDF સાચવો" : "Print pack / Save as PDF"}</button>
      <h2 className="mt-7 text-2xl font-semibold">{gu ? "તૈયાર રાખવાના દસ્તાવેજો" : "Documents to prepare"}</h2>
      {[...groups].map(([key,g]) => {
        const ready = g.uses.every(({scheme,doc}) => checked[scheme.id]?.includes(doc));
        return <div key={key} className="border-b border-line py-3 break-inside-avoid"><label>
          <input type="checkbox" checked={ready} onChange={e => toggle(g,e.target.checked)} /> <strong>{g.label}</strong>
        </label><p className="text-sm">{paperTip(key, gu)}</p><p className="text-sm text-ink-soft">{g.uses.map(({scheme}) => name(scheme)).join(" · ")}</p></div>;
      })}
      {chosen.map(s => {
        const result = answers && checkScheme(s,answers);
        return <section key={s.id} className="mt-7 border-t-2 border-indigo pt-4">
          <h2 className="text-2xl font-semibold">{name(s)}</h2><p>{gu ? s.benefitTextGu : s.benefitTextEn}</p>
          {result && <p><strong>{t({likely:"likelyEligible",check:"checkDocuments",not:"notEligible"}[result.status])}</strong> · {gu ? result.reasonGu : result.reasonEn}</p>}
          <ul className="list-disc pl-5 my-3">{(gu ? s.eligibilityPointsGu : s.eligibilityPointsEn).map(x => <li key={x}>{x}</li>)}</ul>
          <ApplicationForms scheme={s} gu={gu} /><a href={s.officialUrl} className="underline break-all">{s.officialUrl}</a>
        </section>;
      })}
    </>}
  </div>;
}
