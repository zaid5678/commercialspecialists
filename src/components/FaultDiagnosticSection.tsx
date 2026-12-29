"use client";

import { useState } from "react";
import {
  Activity,
  AlertOctagon,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  ShieldAlert,
  Wrench,
} from "lucide-react";
import { FAN_TYPES_SUPPORTED, FAULT_SYMPTOMS, SITE } from "@/data/site";
import { useQuoteModal } from "./QuoteModalContext";

export function FaultDiagnosticSection() {
  const { openQuoteModal } = useQuoteModal();
  const [activeId, setActiveId] = useState(FAULT_SYMPTOMS[0].id);

  const activeSymptom =
    FAULT_SYMPTOMS.find((item) => item.id === activeId) ?? FAULT_SYMPTOMS[0];

  return (
    <section className="relative border-b border-white/10 bg-graphite py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Engineering Fault Triage */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-electric/30 bg-electric/10 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-electric">
                <Activity className="h-3.5 w-3.5" />
                Rapid Fault Triage
              </div>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl font-black tracking-tight text-white">
                Diagnosing Commercial Kitchen Fan Faults Fast
              </h2>
              <p className="mt-3 text-base text-zinc-400 leading-relaxed">
                Select the symptom affecting your canopy or extraction system to
                see likely mechanical or electrical causes and immediate safe
                steps before our engineer arrives.
              </p>
            </div>

            {/* Symptom Selector Pills */}
            <div
              role="tablist"
              aria-label="Extractor fan fault symptoms"
              className="flex flex-wrap gap-2"
            >
              {FAULT_SYMPTOMS.map((item) => {
                const selected = item.id === activeSymptom.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveId(item.id)}
                    className={`rounded-lg border px-3.5 py-2.5 text-left text-xs sm:text-sm font-semibold transition ${
                      selected
                        ? "border-electric bg-electric text-obsidian shadow-electric-sm"
                        : "border-white/12 bg-obsidian/80 text-zinc-300 hover:border-electric/45 hover:text-white"
                    }`}
                  >
                    {item.symptom}
                  </button>
                );
              })}
            </div>

            {/* Diagnostic Readout Card */}
            <div className="rounded-2xl border border-white/12 bg-obsidian p-6 sm:p-7 shadow-card-dark">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <h3 className="font-display text-lg sm:text-xl font-extrabold text-white">
                  {activeSymptom.symptom}
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${
                    activeSymptom.severity.startsWith("CRITICAL")
                      ? "bg-red-500/15 text-red-300 border border-red-500/35"
                      : "bg-electric/15 text-electric border border-electric/35"
                  }`}
                >
                  <AlertOctagon className="h-3.5 w-3.5" />
                  {activeSymptom.severity}
                </span>
              </div>

              <div className="mt-5 space-y-5">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-zinc-400">
                    Common Engineering Root Causes
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {activeSymptom.likelyCauses.map((cause) => (
                      <li
                        key={cause}
                        className="flex items-start gap-2.5 text-sm text-zinc-200"
                      >
                        <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                        <span>{cause}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-electric/25 bg-electric/[0.06] p-4">
                  <div className="flex items-start gap-3">
                    <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-electric" />
                    <div>
                      <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-electric">
                        Immediate Site Safety Advice
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-200">
                        {activeSymptom.immediateAction}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <a
                    href={SITE.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-electric px-5 py-3 font-display text-sm font-extrabold text-obsidian transition hover:bg-electric-bright"
                  >
                    <PhoneCall className="h-4 w-4" />
                    Call Dispatch: {SITE.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      openQuoteModal({
                        serviceType: activeSymptom.recommendedService,
                        urgency: activeSymptom.severity.startsWith("CRITICAL")
                          ? "Emergency — Immediate Dispatch Needed"
                          : "Urgent — Within 24–48 Hours",
                        notes: `Reported symptom: ${activeSymptom.symptom}`,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-graphite px-5 py-3 font-display text-sm font-bold text-white transition hover:border-electric hover:text-electric"
                  >
                    <span>Book Engineer Visit</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Industrial Photography & Equipment Matrix */}
          <div className="lg:col-span-5 space-y-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {/* Photo 1: TR19 Cleaning */}
              <figure className="group relative overflow-hidden rounded-2xl border border-white/12 bg-obsidian">
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src="/images/tr19-cleaning.jpg"
                    alt="Spotless freshly degreased stainless steel commercial kitchen centrifugal extractor fan impeller during TR19 hygiene inspection"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-3 border-t border-white/10 bg-obsidian/95 px-4 py-3">
                  <div>
                    <p className="font-display text-xs font-bold text-white">
                      TR19® Fan Blade &amp; Casing Degreasing
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      Restored airflow, lower fire risk &amp; compliance reports
                    </p>
                  </div>
                  <span className="shrink-0 rounded bg-electric/15 border border-electric/30 px-2 py-0.5 font-mono text-[10px] font-bold text-electric">
                    HYGIENE
                  </span>
                </figcaption>
              </figure>

              {/* Photo 2: Motor & Controller Diagnostics */}
              <figure className="group relative overflow-hidden rounded-2xl border border-white/12 bg-obsidian">
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src="/images/motor-repair.jpg"
                    alt="Commercial extraction engineer testing a three-phase fan motor terminal box and speed controller with precision multimeter"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-3 border-t border-white/10 bg-obsidian/95 px-4 py-3">
                  <div>
                    <p className="font-display text-xs font-bold text-white">
                      Motor, Bearing &amp; Speed Controller Repairs
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      Precision testing on 1-phase &amp; 3-phase extraction
                      drives
                    </p>
                  </div>
                  <span className="shrink-0 rounded bg-electric/15 border border-electric/30 px-2 py-0.5 font-mono text-[10px] font-bold text-electric">
                    DIAGNOSTICS
                  </span>
                </figcaption>
              </figure>
            </div>

            {/* Supported Hardware Matrix */}
            <div className="rounded-2xl border border-white/10 bg-obsidian p-5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-electric">
                Systems &amp; Hardware We Service
              </p>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {FAN_TYPES_SUPPORTED.map((fanType) => (
                  <div
                    key={fanType}
                    className="flex items-center gap-2 text-xs text-zinc-300"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-electric" />
                    <span>{fanType}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
