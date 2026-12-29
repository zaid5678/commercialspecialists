"use client";

import { AlertTriangle, PhoneCall, Send } from "lucide-react";
import { SITE } from "@/data/site";
import { useQuoteModal } from "./QuoteModalContext";

export function EmergencyCtaBanner() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section className="relative overflow-hidden bg-brandRed py-14 sm:py-16 text-white">
      {/* Architectural Navy Geometric Accent */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-navy/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 -bottom-24 h-80 w-80 rounded-full bg-navy/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/20 bg-navy/90 backdrop-blur-sm p-7 sm:p-10 lg:p-12 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-brandRed px-3.5 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-white">
                <AlertTriangle className="h-3.5 w-3.5" />
                24-Hour Emergency Extraction Support
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white leading-tight">
                Kitchen Extraction Stopped? Don&apos;t Lose Service. Call{" "}
                <a
                  href={SITE.phoneHref}
                  className="text-brandBlue-light underline decoration-brandRed decoration-2 underline-offset-4 hover:text-white whitespace-nowrap"
                >
                  {SITE.phoneDisplay}
                </a>{" "}
                Now for Immediate Engineer Availability.
              </h2>

              <p className="text-sm sm:text-base text-slate-300">
                Direct line to our commercial extraction dispatch desk — no call
                centres, rapid fault triage, and mobile engineers on standby
                across England &amp; Wales.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-brandRed px-7 py-4 font-display text-base font-extrabold text-white shadow-red-glow animate-pulse-red transition hover:bg-brandRed-dark"
              >
                <PhoneCall className="h-5 w-5" />
                <span>Call {SITE.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() =>
                  openQuoteModal({
                    serviceType: "24-Hour Emergency Extractor Fan Repair",
                    urgency: "Emergency — Immediate Dispatch Needed",
                  })
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-7 py-3.5 font-display text-sm font-bold text-white transition hover:bg-brandBlue hover:border-brandBlue"
              >
                <Send className="h-4 w-4" />
                <span>Request Urgent Callback</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
