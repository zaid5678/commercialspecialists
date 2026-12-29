"use client";

import { useState } from "react";
import {
  Activity,
  AlertOctagon,
  ArrowRight,
  CheckCircle2,
  PackageCheck,
  PhoneCall,
  ShieldAlert,
  Wrench,
} from "lucide-react";
import {
  FAN_TYPES_SUPPORTED,
  FAULT_SYMPTOMS,
  SITE,
  VAN_STOCK_SPARES,
} from "@/data/site";
import { useQuoteModal } from "./QuoteModalContext";

export function FaultDiagnosticSection() {
  const { openQuoteModal } = useQuoteModal();
  const [activeId, setActiveId] = useState(FAULT_SYMPTOMS[0].id);

  const activeSymptom =
    FAULT_SYMPTOMS.find((item) => item.id === activeId) ?? FAULT_SYMPTOMS[0];

  const isCritical = activeSymptom.severity.startsWith("CRITICAL");

  return (
    <section className="relative overflow-hidden bg-navy blueprint-grid py-16 sm:py-24 text-white">
      <div
        className="pointer-events-none absolute inset-0 navy-hero-glow opacity-75"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Engineering Fault Triage */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-brandBlue/40 bg-brandBlue/15 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-brandBlue-light">
                <Activity className="h-3.5 w-3.5" />
                Interactive Fault Diagnostic Tool
              </div>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl font-black tracking-tight text-white">
                Diagnosing Commercial Kitchen Fan Faults Fast
              </h2>
              <p className="mt-3 text-base text-slate-300 leading-relaxed">
                Select the fault symptom affecting your canopy or extraction
                system to view likely mechanical or electrical root causes,
                immediate safety guidance, and our typical first-visit repair
                path.
              </p>
            </div>

            {/* Symptom Selector Tabs */}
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
                    className={`rounded-lg border px-3.5 py-2.5 text-left text-xs sm:text-sm font-bold transition ${
                      selected
                        ? "border-brandBlue bg-brandBlue text-white shadow-blue-glow"
                        : "border-white/15 bg-white/[0.06] text-slate-200 hover:border-brandBlue-light hover:bg-white/[0.1] hover:text-white"
                    }`}
                  >
                    {item.symptom}
                  </button>
                );
              })}
            </div>

            {/* Crisp Pure White Diagnostic Readout Panel */}
            <div className="rounded-2xl bg-white p-6 sm:p-8 text-navy shadow-2xl border border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <h3 className="font-display text-lg sm:text-xl font-black text-navy">
                  {activeSymptom.symptom}
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider ${
                    isCritical
                      ? "bg-brandRed text-white"
                      : "bg-brandBlue-soft text-brandBlue border border-brandBlue/30"
                  }`}
                >
                  <AlertOctagon className="h-3.5 w-3.5" />
                  {activeSymptom.severity}
                </span>
              </div>

              <div className="mt-5 space-y-5">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-slate-500">
                    Common Engineering Root Causes
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {activeSymptom.likelyCauses.map((cause) => (
                      <li
                        key={cause}
                        className="flex items-start gap-2.5 text-sm font-medium text-navy"
                      >
                        <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-brandBlue" />
                        <span>{cause}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-brandRed/25 bg-brandRed-soft p-4">
                    <div className="flex items-start gap-2.5">
                      <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-brandRed" />
                      <div>
                        <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-brandRed">
                          Immediate Site Safety
                        </p>
                        <p className="mt-1 text-xs sm:text-sm leading-relaxed text-navy">
                          {activeSymptom.immediateAction}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-brandBlue/25 bg-brandBlue-soft p-4">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brandBlue" />
                      <div>
                        <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-brandBlue">
                          Typical Engineering Fix
                        </p>
                        <p className="mt-1 text-xs sm:text-sm leading-relaxed text-navy">
                          {activeSymptom.typicalFix}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <a
                    href={SITE.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-brandRed px-5 py-3.5 font-display text-sm font-extrabold text-white shadow-red-glow transition hover:bg-brandRed-dark"
                  >
                    <PhoneCall className="h-4 w-4" />
                    Call Dispatch: {SITE.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      openQuoteModal({
                        serviceType: activeSymptom.recommendedService,
                        urgency: isCritical
                          ? "Emergency — Immediate Dispatch Needed"
                          : "Urgent — Within 24–48 Hours",
                        notes: `Reported symptom: ${activeSymptom.symptom}`,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3.5 font-display text-sm font-bold text-white transition hover:bg-brandBlue"
                  >
                    <span>Book Engineer Diagnosis</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Van-Stocked Spares & Supported Systems */}
          <div className="lg:col-span-5 space-y-5">
            {/* Van-Stocked Spares Card */}
            <div className="rounded-2xl navy-panel p-6 shadow-xl">
              <div className="flex items-center gap-3 border-b border-white/12 pb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brandBlue text-white">
                  <PackageCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-brandBlue-light">
                    First-Visit Restoration Focus
                  </p>
                  <h3 className="font-display text-lg font-extrabold text-white">
                    Van-Stocked Critical Spares
                  </h3>
                </div>
              </div>

              <ul className="mt-4 space-y-2.5">
                {VAN_STOCK_SPARES.map((part) => (
                  <li
                    key={part}
                    className="flex items-start gap-2.5 text-sm text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brandBlue-light" />
                    <span>{part}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Supported Fan Types */}
            <div className="rounded-2xl navy-panel p-6 shadow-xl">
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-brandBlue-light">
                Extraction Hardware We Service
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {FAN_TYPES_SUPPORTED.map((fanType) => (
                  <div
                    key={fanType}
                    className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-100"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brandRed" />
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
