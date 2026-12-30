"use client";

import { FileText, PhoneCall } from "lucide-react";
import { SITE } from "@/data/site";
import { useQuoteModal } from "./QuoteModalContext";

export function MobileEmergencyBar() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-brandBlue/35 bg-navy-deep/95 backdrop-blur-md p-2.5 shadow-[0_-8px_24px_rgba(2,10,24,0.6)] sm:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={SITE.phoneHref}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-brandRed px-3 py-3 font-display text-xs font-extrabold text-white shadow-red-glow"
        >
          <PhoneCall className="h-4 w-4 shrink-0" />
          <span>Call {SITE.phoneDisplay}</span>
        </a>
        <button
          type="button"
          onClick={() => openQuoteModal()}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-brandBlue px-3 py-3 font-display text-xs font-bold text-white shadow-blue-glow"
        >
          <FileText className="h-4 w-4 shrink-0" />
          <span>Free Quote</span>
        </button>
      </div>
    </div>
  );
}
