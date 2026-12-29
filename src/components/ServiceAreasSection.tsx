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
      className="relative overflow-hidden border-b border-slate-200 bg-surface light-grid py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-brandBlue-soft border border-brandBlue/25 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-brandBlue">
            <MapPin className="h-3.5 w-3.5" />
            Nationwide Regional Dispatch
          </div>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-black tracking-tight text-navy">
            Serving Commercial Kitchens Across England &amp; Wales
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Our strategically positioned mobile extraction engineers operate
            across every major UK hospitality region — ready for 24-hour
            emergency breakdowns, scheduled TR19® fan cleans, and replacement
            installations.
          </p>
        </div>

        {/* Regional Selector Pills (All 8 Required Regions) */}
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
                    ? "border-brandBlue bg-brandBlue text-white shadow-blue-glow"
                    : "border-slate-300 bg-white text-navy hover:border-brandBlue hover:text-brandBlue"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    active ? "bg-white" : "bg-brandRed"
                  }`}
                />
                {region.name}
              </button>
            );
          })}
        </div>

        {/* Interactive Midnight Navy Map + Crisp White Region Details */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* England & Wales Interactive Coverage Map */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl bg-navy p-5 sm:p-6 text-white shadow-card-elevated border border-navy-light">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-slate-300">
                  England &amp; Wales Coverage Grid
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-brandBlue-light">
                  <Radio className="h-3.5 w-3.5" />8 Active Hubs
                </span>
              </div>

              <div className="relative mx-auto aspect-[120/112] max-w-[400px]">
                <svg
                  viewBox="-12 0 124 112"
                  className="h-full w-full"
                  role="img"
                  aria-label="Coverage map of England and Wales showing 8 regional engineering hubs"
                >
                  <defs>
                    <radialGradient id="activeHubGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#D71920" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#D71920" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <circle
                    cx="53"
                    cy="60"
                    r="44"
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeDasharray="2 3"
                  />
                  <circle
                    cx="53"
                    cy="60"
                    r="28"
                    fill="none"
                    stroke="rgba(8,123,238,0.28)"
                    strokeDasharray="2 3"
                  />

                  <path
                    d="M49 8 L58 11 L62 18 L64 28 L71 38 L75 46 L82 54 L87 62 L85 71 L79 78 L84 82 L80 88 L68 92 L54 94 L42 96 L28 100 L18 102 L16 97 L25 91 L31 85 L27 80 L21 79 L15 74 L17 65 L24 60 L22 52 L28 48 L35 50 L37 44 L34 36 L38 26 L43 17 Z"
                    fill="#0D2954"
                    stroke="rgba(59,155,255,0.55)"
                    strokeWidth="1"
                  />

                  {SERVICE_REGIONS.map((region) => (
                    <line
                      key={`line-${region.id}`}
                      x1="48"
                      y1="61"
                      x2={region.mapX}
                      y2={region.mapY}
                      stroke={
                        region.id === selectedRegion.id
                          ? "rgba(215,25,32,0.8)"
                          : "rgba(59,155,255,0.25)"
                      }
                      strokeWidth={region.id === selectedRegion.id ? "1" : "0.6"}
                      strokeDasharray="1.5 1.5"
                    />
                  ))}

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
                            r="9.5"
                            fill="url(#activeHubGlow)"
                          />
                        )}
                        <circle
                          cx={region.mapX}
                          cy={region.mapY}
                          r={active ? "3.4" : "2.3"}
                          fill={active ? "#D71920" : "#087BEE"}
                          stroke="#FFFFFF"
                          strokeWidth={active ? "1" : "0.7"}
                        />
                        <text
                          x={alignLeft ? region.mapX - 4.5 : region.mapX + 4.5}
                          y={region.mapY + labelYOffset}
                          textAnchor={alignLeft ? "end" : "start"}
                          fontSize="3.4"
                          fontWeight={active ? "800" : "600"}
                          fill={active ? "#FFFFFF" : "#CBD5E1"}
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

          {/* Right: Crisp Pure White Selected Region Engineering Dossier */}
          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card-elevated">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-5">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-brandBlue">
                    Selected Coverage Zone
                  </span>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-black text-navy">
                    {selectedRegion.name} Commercial Fan Engineers
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brandRed-soft border border-brandRed/25 px-3 py-1 font-mono text-xs font-bold text-brandRed">
                  <span className="h-2 w-2 rounded-full bg-brandRed" />
                  24/7 Dispatch Ready
                </span>
              </div>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-600">
                {selectedRegion.coverageNote}
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 rounded-xl bg-surface border border-slate-200 p-4 text-xs">
                <div>
                  <span className="font-mono font-bold uppercase tracking-wider text-brandBlue">
                    Postcodes Covered
                  </span>
                  <p className="mt-1 font-mono font-semibold text-navy">
                    {selectedRegion.postcodes}
                  </p>
                </div>
                <div>
                  <span className="font-mono font-bold uppercase tracking-wider text-brandBlue">
                    Key Motorway Corridors
                  </span>
                  <p className="mt-1 font-semibold text-navy">
                    {selectedRegion.corridors}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-3">
                  Major Towns &amp; Cities Served in {selectedRegion.name}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {selectedRegion.hubs.map((city) => (
                    <div
                      key={city}
                      className="flex items-center gap-2 rounded-lg border border-slate-200 bg-surface px-3 py-2 text-xs font-semibold text-navy"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brandBlue" />
                      <span className="truncate">{city}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row gap-3 pt-5 border-t border-slate-200">
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brandRed px-5 py-3.5 font-display text-sm font-extrabold text-white shadow-red-glow transition hover:bg-brandRed-dark"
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
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3.5 font-display text-sm font-bold text-white transition hover:bg-brandBlue"
                >
                  <span>Book in {selectedRegion.name}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
              <p className="text-sm font-medium text-navy">
                Multi-site restaurant or hospitality group across England &amp;
                Wales?
              </p>
              <Link
                href="/service-areas/"
                className="inline-flex items-center gap-1.5 font-display text-xs sm:text-sm font-extrabold text-brandBlue hover:text-navy transition"
              >
                <span>View Full England &amp; Wales Directory</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
