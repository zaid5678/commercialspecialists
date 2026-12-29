"use client";

import { FileText, PhoneCall } from "lucide-react";
import { SITE } from "@/data/site";
import { useQuoteModal } from "./QuoteModalContext";

export function MobileEmergencyBar() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-electric/30 bg-obsidian/95 backdrop-blur-md p-2.5 sm:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={SITE.phoneHref}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-electric px-3 py-3 font-display text-xs font-extrabold text-obsidian shadow-electric-sm"
        >
          <PhoneCall className="h-4 w-4 shrink-0" />
          <span>Call 24/7 Now</span>
        </a>
        <button
          type="button"
          onClick={() => openQuoteModal()}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/25 bg-graphite px-3 py-3 font-display text-xs font-bold text-white"
        >
          <FileText className="h-4 w-4 shrink-0 text-electric" />
          <span>Free Quote</span>
        </button>
      </div>
    </div>
  );
}
