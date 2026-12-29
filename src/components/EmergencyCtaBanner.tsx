"use client";

import { AlertTriangle, PhoneCall, Send } from "lucide-react";
import { SITE } from "@/data/site";
import { useQuoteModal } from "./QuoteModalContext";

export function EmergencyCtaBanner() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section className="relative overflow-hidden border-b border-electric/30 bg-[#080B08] py-14 sm:py-16">
      {/* Electric Green Accent Lighting */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(57,255,20,0.14)_0%,transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-electric/45 bg-obsidian/90 p-7 sm:p-10 lg:p-12 shadow-electric-md">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-electric/45 bg-electric/15 px-3.5 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-electric">
                <AlertTriangle className="h-3.5 w-3.5" />
                24-Hour Emergency Extraction Support
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white leading-tight">
                Kitchen Extraction Stopped? Don&apos;t Lose Service. Call{" "}
                <a
                  href={SITE.phoneHref}
                  className="text-electric underline decoration-electric/40 underline-offset-4 hover:text-electric-bright whitespace-nowrap"
                >
                  {SITE.phoneDisplay}
                </a>{" "}
                Now for Immediate Engineer Availability.
              </h2>

              <p className="text-sm sm:text-base text-zinc-300">
                Direct line to our commercial fan dispatch desk — no call
                centres, rapid fault triage, and mobile engineers on standby
                across England &amp; Wales.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-electric px-7 py-4 font-display text-base font-extrabold text-obsidian animate-pulse-electric transition hover:bg-electric-bright"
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
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-graphite px-7 py-3.5 font-display text-sm font-bold text-white transition hover:border-electric hover:text-electric"
              >
                <Send className="h-4 w-4 text-electric" />
                <span>Request Urgent Callback</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
