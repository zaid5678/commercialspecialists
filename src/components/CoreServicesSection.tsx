"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Fan,
  PhoneCall,
  Sparkles,
  Wrench,
  Zap,
} from "lucide-react";
import { CORE_SERVICES, SITE } from "@/data/site";
import { useQuoteModal } from "./QuoteModalContext";

const SERVICE_ICONS = [Zap, Sparkles, Wrench];

export function CoreServicesSection() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      id="services"
      className="relative border-b border-white/10 bg-obsidian py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-electric/30 bg-electric/10 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-electric">
              <Fan className="h-3.5 w-3.5" />
              Specialist Commercial Services
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-black tracking-tight text-white">
              End-to-End Commercial Extractor Fan Engineering
            </h2>
            <p className="mt-3 text-base text-zinc-400 leading-relaxed">
              Whether your kitchen extraction has failed mid-service, requires
              TR19® compliant grease hygiene cleaning, or needs precision
              bearing, motor, and controller upgrades — we keep your site
              compliant and operational.
            </p>
          </div>

          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-2 self-start lg:self-auto rounded-xl border border-electric/40 bg-electric/10 px-4 py-3 font-mono text-xs sm:text-sm font-bold text-electric transition hover:bg-electric hover:text-obsidian"
          >
            <PhoneCall className="h-4 w-4" />
            Direct Engineer Desk: {SITE.phoneDisplay}
          </a>
        </div>

        {/* Three Core Service Cards */}
        <div className="grid gap-6 lg:grid-cols-3">
          {CORE_SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[idx];
            const isPrimaryEmergency = service.badgeVariant === "electric";

            return (
              <article
                key={service.id}
                className={`relative flex flex-col justify-between rounded-2xl p-6 sm:p-8 card-surface card-surface-hover ${
                  isPrimaryEmergency
                    ? "border-electric/45 ring-1 ring-electric/20"
                    : ""
                }`}
              >
                {/* Top Accent Bar */}
                <div
                  className={`absolute inset-x-0 top-0 h-1 rounded-t-2xl ${
                    isPrimaryEmergency
                      ? "bg-gradient-to-r from-electric via-electric-bright to-electric"
                      : "bg-gradient-to-r from-white/10 via-white/25 to-white/10"
                  }`}
                  aria-hidden="true"
                />

                <div>
                  {/* Card Header: Icon + Requested Badge/Tag */}
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl border ${
                        isPrimaryEmergency
                          ? "border-electric/50 bg-electric/15 text-electric"
                          : "border-white/15 bg-obsidian text-electric"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>

                    {isPrimaryEmergency ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-electric px-3.5 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-obsidian shadow-electric-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-obsidian" />
                        {service.badge}
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full border border-electric/35 bg-electric/10 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-electric">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  {/* Card Title */}
                  <h3 className="mt-6 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                    {service.title}
                  </h3>

                  {/* Summary */}
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {service.summary}
                  </p>

                  {/* Bullet Points */}
                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                    {service.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm font-medium text-zinc-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer Metrics + Action CTA */}
                <div className="mt-8 pt-5 border-t border-white/10 space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-500 uppercase tracking-wider font-mono">
                      {service.metrics.label}
                    </span>
                    <span className="font-mono font-bold text-zinc-200">
                      {service.metrics.value}
                    </span>
                  </div>

                  {service.ctaType === "call" ? (
                    <a
                      href={SITE.phoneHref}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-electric px-5 py-3.5 font-display text-sm font-extrabold text-obsidian shadow-electric-sm transition hover:bg-electric-bright hover:shadow-electric-md"
                    >
                      <PhoneCall className="h-4 w-4" />
                      <span>{service.ctaLabel}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        openQuoteModal({
                          serviceType: service.quoteServiceValue,
                          urgency: service.quoteUrgencyValue,
                        })
                      }
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-electric/50 bg-electric/10 px-5 py-3.5 font-display text-sm font-extrabold text-electric transition hover:bg-electric hover:text-obsidian"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}

                  <Link
                    href={service.href}
                    className="flex items-center justify-center gap-1.5 text-xs font-semibold text-zinc-400 transition hover:text-white"
                  >
                    <span>View full service specifications</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
