export default function SectionHeading({ title, sub }) {
  return (
    <div className="mb-6">
      <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-tight text-ink">{title}</h2>
      {sub ? <p className="text-base text-ink-soft mt-1">{sub}</p> : null}
      <div className="mt-4 flex items-center gap-3" aria-hidden="true"><span className="h-[3px] w-9 bg-marigold" /><span className="h-px flex-1 bg-line" /></div>
    </div>
  );
}
