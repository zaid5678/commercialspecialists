"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, PhoneCall, Radio } from "lucide-react";
import { SERVICE_REGIONS, SITE } from "@/data/site";
import { useQuoteModal } from "./QuoteModalContext";

export function ServiceAreasSection() {
  const { openQuoteModal } = useQuoteModal();
  const [selectedId, setSelectedId] = useState(SERVICE_REGIONS[0].id);

  const selectedRegion =
    SERVICE_REGIONS.find((r) => r.id === selectedId) ?? SERVICE_REGIONS[0];

  return (
    <section
      id="service-areas"
      className="relative overflow-hidden border-b border-white/10 bg-obsidian py-16 sm:py-24 engineering-grid"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-electric/30 bg-electric/10 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-electric">
            <MapPin className="h-3.5 w-3.5" />
            Nationwide Regional Dispatch
          </div>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-black tracking-tight text-white">
            Serving Commercial Kitchens Across England &amp; Wales
          </h2>
          <p className="mt-3 text-base text-zinc-400 leading-relaxed">
            Our strategically positioned mobile extraction engineers operate
            across every major UK hospitality region — ready for 24-hour
            emergency breakdowns, scheduled TR19® fan cleans, and full unit
            replacements.
          </p>
        </div>

        {/* Regional Tags Row (All 8 Required Regions) */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          {SERVICE_REGIONS.map((region) => {
            const active = region.id === selectedRegion.id;
            return (
              <button
                key={region.id}
                type="button"
                onClick={() => setSelectedId(region.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-display text-xs sm:text-sm font-bold transition ${
                  active
                    ? "border-electric bg-electric text-obsidian shadow-electric-sm"
                    : "border-white/15 bg-graphite text-zinc-200 hover:border-electric/50 hover:text-electric"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    active ? "bg-obsidian" : "bg-electric"
                  }`}
                />
                {region.name}
              </button>
            );
          })}
        </div>

        {/* Interactive Map + Active Region Details */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Stylised England & Wales Dark Engineering Map */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-graphite p-5 sm:p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-zinc-400">
                  England &amp; Wales Coverage Grid
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-electric">
                  <Radio className="h-3.5 w-3.5" />8 Active Regions
                </span>
              </div>

              <div className="relative mx-auto aspect-[120/112] max-w-[400px]">
                {/* Clean geometric silhouette of England & Wales */}
                <svg
                  viewBox="-12 0 124 112"
                  className="h-full w-full"
                  role="img"
                  aria-label="Coverage map of England and Wales showing 8 regional engineering hubs"
                >
                  <defs>
                    <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#39FF14" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#39FF14" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Subtle radar rings */}
                  <circle
                    cx="53"
                    cy="60"
                    r="44"
                    fill="none"
                    stroke="rgba(255,255,255,0.05)"
                    strokeDasharray="2 3"
                  />
                  <circle
                    cx="53"
                    cy="60"
                    r="28"
                    fill="none"
                    stroke="rgba(57,255,20,0.08)"
                    strokeDasharray="2 3"
                  />

                  {/* England & Wales Stylised Coastline Path */}
                  <path
                    d="M49 8 L58 11 L62 18 L64 28 L71 38 L75 46 L82 54 L87 62 L85 71 L79 78 L84 82 L80 88 L68 92 L54 94 L42 96 L28 100 L18 102 L16 97 L25 91 L31 85 L27 80 L21 79 L15 74 L17 65 L24 60 L22 52 L28 48 L35 50 L37 44 L34 36 L38 26 L43 17 Z"
                    fill="#141418"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="0.9"
                  />

                  {/* Connecting hub lines */}
                  {SERVICE_REGIONS.map((region) => (
                    <line
                      key={`line-${region.id}`}
                      x1="48"
                      y1="62"
                      x2={region.mapX}
                      y2={region.mapY}
                      stroke={
                        region.id === selectedRegion.id
                          ? "rgba(57,255,20,0.55)"
                          : "rgba(57,255,20,0.14)"
                      }
                      strokeWidth={region.id === selectedRegion.id ? "0.9" : "0.5"}
                      strokeDasharray="1.5 1.5"
                    />
                  ))}

                  {/* Interactive Region Pins */}
                  {SERVICE_REGIONS.map((region) => {
                    const active = region.id === selectedRegion.id;
                    const alignLeft =
                      region.id === "wales" ||
                      region.id === "north-west" ||
                      region.id === "south-west";
                    const labelYOffset =
                      region.id === "london"
                        ? -1.2
                        : region.id === "south-east"
                          ? 3.2
                          : 1.2;
                    return (
                      <g
                        key={region.id}
                        className="cursor-pointer"
                        onClick={() => setSelectedId(region.id)}
                      >
                        {active && (
                          <circle
                            cx={region.mapX}
                            cy={region.mapY}
                            r="9"
                            fill="url(#hubGlow)"
                          />
                        )}
                        <circle
                          cx={region.mapX}
                          cy={region.mapY}
                          r={active ? "3.2" : "2.2"}
                          fill={active ? "#39FF14" : "#27272A"}
                          stroke="#39FF14"
                          strokeWidth={active ? "1" : "0.8"}
                        />
                        <text
                          x={alignLeft ? region.mapX - 4.5 : region.mapX + 4.5}
                          y={region.mapY + labelYOffset}
                          textAnchor={alignLeft ? "end" : "start"}
                          fontSize="3.4"
                          fontWeight={active ? "800" : "600"}
                          fill={active ? "#39FF14" : "#D4D4D8"}
                          fontFamily="Montserrat, sans-serif"
                        >
                          {region.name}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>

          {/* Right: Selected Region Engineering Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-white/12 bg-graphite p-6 sm:p-8 shadow-card-dark">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-electric">
                    Selected Coverage Hub
                  </span>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-black text-white">
                    {selectedRegion.name} Commercial Fan Engineers
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-electric/40 bg-electric/10 px-3 py-1 font-mono text-xs font-bold text-electric">
                  <span className="h-2 w-2 rounded-full bg-electric" />
                  24/7 Dispatch Ready
                </span>
              </div>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-zinc-300">
                {selectedRegion.coverageNote}
              </p>

              <p className="mt-3 font-mono text-xs font-semibold text-electric">
                {selectedRegion.responseNote}
              </p>

              {/* Key Towns & Cities Covered */}
              <div className="mt-6">
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-3">
                  Key Locations &amp; Corridors Served in {selectedRegion.name}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {selectedRegion.hubs.map((city) => (
                    <div
                      key={city}
                      className="flex items-center gap-2 rounded-lg border border-white/8 bg-obsidian/80 px-3 py-2 text-xs font-medium text-zinc-200"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-electric" />
                      <span className="truncate">{city}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row gap-3 pt-5 border-t border-white/10">
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-electric px-5 py-3.5 font-display text-sm font-extrabold text-obsidian transition hover:bg-electric-bright"
                >
                  <PhoneCall className="h-4 w-4" />
                  Call {selectedRegion.name} Dispatch: {SITE.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={() =>
                    openQuoteModal({
                      region: selectedRegion.name,
                      serviceType: "24-Hour Emergency Extractor Fan Repair",
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-obsidian px-5 py-3.5 font-display text-sm font-bold text-white transition hover:border-electric hover:text-electric"
                >
                  <span>Book in {selectedRegion.name}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-graphite/70 px-5 py-4">
              <p className="text-sm text-zinc-300">
                Multi-site restaurant or hospitality group across multiple UK
                regions?
              </p>
              <Link
                href="/service-areas/"
                className="inline-flex items-center gap-1.5 font-display text-xs sm:text-sm font-bold text-electric hover:underline"
              >
                <span>View Full England &amp; Wales Coverage</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
