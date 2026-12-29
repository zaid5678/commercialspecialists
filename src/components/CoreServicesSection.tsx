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
import { CORE_SERVICES, FAN_MANUFACTURERS, SITE } from "@/data/site";
import { useQuoteModal } from "./QuoteModalContext";

const SERVICE_ICONS = [Zap, Sparkles, Wrench];

export function CoreServicesSection() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      id="services"
      className="relative border-b border-slate-200 bg-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-brandBlue-soft border border-brandBlue/25 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-brandBlue">
              <Fan className="h-3.5 w-3.5" />
              Specialist Commercial Services
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-black tracking-tight text-navy">
              End-to-End Commercial Extractor Fan Engineering
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              From urgent midnight motor burnouts and gas interlock lockouts to
              TR19® compliant grease hygiene cleaning and full replacement
              installations — we protect commercial kitchens across England &amp;
              Wales.
            </p>
          </div>

          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-2 self-start lg:self-auto rounded-xl border border-navy/15 bg-white px-4 py-3 font-mono text-xs sm:text-sm font-bold text-navy shadow-sm transition hover:border-brandRed hover:text-brandRed"
          >
            <PhoneCall className="h-4 w-4 text-brandRed" />
            Direct Engineer Desk: {SITE.phoneDisplay}
          </a>
        </div>

        {/* Three Photo-Backed Flagship Service Cards */}
        <div className="grid gap-7 lg:grid-cols-3">
          {CORE_SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[idx];
            const isEmergency = service.badgeVariant === "red";

            return (
              <article
                key={service.id}
                className={`group relative flex flex-col overflow-hidden rounded-2xl premium-card ${
                  isEmergency ? "ring-2 ring-brandRed/25" : ""
                }`}
              >
                {/* Top Photo Header */}
                <div className="relative h-52 overflow-hidden bg-navy">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/25 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-md ${
                        isEmergency ? "bg-brandRed" : "bg-brandBlue"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    {isEmergency ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-brandRed px-3.5 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-white shadow-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-white animate-ping" />
                        {service.badge}
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full bg-white/95 backdrop-blur px-3.5 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-navy shadow-md">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  {/* Bottom Photo Metric */}
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-white">
                    <span className="font-mono uppercase tracking-wider text-slate-200">
                      {service.metrics.label}
                    </span>
                    <span className="rounded bg-white/15 backdrop-blur-sm px-2.5 py-0.5 font-mono font-bold text-white">
                      {service.metrics.value}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-navy">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {service.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-5">
                      {service.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm font-semibold text-navy"
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isEmergency ? "text-brandRed" : "text-brandBlue"
                            }`}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="mt-7 pt-5 border-t border-slate-200 space-y-3">
                    {service.ctaType === "call" ? (
                      <a
                        href={SITE.phoneHref}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-brandRed px-5 py-3.5 font-display text-sm font-extrabold text-white shadow-red-glow transition hover:bg-brandRed-dark"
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
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3.5 font-display text-sm font-extrabold text-white transition hover:bg-brandBlue"
                      >
                        <span>{service.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    )}

                    <Link
                      href={service.href}
                      className="flex items-center justify-center gap-1.5 text-xs font-bold text-brandBlue transition hover:text-navy"
                    >
                      <span>View full service specifications</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Commercial Fan Manufacturers & Brands Strip */}
        <div className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card-soft">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-brandBlue">
                Multi-Brand Engineering Expertise
              </p>
              <h3 className="mt-1 font-display text-lg sm:text-xl font-extrabold text-navy">
                We Repair, Clean &amp; Replace All Major Commercial Fan Makes
              </h3>
            </div>
            <span className="font-mono text-xs font-semibold text-slate-500">
              Single-Phase &amp; Three-Phase • Direct &amp; Belt-Drive
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {FAN_MANUFACTURERS.map((brand) => (
              <div
                key={brand}
                className="flex items-center justify-center rounded-xl border border-slate-200 bg-surface px-3 py-3 text-center font-display text-xs sm:text-sm font-extrabold tracking-tight text-navy/85 transition hover:border-brandBlue/40 hover:bg-brandBlue-soft/50 hover:text-brandBlue"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
