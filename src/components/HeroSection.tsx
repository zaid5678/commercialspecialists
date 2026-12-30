"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  PhoneCall,
  Wrench,
  X,
  ZoomIn,
} from "lucide-react";
import { BEFORE_AFTER_WORK, SITE } from "@/data/site";
import { useQuoteModal } from "./QuoteModalContext";
import { HeroFeatureGrid } from "./HeroFeatureGrid";

interface LightboxState {
  src: string;
  alt: string;
  label: "Before" | "After";
  title: string;
  subtitle: string;
}

export function HeroSection() {
  const { openQuoteModal } = useQuoteModal();
  const [showAllWork, setShowAllWork] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  const visibleWork = showAllWork
    ? BEFORE_AFTER_WORK
    : BEFORE_AFTER_WORK.slice(0, 2);
  const hiddenCount = BEFORE_AFTER_WORK.length - 2;

  return (
    <section className="relative bg-navy-band">
      {/* Main Midnight Navy Architectural Hero Canvas */}
      <div className="relative overflow-hidden bg-navy blueprint-grid pb-24 pt-12 sm:pb-28 sm:pt-16 lg:pb-32 lg:pt-20">
        <div
          className="pointer-events-none absolute inset-0 blue-radial-glow"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy & Conversion Stack */}
            <div className="lg:col-span-7 space-y-6">
              {/* Live Dispatch Pill — Exact Requested Label */}
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-brandBlue/45 bg-brandBlue/15 backdrop-blur-sm px-4 py-1.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-brandRed opacity-85 animate-beacon-ping" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brandRed" />
                </span>
                <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white">
                  24/7 Commercial Extraction Fan Repair
                </span>
                <span className="hidden sm:inline text-white/30">|</span>
                <span className="hidden sm:inline font-mono text-[11px] font-semibold text-brandBlue-light">
                  England &amp; Wales
                </span>
              </div>

              {/* Monumental Display Headline */}
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl xl:text-[54px] font-black tracking-tight text-white leading-[1.07]">
                24/7 Commercial Kitchen Fan Repairs and Cleaning{" "}
                <span className="text-brandRed-light">
                  Across England and Wales
                </span>
              </h1>

              {/* Subheading */}
              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-surface-muted">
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
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brandBlue px-6 py-4 font-display text-sm sm:text-base font-bold text-white shadow-blue-glow transition hover:bg-brandBlue-dark"
                >
                  <span>Get a Free Quote</span>
                </button>
              </div>

              {/* Direct Call Line */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-sm text-surface-muted">
                <span>Kitchen extraction down right now? Speak direct:</span>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center gap-1.5 font-mono text-base font-extrabold text-white underline decoration-brandRed decoration-2 underline-offset-4 transition hover:text-brandBlue-light"
                >
                  <PhoneCall className="h-4 w-4 text-brandRed-light" />
                  {SITE.phoneDisplay}
                </a>
              </div>

              {/* Our Work — Before & After Showcase */}
              <div className="pt-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brandBlue/30 pb-3">
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-brandBlue-light">
                      Before &amp; After Results
                    </span>
                    <h2 className="font-display text-xl sm:text-2xl font-black tracking-tight text-white">
                      Our Work
                    </h2>
                  </div>
                  <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold">
                    <span className="rounded bg-brandRed px-2 py-0.5 text-white">
                      BEFORE
                    </span>
                    <span className="text-white/40">→</span>
                    <span className="rounded bg-brandBlue px-2 py-0.5 text-white">
                      AFTER
                    </span>
                  </div>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  {visibleWork.map((project, index) => {
                    const lazy = index >= 2;
                    return (
                      <div
                        key={project.id}
                        className="rounded-xl border border-brandBlue/35 bg-navy-band/90 p-3 shadow-navy-card"
                      >
                        <div className="grid grid-cols-2 gap-2">
                          {/* Before Photo */}
                          <button
                            type="button"
                            onClick={() =>
                              setLightbox({
                                src: project.beforeImage,
                                alt: project.beforeAlt,
                                label: "Before",
                                title: project.title,
                                subtitle: project.subtitle,
                              })
                            }
                            aria-label={`View larger Before photo: ${project.title}`}
                            className="group relative overflow-hidden rounded-lg border border-brandRed/40 bg-navy-deep aspect-[4/3] focus:outline-none focus-visible:ring-2 focus-visible:ring-brandRed"
                          >
                            <img
                              src={project.beforeImage}
                              alt={project.beforeAlt}
                              loading={lazy ? "lazy" : undefined}
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <span className="absolute top-1.5 left-1.5 rounded bg-brandRed px-1.5 py-0.5 font-mono text-[9px] font-extrabold uppercase tracking-wider text-white shadow">
                              Before
                            </span>
                            <span className="absolute bottom-1.5 right-1.5 inline-flex h-6 w-6 items-center justify-center rounded-md bg-navy-deep/80 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                              <ZoomIn className="h-3.5 w-3.5" />
                            </span>
                          </button>

                          {/* After Photo */}
                          <button
                            type="button"
                            onClick={() =>
                              setLightbox({
                                src: project.afterImage,
                                alt: project.afterAlt,
                                label: "After",
                                title: project.title,
                                subtitle: project.subtitle,
                              })
                            }
                            aria-label={`View larger After photo: ${project.title}`}
                            className="group relative overflow-hidden rounded-lg border border-brandBlue/50 bg-navy-deep aspect-[4/3] focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
                          >
                            <img
                              src={project.afterImage}
                              alt={project.afterAlt}
                              loading={lazy ? "lazy" : undefined}
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <span className="absolute top-1.5 left-1.5 rounded bg-brandBlue px-1.5 py-0.5 font-mono text-[9px] font-extrabold uppercase tracking-wider text-white shadow">
                              After
                            </span>
                            <span className="absolute bottom-1.5 right-1.5 inline-flex h-6 w-6 items-center justify-center rounded-md bg-navy-deep/80 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                              <ZoomIn className="h-3.5 w-3.5" />
                            </span>
                          </button>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between gap-2 px-0.5">
                          <p className="font-display text-xs font-extrabold text-white truncate">
                            {project.title}
                          </p>
                          <p className="text-[10px] font-mono text-brandBlue-light truncate shrink-0">
                            {project.subtitle}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {hiddenCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowAllWork((prev) => !prev)}
                    aria-expanded={showAllWork}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-brandBlue/45 bg-navy-band/90 px-4 py-3 font-display text-xs sm:text-sm font-bold text-white transition hover:border-brandBlue-light hover:bg-navy-card"
                  >
                    {showAllWork ? (
                      <>
                        <ChevronUp className="h-4 w-4 text-brandBlue-light" />
                        <span>Show Fewer</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-4 w-4 text-brandBlue-light" />
                        <span>
                          Show All {BEFORE_AFTER_WORK.length} Before &amp; After
                          Projects ({hiddenCount} More)
                        </span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Right Framed Industrial Visual Composition */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl border border-brandBlue/40 bg-navy-card p-2.5 shadow-navy-elevated">
                <span
                  className="pointer-events-none absolute -top-0.5 -left-0.5 h-8 w-8 rounded-tl-2xl border-t-[3px] border-l-[3px] border-brandBlue"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute -bottom-0.5 -right-0.5 h-8 w-8 rounded-br-2xl border-b-[3px] border-r-[3px] border-brandRed"
                  aria-hidden="true"
                />

                <div className="relative overflow-hidden rounded-xl bg-navy-deep aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/4.3]">
                  <img
                    src="/images/hero-engineer.jpg"
                    alt="Specialist commercial kitchen extraction engineer in safety gear inspecting and servicing an industrial stainless steel extractor fan"
                    className="h-full w-full object-cover object-center"
                  />

                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy/25 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Top Floating Badges */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-lg border border-brandBlue/40 bg-navy/90 backdrop-blur-md px-3 py-1.5 font-mono text-[11px] font-bold text-white shadow-md">
                      <Wrench className="h-3.5 w-3.5 text-brandBlue-light" />
                      COMMERCIAL EXTRACTION ENGINEERS
                    </span>
                    <span className="rounded-lg bg-brandBlue px-2.5 py-1.5 font-mono text-[11px] font-extrabold text-white shadow-md">
                      TR19®
                    </span>
                  </div>

                  {/* Deep Blue Floating Dispatch Overlay Card */}
                  <div className="absolute inset-x-3.5 bottom-3.5 rounded-xl border border-brandBlue/40 bg-navy/95 backdrop-blur-md p-4 shadow-2xl">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-brandRed-light">
                          24-Hour Emergency Hotline
                        </p>
                        <a
                          href={SITE.phoneHref}
                          className="mt-0.5 block font-mono text-xl sm:text-2xl font-black text-white transition hover:text-brandBlue-light"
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

                    <div className="mt-3 grid grid-cols-3 gap-2 border-t border-brandBlue/25 pt-2.5 text-center">
                      <div>
                        <p className="font-mono text-xs font-extrabold text-white">
                          24/7
                        </p>
                        <p className="text-[10px] font-medium text-surface-muted">
                          Rapid Dispatch
                        </p>
                      </div>
                      <div className="border-x border-brandBlue/25">
                        <p className="font-mono text-xs font-extrabold text-brandBlue-light">
                          1Φ &amp; 3Φ
                        </p>
                        <p className="text-[10px] font-medium text-surface-muted">
                          All Fan Makes
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-xs font-extrabold text-brandRed-light">
                          UK Wide
                        </p>
                        <p className="text-[10px] font-medium text-surface-muted">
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

      {/* Overlapping 2x2 Feature Card Grid matching client design */}
      <div className="relative z-10 mx-auto -mt-14 max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <HeroFeatureGrid />
      </div>

      {/* Lightbox Modal for Before & After Photos */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.label}: ${lightbox.title}`}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-brandBlue/40 bg-navy-band shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-brandBlue/25 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`shrink-0 rounded px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-white ${
                    lightbox.label === "Before" ? "bg-brandRed" : "bg-brandBlue"
                  }`}
                >
                  {lightbox.label}
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm sm:text-base font-extrabold text-white truncate">
                    {lightbox.title}
                  </p>
                  <p className="text-[11px] font-mono text-brandBlue-light truncate">
                    {lightbox.subtitle}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close photo viewer"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brandBlue/35 bg-navy text-white transition hover:border-brandRed hover:bg-brandRed"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-navy-deep p-2 sm:p-3">
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="mx-auto max-h-[75vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
