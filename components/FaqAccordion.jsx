"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FaqAccordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="flex items-center justify-between gap-3 w-full min-h-14 px-1 py-4 text-left text-base font-semibold text-ink"
            >
              <span>{item.q}</span>
              <ChevronDown
                size={20}
                aria-hidden="true"
                className={`shrink-0 transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`}
              />
            </button>
            {isOpen ? (
                <div className="faq-answer max-w-3xl px-1 pb-5 text-base text-ink-soft">{item.a}</div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
