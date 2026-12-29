"use client";

import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  MapPin,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { CASE_STUDIES } from "@/data/site";
import { useQuoteModal } from "./QuoteModalContext";

const PROMISE_PILLARS = [
  {
    icon: ClipboardCheck,
    title: "Upfront Written Quotes",
    text: "Clear breakdown diagnostics and transparent repair pricing before any major parts are fitted.",
  },
  {
    icon: Clock,
    title: "Out-of-Hours Scheduling",
    text: "Overnight & early-morning cleans and fan swaps available so you never lose covers.",
  },
  {
    icon: ShieldCheck,
    title: "£5M Fully Insured",
    text: "Comprehensive commercial liability cover for restaurants, hotels, rooftops & plant rooms.",
  },
  {
    icon: Wrench,
    title: "Repair-First Honesty",
    text: "We repair bearings, capacitors, and controllers whenever safe — never pushing unnecessary replacements.",
  },
];

export function CaseStudiesSection() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section className="border-b border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-brandBlue-soft border border-brandBlue/25 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-brandBlue">
              Proven Field Engineering
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-black tracking-tight text-navy">
              Recent Commercial Call-Outs &amp; Case Studies
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Real extraction challenges solved for restaurants, hotels, and
              commercial kitchens across England &amp; Wales — engineered to
              protect trading hours and insurance compliance.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="inline-flex items-center gap-2 self-start lg:self-auto rounded-xl bg-navy px-5 py-3 font-display text-sm font-bold text-white transition hover:bg-brandBlue"
          >
            <span>Discuss Your Kitchen Extraction</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* 3 Case Study Cards */}
        <div className="grid gap-7 lg:grid-cols-3">
          {CASE_STUDIES.map((study) => {
            const isRed = study.tagVariant === "red";
            return (
              <article
                key={study.id}
                className="flex flex-col overflow-hidden rounded-2xl premium-card"
              >
                <div className="relative h-48 overflow-hidden bg-navy">
                  <img
                    src={study.image}
                    alt={study.imageAlt}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/25 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-white ${
                        isRed ? "bg-brandRed" : "bg-brandBlue"
                      }`}
                    >
                      {study.serviceTag}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center gap-1.5 text-xs font-semibold text-white">
                    <MapPin className="h-3.5 w-3.5 text-brandBlue-light shrink-0" />
                    <span>
                      {study.location} • {study.venue}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-navy leading-snug">
                      {study.title}
                    </h3>

                    <div className="mt-4 space-y-3 text-xs sm:text-sm">
                      <div>
                        <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-brandRed">
                          The Fault
                        </span>
                        <p className="mt-0.5 text-slate-600 leading-relaxed">
                          {study.challenge}
                        </p>
                      </div>
                      <div>
                        <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-brandBlue">
                          Engineering Fix
                        </span>
                        <p className="mt-0.5 text-slate-600 leading-relaxed">
                          {study.solution}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl bg-surface border border-slate-200 p-3.5 flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brandBlue mt-0.5" />
                    <p className="text-xs font-bold text-navy leading-relaxed">
                      {study.result}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* 4-Point Transparent Engineering Promise Bar */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROMISE_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-surface p-5"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-white">
                  <Icon className="h-5 w-5 text-brandBlue-light" />
                </div>
                <h3 className="font-display text-sm sm:text-base font-extrabold text-navy">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
