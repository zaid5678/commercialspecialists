"use client";

import React, { useEffect } from "react";
import { PhoneCall, X, Zap } from "lucide-react";
import { SITE } from "@/data/site";
import { QuoteForm } from "./QuoteForm";
import { useQuoteModal } from "./QuoteModalContext";

export function QuoteModal() {
  const { isOpen, prefill, closeQuoteModal } = useQuoteModal();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeQuoteModal();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeQuoteModal]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
    >
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        onClick={closeQuoteModal}
      />

      <div className="relative z-10 w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl border border-white/15 bg-graphite shadow-2xl">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/10 bg-graphite/95 backdrop-blur px-6 py-5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-electric/35 bg-electric/10 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-electric">
              <Zap className="h-3.5 w-3.5" />
              England &amp; Wales Commercial Dispatch
            </div>
            <h2
              id="quote-modal-title"
              className="mt-2 font-display text-xl sm:text-2xl font-extrabold text-white"
            >
              Request Emergency Repair or Free Quote
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-zinc-400">
              Speak directly to an extraction engineer on{" "}
              <a
                href={SITE.phoneHref}
                className="font-mono font-bold text-electric hover:underline"
              >
                {SITE.phoneDisplay}
              </a>{" "}
              or submit your site details below.
            </p>
          </div>
          <button
            type="button"
            onClick={closeQuoteModal}
            aria-label="Close quote form"
            className="rounded-lg border border-white/10 bg-obsidian p-2 text-zinc-400 transition hover:border-white/25 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          <div className="mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-white/10 bg-obsidian px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full rounded-full bg-electric opacity-75 animate-beacon-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-electric" />
              </span>
              <span className="text-xs sm:text-sm font-medium text-zinc-200">
                24/7 Emergency Engineers On Standby Now
              </span>
            </div>
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center justify-center gap-1.5 rounded-md bg-electric/15 border border-electric/40 px-3 py-1.5 font-mono text-xs font-bold text-electric transition hover:bg-electric hover:text-obsidian"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              {SITE.phoneDisplay}
            </a>
          </div>

          <QuoteForm prefill={prefill} compact />
        </div>
      </div>
    </div>
  );
}
