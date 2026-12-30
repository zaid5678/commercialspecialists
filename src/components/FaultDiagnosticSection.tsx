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
    <section className="relative overflow-hidden border-b border-brandBlue/25 bg-navy blueprint-grid py-16 sm:py-24 text-white">
      <div
        className="pointer-events-none absolute inset-0 blue-radial-glow opacity-70"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Engineering Fault Triage */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-brandBlue/45 bg-brandBlue/20 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-brandBlue-light">
                <Activity className="h-3.5 w-3.5" />
                Interactive Fault Diagnostic Tool
              </div>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl font-black tracking-tight text-white">
                Diagnosing Commercial Kitchen Fan Faults Fast
              </h2>
              <p className="mt-3 text-base text-surface-muted leading-relaxed">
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
                        : "border-brandBlue/25 bg-navy-band text-surface hover:border-brandBlue hover:bg-navy-card hover:text-white"
                    }`}
                  >
                    {item.symptom}
                  </button>
                );
              })}
            </div>

            {/* Elevated Deep Royal Blue Diagnostic Readout Panel */}
            <div className="rounded-2xl blue-panel p-6 sm:p-8 text-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brandBlue/25 pb-4">
                <h3 className="font-display text-lg sm:text-xl font-black text-white">
                  {activeSymptom.symptom}
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider ${
                    isCritical
                      ? "bg-brandRed text-white"
                      : "bg-brandBlue/25 text-brandBlue-light border border-brandBlue/45"
                  }`}
                >
                  <AlertOctagon className="h-3.5 w-3.5" />
                  {activeSymptom.severity}
                </span>
              </div>

              <div className="mt-5 space-y-5">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-brandBlue-light">
                    Common Engineering Root Causes
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {activeSymptom.likelyCauses.map((cause) => (
                      <li
                        key={cause}
                        className="flex items-start gap-2.5 text-sm font-medium text-surface"
                      >
                        <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-brandBlue-light" />
                        <span>{cause}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-brandRed/45 bg-brandRed/15 p-4">
                    <div className="flex items-start gap-2.5">
                      <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-brandRed-light" />
                      <div>
                        <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-brandRed-light">
                          Immediate Site Safety
                        </p>
                        <p className="mt-1 text-xs sm:text-sm leading-relaxed text-surface">
                          {activeSymptom.immediateAction}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-brandBlue/40 bg-brandBlue/15 p-4">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brandBlue-light" />
                      <div>
                        <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-brandBlue-light">
                          Typical Engineering Fix
                        </p>
                        <p className="mt-1 text-xs sm:text-sm leading-relaxed text-surface">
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
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-brandBlue px-5 py-3.5 font-display text-sm font-bold text-white shadow-blue-glow transition hover:bg-brandBlue-dark"
                  >
                    <span>Book Engineer Diagnosis</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Van-Stocked Spares & Supported Fans */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl blue-panel p-6">
              <div className="flex items-center gap-3 border-b border-brandBlue/25 pb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brandBlue text-white shadow-blue-glow">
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
                    className="flex items-start gap-2.5 text-sm text-surface"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brandBlue-light" />
                    <span>{part}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Supported Extraction Fans — Updated Heading */}
            <div className="rounded-2xl blue-panel p-6">
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-brandBlue-light">
                Extraction Fans We Service
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {FAN_TYPES_SUPPORTED.map((fanType) => (
                  <div
                    key={fanType}
                    className="flex items-center gap-2 rounded-lg border border-brandBlue/25 bg-navy-band px-3 py-2 text-xs font-medium text-surface"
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
