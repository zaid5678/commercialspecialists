"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/site";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.question}
            className={`rounded-xl border transition ${
              isOpen
                ? "border-brandBlue bg-navy-card shadow-navy-card"
                : "border-brandBlue/25 bg-navy-band hover:border-brandBlue/55"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="font-display text-sm sm:text-base font-bold text-white">
                {item.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-brandBlue-light transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="border-t border-brandBlue/20 px-5 py-4 text-sm leading-relaxed text-surface-muted">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
