import type { Metadata } from "next";
import {
  CheckCircle2,
  ClipboardCheck,
  Flame,
  Gauge,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { EmergencyCtaBanner } from "@/components/EmergencyCtaBanner";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Commercial Extractor Fan Cleaning (TR19® Compliant)",
  description:
    "TR19® compliant commercial kitchen extractor fan cleaning across England & Wales. Impeller & housing degreasing, motor inspection, airflow optimization & certification support.",
};

const CLEANING_SCOPE = [
  {
    icon: Sparkles,
    title: "Fan Blade & Impeller Degreasing",
    detail:
      "Thorough removal of carbonised grease deposits from backward-curved, forward-curved, and axial fan blades to eliminate vibration and fire load.",
  },
  {
    icon: Flame,
    title: "Housing, Scroll & Access Panel Clean",
    detail:
      "Deep degreasing of the fan box interior, scroll casing, condensate drain points, and adjacent duct access sections in line with TR19® standards.",
  },
  {
    icon: Gauge,
    title: "Motor Inspection & Airflow Optimization",
    detail:
      "Visual and operational check of bearings, motor seals, mounts, and electrical draw — restoring clean airflow and reducing motor strain.",
  },
  {
    icon: ClipboardCheck,
    title: "Post-Clean Certification Support",
    detail:
      "Before-and-after photographic evidence and service documentation to support building insurers, landlords, and Environmental Health inspections.",
  },
];

const TR19_FREQUENCY = [
  {
    usage: "Heavy Usage (12–16 hrs/day)",
    examples: "High-volume takeaways, chargrills, wok & 24hr kitchens",
    interval: "Every 3 Months",
  },
  {
    usage: "Moderate Usage (6–12 hrs/day)",
    examples: "Restaurants, pubs, hotels & busy commercial bistros",
    interval: "Every 6 Months",
  },
  {
    usage: "Light Usage (2–6 hrs/day)",
    examples: "Cafés, staff canteens, schools & care homes",
    interval: "Every 12 Months",
  },
];

export default function ExtractorFanCleaningPage() {
  return (
    <>
      <PageHero
        breadcrumb="Extractor Fan Cleaning"
        badge="Grease Hygiene & TR19® Standards"
        title="Commercial Extractor Fan Cleaning"
        highlight="& TR19® Degreasing"
        description="Protect your kitchen against grease fires, motor overheating, and invalidated commercial insurance with thorough extractor fan blade & housing degreasing across England & Wales."
        ctaLabel="Book TR19® Fan Cleaning"
        quotePrefill={{
          serviceType: "Commercial Extractor Fan Cleaning (TR19®)",
          urgency: "Planned — Schedule Within 7 Days",
        }}
        imageSrc="/images/tr19-cleaning.jpg"
        imageAlt="Spotless stainless steel commercial kitchen centrifugal extractor fan impeller inspected after TR19 degreasing"
      />

      {/* What's Included */}
      <section className="border-b border-white/10 bg-graphite py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-electric">
              Specialist Hygiene Scope
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black text-white">
              What Our Commercial Extractor Fan Clean Delivers
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              Heavy grease build-up on fan blades adds severe rotational weight,
              accelerates bearing failure, reduces kitchen suction, and creates
              a high-risk ignition hazard. We clean and inspect the fan assembly
              properly — not just surface wiping.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {CLEANING_SCOPE.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl p-6 sm:p-7 card-surface card-surface-hover"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-electric/35 bg-electric/10 text-electric">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TR19 Frequency Table + Booking Form */}
      <section className="border-b border-white/10 bg-obsidian py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-electric">
                  <ShieldCheck className="h-4 w-4" />
                  TR19® Hygiene Schedule Guide
                </div>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-black text-white">
                  Recommended Commercial Cleaning Intervals
                </h2>
                <p className="mt-2 text-sm text-zinc-400">
                  UK building insurers typically stipulate TR19® aligned cleaning
                  schedules based on daily cooking hours and grease load.
                </p>
              </div>

              <div className="space-y-3">
                {TR19_FREQUENCY.map((row) => (
                  <div
                    key={row.usage}
                    className="rounded-xl border border-white/10 bg-graphite p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-white">
                        {row.usage}
                      </h3>
                      <span className="rounded-md bg-electric/15 border border-electric/35 px-2.5 py-0.5 font-mono text-xs font-bold text-electric">
                        {row.interval}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-zinc-400">
                      {row.examples}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-electric/30 bg-electric/[0.06] p-5 space-y-2.5 text-xs sm:text-sm text-zinc-200">
                <p className="font-display font-bold text-white">
                  Out-Of-Hours &amp; Night Scheduling Available
                </p>
                <p className="text-zinc-300">
                  We work around your kitchen trading hours — including early
                  mornings and overnight cleans — so you never lose covers.
                </p>
                <ul className="space-y-1.5 pt-1">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-electric shrink-0" />
                    <span>Zero disruption to lunch or dinner service</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-electric shrink-0" />
                    <span>Full motor &amp; bearing health check included</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-white/12 bg-graphite p-6 sm:p-8">
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white mb-2">
                Book Commercial Extractor Fan Cleaning
              </h3>
              <p className="text-sm text-zinc-400 mb-6">
                Request a fast quote for one-off deep degreasing or scheduled
                TR19® maintenance contracts across England &amp; Wales.
              </p>
              <QuoteForm
                prefill={{
                  serviceType: "Commercial Extractor Fan Cleaning (TR19®)",
                  urgency: "Planned — Schedule Within 7 Days",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <EmergencyCtaBanner />
    </>
  );
}
