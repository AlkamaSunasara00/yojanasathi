import { forms } from "../lib/applicationForms";

export default function ApplicationForms({ scheme, gu }) {
  const entries = forms[scheme.id];
  return <section className="border-t-2 border-indigo bg-paper p-5">
    <h3 className="font-display text-xl font-semibold">{gu ? "ભરવાનાં ફોર્મ અને અરજી પ્રક્રિયા" : "Forms to fill and where to apply"}</h3>
    {entries ? entries.map(([url,en,label,detail,detailGu]) => <div key={url} className="mt-3">
      <a className="font-semibold text-indigo underline" href={url} target="_blank" rel="noreferrer">{gu ? label : en}</a>
      <p>{gu ? detailGu : detail}</p><small className="hidden print:block break-all">{url}</small>
    </div>) : <p className="mt-2">{gu ? "હાલની ચોક્કસ અરજીનું સ્વતંત્ર ચકાસણું બાકી છે. અરજી લેતી સંસ્થા પાસેથી ચાલુ વર્ષનું ફોર્મ, જરૂરી સહી અને જોડાણો ચકાસો." : "The exact current form still needs confirmation. Ask the receiving office for the current edition, required signatures and enclosures."} <a className="text-indigo underline" href={scheme.officialUrl}>{scheme.sourceName}</a></p>}
  </section>;
}
