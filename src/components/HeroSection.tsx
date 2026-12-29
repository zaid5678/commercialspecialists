"use client";

import {
  ArrowRight,
  Clock,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Award,
  Wrench,
} from "lucide-react";
import { HERO_TRUST_BADGES, SITE } from "@/data/site";
import { useQuoteModal } from "./QuoteModalContext";

const BADGE_ICONS = [Clock, MapPin, ShieldCheck, Award];

export function HeroSection() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-obsidian engineering-grid">
      {/* Subtle architectural green glow */}
      <div
        className="pointer-events-none absolute inset-0 electric-radial-glow"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-electric/[0.04] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy & Conversion Stack */}
          <div className="lg:col-span-7 space-y-6">
            {/* Engineering Dispatch Status Pill */}
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-electric/35 bg-electric/[0.08] px-4 py-1.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-electric opacity-80 animate-beacon-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-electric" />
              </span>
              <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider text-electric">
                24/7 Commercial Extraction Dispatch Active
              </span>
              <span className="hidden sm:inline text-zinc-600">|</span>
              <span className="hidden sm:inline font-mono text-[11px] text-zinc-300">
                England &amp; Wales
              </span>
            </div>

            {/* Exact High-Impact Headline */}
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl xl:text-[54px] font-black tracking-tight text-white leading-[1.08]">
              Commercial Extractor Fan Repairs &amp; Cleaning{" "}
              <span className="text-electric">Across England &amp; Wales</span>
            </h1>

            {/* Exact Subheading */}
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-300">
              24-Hour Emergency Breakdown Support, Fault Diagnosis &amp; TR19®
              Compliant Extraction Cleaning for Commercial Kitchens,
              Restaurants, Hotels &amp; Takeaways.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() =>
                  openQuoteModal({
                    serviceType: "24-Hour Emergency Extractor Fan Repair",
                    urgency: "Emergency — Immediate Dispatch Needed",
                  })
                }
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-electric px-6 py-4 font-display text-sm sm:text-base font-extrabold tracking-tight text-obsidian shadow-electric-sm animate-pulse-electric transition hover:bg-electric-bright hover:shadow-electric-md"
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
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/25 bg-white/[0.03] px-6 py-4 font-display text-sm sm:text-base font-bold text-white transition hover:border-electric hover:bg-electric/[0.06] hover:text-electric"
              >
                <span>Get a Free Quote</span>
              </button>
            </div>

            {/* Direct Phone Dispatch Shortcut */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-sm text-zinc-400">
              <span>Need an engineer right now? Call direct:</span>
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-1.5 font-mono text-base font-extrabold text-white transition hover:text-electric"
              >
                <PhoneCall className="h-4 w-4 text-electric" />
                {SITE.phoneDisplay}
              </a>
            </div>

            {/* 4 Quick Trust Badges */}
            <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
              {HERO_TRUST_BADGES.map((badge, index) => {
                const Icon = BADGE_ICONS[index];
                return (
                  <div
                    key={badge.label}
                    className="rounded-xl border border-white/10 bg-graphite/90 p-3.5 transition hover:border-electric/40"
                  >
                    <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-electric/30 bg-electric/10 text-electric">
                      <Icon className="h-4 w-4" />
                    </div>
                    <p className="font-display text-xs font-bold leading-snug text-white">
                      {badge.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-zinc-400 leading-tight">
                      {badge.sublabel}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Industrial Engineer Showcase Frame */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-white/15 bg-graphite p-2.5 shadow-card-dark">
              {/* Architectural Corner Accents */}
              <span
                className="pointer-events-none absolute -top-px -left-px h-6 w-6 rounded-tl-2xl border-t-2 border-l-2 border-electric"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute -bottom-px -right-px h-6 w-6 rounded-br-2xl border-b-2 border-r-2 border-electric"
                aria-hidden="true"
              />

              {/* Photograph Container */}
              <div className="relative overflow-hidden rounded-xl bg-obsidian aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/4.4]">
                <img
                  src="/images/hero-engineer.jpg"
                  alt="Specialist commercial kitchen extraction engineer in safety gear inspecting and servicing an industrial stainless steel extractor fan with diagnostic tools"
                  className="h-full w-full object-cover object-center"
                />

                {/* Subtle Dark Gradient Vignette for Telemetry Legibility */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/25 to-transparent"
                  aria-hidden="true"
                />

                {/* Top Floating Badge */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-obsidian/85 backdrop-blur-md px-3 py-1.5 font-mono text-[11px] font-bold text-white">
                    <Wrench className="h-3.5 w-3.5 text-electric" />
                    SPECIALIST EXTRACTION ENGINEERS
                  </span>
                  <span className="rounded-lg border border-electric/45 bg-obsidian/90 backdrop-blur-md px-2.5 py-1.5 font-mono text-[11px] font-extrabold text-electric">
                    TR19®
                  </span>
                </div>

                {/* Bottom Overlay Engineering Dispatch Bar */}
                <div className="absolute inset-x-3.5 bottom-3.5 rounded-xl border border-white/15 bg-obsidian/90 backdrop-blur-md p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-electric">
                        Immediate Emergency Breakdown Line
                      </p>
                      <a
                        href={SITE.phoneHref}
                        className="mt-0.5 block font-mono text-xl sm:text-2xl font-extrabold text-white transition hover:text-electric"
                      >
                        {SITE.phoneDisplay}
                      </a>
                    </div>
                    <a
                      href={SITE.phoneHref}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-electric px-3.5 py-2.5 font-display text-xs font-extrabold text-obsidian transition hover:bg-electric-bright"
                    >
                      <PhoneCall className="h-3.5 w-3.5" />
                      Call Now
                    </a>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 text-center">
                    <div>
                      <p className="font-mono text-xs font-bold text-white">
                        24/7
                      </p>
                      <p className="text-[10px] text-zinc-400">Dispatch</p>
                    </div>
                    <div className="border-x border-white/10">
                      <p className="font-mono text-xs font-bold text-white">
                        1Φ &amp; 3Φ
                      </p>
                      <p className="text-[10px] text-zinc-400">All Systems</p>
                    </div>
                    <div>
                      <p className="font-mono text-xs font-bold text-electric">
                        UK Wide
                      </p>
                      <p className="text-[10px] text-zinc-400">Eng &amp; Wales</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
