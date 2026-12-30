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
        className="fixed inset-0 bg-navy-deep/85 backdrop-blur-sm"
        onClick={closeQuoteModal}
      />

      <div className="relative z-10 w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl border border-brandBlue/35 bg-navy-band shadow-2xl text-white">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-brandBlue/25 bg-navy px-6 py-5">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-brandBlue/20 border border-brandBlue/40 px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-wider text-brandBlue-light">
              <Zap className="h-3.5 w-3.5" />
              England &amp; Wales Commercial Dispatch
            </div>
            <h2
              id="quote-modal-title"
              className="mt-2 font-display text-xl sm:text-2xl font-extrabold text-white"
            >
              Request Emergency Repair or Free Quote
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-surface-muted">
              Speak directly to an extraction engineer on{" "}
              <a
                href={SITE.phoneHref}
                className="font-mono font-bold text-white underline decoration-brandRed decoration-2 underline-offset-2 hover:text-brandBlue-light"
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
            className="rounded-lg border border-brandBlue/30 bg-navy-card p-2 text-surface-muted transition hover:bg-brandBlue hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          <div className="mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-brandBlue/25 bg-navy px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full rounded-full bg-brandRed opacity-75 animate-beacon-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brandRed" />
              </span>
              <span className="text-xs sm:text-sm font-semibold text-white">
                24/7 Emergency Engineers On Standby Now
              </span>
            </div>
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-brandRed px-3.5 py-2 font-mono text-xs font-bold text-white transition hover:bg-brandRed-dark"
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
