"use client";

import {
  ArrowRight,
  Award,
  Clock,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { HERO_TRUST_BADGES, KEY_METRICS, SITE } from "@/data/site";
import { useQuoteModal } from "./QuoteModalContext";

const BADGE_ICONS = [Clock, MapPin, ShieldCheck, Award];

export function HeroSection() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section className="relative bg-surface">
      {/* Main Midnight Navy Architectural Hero Canvas */}
      <div className="relative overflow-hidden bg-navy blueprint-grid pb-24 pt-12 sm:pb-28 sm:pt-16 lg:pb-32 lg:pt-20">
        <div
          className="pointer-events-none absolute inset-0 navy-hero-glow"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy & Conversion Stack */}
            <div className="lg:col-span-7 space-y-6">
              {/* Live Dispatch Pill */}
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-sm px-4 py-1.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-brandRed opacity-85 animate-beacon-ping" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brandRed" />
                </span>
                <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white">
                  24/7 Commercial Extraction Dispatch Active
                </span>
                <span className="hidden sm:inline text-white/30">|</span>
                <span className="hidden sm:inline font-mono text-[11px] font-semibold text-brandBlue-light">
                  England &amp; Wales
                </span>
              </div>

              {/* Monumental Display Headline */}
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl xl:text-[54px] font-black tracking-tight text-white leading-[1.07]">
                Commercial Extractor Fan Repairs &amp; Cleaning{" "}
                <span className="text-brandBlue-light">
                  Across England &amp; Wales
                </span>
              </h1>

              {/* Subheading */}
              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200">
                24-Hour Emergency Breakdown Support, Fault Diagnosis &amp; TR19®
                Compliant Extraction Cleaning for Commercial Kitchens,
                Restaurants, Hotels &amp; Takeaways.
              </p>

              {/* High-Contrast Dual Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    openQuoteModal({
                      serviceType: "24-Hour Emergency Extractor Fan Repair",
                      urgency: "Emergency — Immediate Dispatch Needed",
                    })
                  }
                  className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-brandRed px-6 py-4 font-display text-sm sm:text-base font-extrabold tracking-tight text-white shadow-red-glow animate-pulse-red transition hover:bg-brandRed-dark"
                >
                  <PhoneCall className="h-5 w-5 shrink-0" />
                  <span>Request Emergency Repair (24/7)</span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    openQuoteModal({
                      serviceType: "Commercial Fan Repair & Replacement",
                      urgency: "Planned — Schedule Within 7 Days",
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/30 bg-white/[0.06] px-6 py-4 font-display text-sm sm:text-base font-bold text-white backdrop-blur-sm transition hover:border-brandBlue-light hover:bg-brandBlue hover:text-white"
                >
                  <span>Get a Free Quote</span>
                </button>
              </div>

              {/* Direct Call Line */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-sm text-slate-300">
                <span>Kitchen extraction down right now? Speak direct:</span>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center gap-1.5 font-mono text-base font-extrabold text-white underline decoration-brandRed decoration-2 underline-offset-4 transition hover:text-brandBlue-light"
                >
                  <PhoneCall className="h-4 w-4 text-brandRed-light" />
                  {SITE.phoneDisplay}
                </a>
              </div>

              {/* 4 Trust Badges */}
              <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
                {HERO_TRUST_BADGES.map((badge, index) => {
                  const Icon = BADGE_ICONS[index];
                  return (
                    <div
                      key={badge.label}
                      className="rounded-xl border border-white/12 bg-white/[0.05] backdrop-blur-sm p-3.5 transition hover:border-brandBlue/60 hover:bg-white/[0.08]"
                    >
                      <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brandBlue/20 border border-brandBlue/40 text-brandBlue-light">
                        <Icon className="h-4 w-4" />
                      </div>
                      <p className="font-display text-xs font-bold leading-snug text-white">
                        {badge.label}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-300 leading-tight">
                        {badge.sublabel}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Framed Industrial Visual Composition */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl border border-white/15 bg-navy-mid/80 p-2.5 shadow-2xl">
                {/* Architectural Brand Corner Accents */}
                <span
                  className="pointer-events-none absolute -top-0.5 -left-0.5 h-8 w-8 rounded-tl-2xl border-t-[3px] border-l-[3px] border-brandBlue"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute -bottom-0.5 -right-0.5 h-8 w-8 rounded-br-2xl border-b-[3px] border-r-[3px] border-brandRed"
                  aria-hidden="true"
                />

                <div className="relative overflow-hidden rounded-xl bg-navy-dark aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/4.3]">
                  <img
                    src="/images/hero-engineer.jpg"
                    alt="Specialist commercial kitchen extraction engineer in safety gear inspecting and servicing an industrial stainless steel extractor fan"
                    className="h-full w-full object-cover object-center"
                  />

                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Top Floating Badges */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-navy/90 backdrop-blur-md px-3 py-1.5 font-mono text-[11px] font-bold text-white shadow-md">
                      <Wrench className="h-3.5 w-3.5 text-brandBlue-light" />
                      COMMERCIAL EXTRACTION ENGINEERS
                    </span>
                    <span className="rounded-lg bg-brandBlue px-2.5 py-1.5 font-mono text-[11px] font-extrabold text-white shadow-md">
                      TR19®
                    </span>
                  </div>

                  {/* Crisp White Floating Dispatch Overlay Card */}
                  <div className="absolute inset-x-3.5 bottom-3.5 rounded-xl bg-white p-4 shadow-xl border border-slate-200">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-brandRed">
                          24-Hour Emergency Hotline
                        </p>
                        <a
                          href={SITE.phoneHref}
                          className="mt-0.5 block font-mono text-xl sm:text-2xl font-black text-navy transition hover:text-brandBlue"
                        >
                          {SITE.phoneDisplay}
                        </a>
                      </div>
                      <a
                        href={SITE.phoneHref}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-brandRed px-4 py-2.5 font-display text-xs font-extrabold text-white shadow-red-glow transition hover:bg-brandRed-dark"
                      >
                        <PhoneCall className="h-3.5 w-3.5" />
                        Call Now
                      </a>
                    </div>

                    <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-200 pt-2.5 text-center">
                      <div>
                        <p className="font-mono text-xs font-extrabold text-navy">
                          24/7
                        </p>
                        <p className="text-[10px] font-medium text-slate-500">
                          Rapid Dispatch
                        </p>
                      </div>
                      <div className="border-x border-slate-200">
                        <p className="font-mono text-xs font-extrabold text-brandBlue">
                          1Φ &amp; 3Φ
                        </p>
                        <p className="text-[10px] font-medium text-slate-500">
                          All Fan Makes
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-xs font-extrabold text-brandRed">
                          UK Wide
                        </p>
                        <p className="text-[10px] font-medium text-slate-500">
                          Eng &amp; Wales
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Floating White Metrics Strip bridging Navy Hero to Light Grey Surface */}
      <div className="relative z-10 mx-auto -mt-12 max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 shadow-card-elevated lg:grid-cols-4">
          {KEY_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className="bg-white p-5 sm:p-6 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-display text-2xl sm:text-3xl font-black tracking-tight ${
                    idx === 0
                      ? "text-brandRed"
                      : idx === 2
                        ? "text-brandBlue"
                        : "text-navy"
                  }`}
                >
                  {metric.value}
                </span>
                <span
                  className={`h-2 w-2 rounded-full ${
                    idx === 0 ? "bg-brandRed" : "bg-brandBlue"
                  }`}
                />
              </div>
              <div className="mt-2">
                <p className="font-display text-xs sm:text-sm font-bold text-navy">
                  {metric.label}
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs text-slate-500">
                  {metric.subtext}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
