"use client";

export default function OptionCard({ label, selected, onClick, icon: Icon }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`flex items-center gap-3 w-full min-h-[56px] px-4 py-3 rounded-control border text-left text-base transition-colors duration-150 ${
        selected
          ? "border-2 border-indigo bg-tint text-ink font-semibold"
          : "border-line bg-card text-ink hover:border-leaf"
      }`}
    >
      {Icon ? <Icon size={20} className="text-leaf shrink-0" aria-hidden="true" /> : null}
      <span>{label}</span>
    </button>
  );
}
