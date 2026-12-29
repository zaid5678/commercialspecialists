import type { Metadata } from "next";
import { CheckCircle2, MapPin, PhoneCall } from "lucide-react";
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

      {/* Full Regional Directory Cards */}
      <section className="border-b border-white/10 bg-graphite py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-electric">
              Regional Breakdown Directory
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black text-white">
              All 8 Regional Dispatch Zones
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {SERVICE_REGIONS.map((region) => (
              <div
                key={region.id}
                id={region.id}
                className="scroll-mt-32 rounded-2xl p-6 sm:p-7 card-surface card-surface-hover"
              >
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-5 w-5 text-electric" />
                    <h3 className="font-display text-xl font-extrabold text-white">
                      {region.name}
                    </h3>
                  </div>
                  <span className="rounded-full border border-electric/35 bg-electric/10 px-3 py-0.5 font-mono text-[11px] font-bold text-electric">
                    24/7 Active
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  {region.coverageNote}
                </p>
                <p className="mt-2 font-mono text-xs text-electric">
                  {region.responseNote}
                </p>

                <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {region.hubs.map((city) => (
                    <span
                      key={city}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/8 bg-obsidian/80 px-2.5 py-1.5 text-xs text-zinc-300"
                    >
                      <CheckCircle2 className="h-3 w-3 shrink-0 text-electric" />
                      <span className="truncate">{city}</span>
                    </span>
                  ))}
                </div>

                <div className="mt-5 pt-4 border-t border-white/10">
                  <a
                    href={SITE.phoneHref}
                    className="inline-flex items-center gap-2 font-mono text-xs font-bold text-electric hover:text-electric-bright"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    Dispatch {region.name} Engineer: {SITE.phoneDisplay}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EmergencyCtaBanner />
    </>
  );
}
