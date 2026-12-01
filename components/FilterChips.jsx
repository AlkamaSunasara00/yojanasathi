"use client";

export default function FilterChips({ options, value, onChange }) {
  return (
    <div className="flex flex-nowrap gap-2 overflow-x-auto snap-x snap-proximity pb-1 lg:flex-wrap lg:overflow-visible" role="group" aria-label="Filter">
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            aria-pressed={active}
            className={`inline-flex shrink-0 snap-start items-center justify-center min-h-12 px-4 rounded-full border text-base font-semibold transition-colors duration-150 ${
              active
                ? "border-leaf bg-leaf text-card"
                : "border-line bg-card text-ink hover:border-leaf"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
