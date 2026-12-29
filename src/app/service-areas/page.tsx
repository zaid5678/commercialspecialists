import type { Metadata } from "next";
import {
  Building2,
  CheckCircle2,
  MapPin,
  PhoneCall,
  Route,
  ShieldCheck,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ServiceAreasSection } from "@/components/ServiceAreasSection";
import { EmergencyCtaBanner } from "@/components/EmergencyCtaBanner";
import { SERVICE_REGIONS, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Service Areas Across England & Wales",
  description:
    "24-Hour commercial extractor fan repair & TR19® cleaning engineers across London, South East, West Midlands, North West, Wales, South West, Yorkshire & North East.",
};

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        breadcrumb="Service Areas"
        badge="Nationwide Mobile Engineering Fleet"
        title="Commercial Fan Engineers Across"
        highlight="England & Wales"
        description="Regional mobile engineers positioned across London, South East, West Midlands, North West, Wales, South West, Yorkshire & North East for rapid 24/7 breakdown support and scheduled TR19® fan cleaning."
        ctaLabel="Check Engineer Availability"
        quotePrefill={{
          serviceType: "24-Hour Emergency Extractor Fan Repair",
          urgency: "Emergency — Immediate Dispatch Needed",
        }}
      />

      {/* Interactive Coverage Map & Region Tabs */}
      <ServiceAreasSection />

      {/* Full Regional Directory Cards with Postcodes & Corridors */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brandBlue">
              Regional Breakdown Directory
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black text-navy">
              All 8 Regional Dispatch Zones, Postcodes &amp; Corridors
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Every regional team provides full 24-hour emergency breakdowns,
              TR19® fan degreasing, bearing/motor overhauls, and new commercial
              extraction fan installations.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {SERVICE_REGIONS.map((region) => (
              <div
                key={region.id}
                id={region.id}
                className="scroll-mt-32 rounded-2xl p-6 sm:p-7 premium-card"
              >
                <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brandBlue-soft text-brandBlue">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-xl font-black text-navy">
                      {region.name}
                    </h3>
                  </div>
                  <span className="rounded-full bg-brandRed-soft border border-brandRed/25 px-3 py-0.5 font-mono text-[11px] font-bold text-brandRed">
                    24/7 Active
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {region.coverageNote}
                </p>

                <div className="mt-4 space-y-2 rounded-xl bg-surface border border-slate-200 p-3.5 text-xs">
                  <div className="flex items-start gap-2">
                    <span className="font-mono font-bold text-brandBlue shrink-0">
                      Postcodes:
                    </span>
                    <span className="font-mono text-navy font-semibold">
                      {region.postcodes}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Route className="h-3.5 w-3.5 text-brandBlue shrink-0 mt-0.5" />
                    <span className="text-slate-700 font-medium">
                      {region.corridors}
                    </span>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {region.hubs.map((city) => (
                    <span
                      key={city}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-surface px-2.5 py-1.5 text-xs font-semibold text-navy"
                    >
                      <CheckCircle2 className="h-3 w-3 shrink-0 text-brandBlue" />
                      <span className="truncate">{city}</span>
                    </span>
                  ))}
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between gap-2">
                  <a
                    href={SITE.phoneHref}
                    className="inline-flex items-center gap-2 font-mono text-xs font-extrabold text-brandRed hover:text-brandRed-dark"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    Dispatch {region.name}: {SITE.phoneDisplay}
                  </a>
                  <span className="text-[11px] font-medium text-slate-500">
                    Emergency &amp; TR19®
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Multi-Site Hospitality Group Section */}
          <div className="mt-14 rounded-2xl bg-navy p-7 sm:p-10 text-white shadow-card-elevated">
            <div className="grid gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-brandBlue/20 border border-brandBlue/40 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-brandBlue-light">
                  <Building2 className="h-3.5 w-3.5" />
                  National &amp; Multi-Site Accounts
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-black text-white">
                  Operating Multiple Commercial Kitchens Across Regions?
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  We partner with restaurant chains, dark kitchen operators, pub
                  groups, and hotel estates to provide one unified 24/7
                  breakdown desk, central TR19® compliance schedules, and
                  consolidated reporting across England &amp; Wales.
                </p>
              </div>
              <div className="lg:col-span-5 grid gap-3">
                <div className="flex items-center gap-3 rounded-xl border border-white/12 bg-white/[0.06] px-4 py-3 text-sm font-medium">
                  <ShieldCheck className="h-5 w-5 text-brandBlue-light shrink-0" />
                  <span>Centralised TR19® Photographic Compliance Archive</span>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/12 bg-white/[0.06] px-4 py-3 text-sm font-medium">
                  <CheckCircle2 className="h-5 w-5 text-brandBlue-light shrink-0" />
                  <span>Priority 24/7 Breakdown SLA Across All 8 Regions</span>
                </div>
                <a
                  href={SITE.phoneHref}
                  className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-brandRed px-5 py-3.5 font-display text-sm font-extrabold text-white shadow-red-glow transition hover:bg-brandRed-dark"
                >
                  <PhoneCall className="h-4 w-4" />
                  Discuss Group Cover: {SITE.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EmergencyCtaBanner />
    </>
  );
}
