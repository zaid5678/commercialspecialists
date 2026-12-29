import type { Metadata } from "next";
import {
  AlertTriangle,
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
import { FaqAccordion } from "@/components/FaqAccordion";
import { CLEANING_FAQS } from "@/data/site";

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
      "Visual and operational check of bearings, motor seals, mounts, and electrical draw — restoring clean airflow and cutting motor overheating.",
  },
  {
    icon: ClipboardCheck,
    title: "Post-Clean Certification Support",
    detail:
      "Before-and-after photographic evidence and service documentation to support building insurers, landlords, and Environmental Health inspections.",
  },
];

const CLEANING_METHODOLOGY = [
  {
    step: "01",
    title: "Safe Electrical Lock-Off",
    detail:
      "Full rotary isolation and lock-off verification before opening fan housings or roof plant units.",
  },
  {
    step: "02",
    title: "Access & Containment",
    detail:
      "Protecting surrounding kitchen/roof areas and opening hinged inspection doors or access panels cleanly.",
  },
  {
    step: "03",
    title: "Mechanical & Chemical Degrease",
    detail:
      "Removing baked-on carbonised grease from every impeller blade, scroll wall, and discharge flange.",
  },
  {
    step: "04",
    title: "Motor, Bearing & Seal Check",
    detail:
      "Inspecting shaft play, motor seals, flexible connectors, and anti-vibration mounts for early wear.",
  },
  {
    step: "05",
    title: "Balance & Airflow Test",
    detail:
      "Reassembling, restoring power, and confirming smooth vibration-free operation and restored canopy suction.",
  },
  {
    step: "06",
    title: "TR19® Photographic Pack",
    detail:
      "Issuing before-and-after inspection photos and hygiene completion records for insurers & landlords.",
  },
];

const GREASE_RISKS = [
  {
    title: "High-Risk Grease Fire Ignition",
    detail:
      "Accumulated carbonised grease inside fan housings ignites rapidly if flare-ups travel up canopy ductwork.",
  },
  {
    title: "Invalidated Buildings Insurance",
    detail:
      "Most UK hospitality insurance policies require documented TR19® aligned cleaning at intervals matching cooking hours.",
  },
  {
    title: "Premature Motor & Bearing Burnout",
    detail:
      "Heavy grease coating adds rotational mass and imbalance, destroying shaft bearings and overheating motors.",
  },
  {
    title: "Poor Suction & Hot Smoky Kitchens",
    detail:
      "Clogged impellers lose up to 40%+ static airflow, creating unsafe heat, grease dripping, and gas interlock trips.",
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

      {/* Why TR19 Cleaning Matters — Risk Strip */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brandRed">
              Fire Safety &amp; Compliance Risk
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-black text-navy">
              Why Neglected Commercial Extractor Fans Cost Kitchens Thousands
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GREASE_RISKS.map((risk) => (
              <div
                key={risk.title}
                className="rounded-2xl border border-slate-200 bg-surface p-5"
              >
                <AlertTriangle className="h-5 w-5 text-brandRed mb-3" />
                <h3 className="font-display text-base font-extrabold text-navy">
                  {risk.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {risk.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="border-b border-slate-200 bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brandBlue">
              Specialist Hygiene Scope
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black text-navy">
              What Our Commercial Extractor Fan Clean Delivers
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Unlike basic canopy wiping, we open the extraction fan assembly,
              deep-degrease the impeller blades and scroll housing, and perform
              a full mechanical health check on the motor and bearings.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {CLEANING_SCOPE.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl p-6 sm:p-7 premium-card"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brandBlue-soft border border-brandBlue/25 text-brandBlue">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>

          {/* 6-Step Engineering Methodology */}
          <div className="mt-14 rounded-2xl bg-navy p-7 sm:p-10 text-white shadow-card-elevated">
            <div className="max-w-2xl mb-8">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-brandBlue-light">
                Step-By-Step Process
              </span>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-black text-white">
                Our 6-Stage TR19® Fan Degreasing Procedure
              </h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CLEANING_METHODOLOGY.map((stage) => (
                <div
                  key={stage.step}
                  className="rounded-xl border border-white/12 bg-white/[0.05] p-5"
                >
                  <span className="font-mono text-xl font-black text-brandBlue-light">
                    {stage.step}
                  </span>
                  <h4 className="mt-2 font-display text-base font-extrabold text-white">
                    {stage.title}
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TR19 Frequency Table + FAQs + Booking Form */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-brandBlue">
                  <ShieldCheck className="h-4 w-4" />
                  TR19® Hygiene Schedule Guide
                </div>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-black text-navy">
                  Recommended Commercial Cleaning Intervals
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  UK building insurers stipulate TR19® aligned cleaning
                  schedules based on daily cooking hours and grease output.
                </p>
              </div>

              <div className="space-y-3">
                {TR19_FREQUENCY.map((row) => (
                  <div
                    key={row.usage}
                    className="rounded-xl border border-slate-200 bg-surface p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-extrabold text-navy">
                        {row.usage}
                      </h3>
                      <span className="rounded-md bg-brandBlue px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                        {row.interval}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600">
                      {row.examples}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-brandBlue/25 bg-brandBlue-soft p-5 space-y-2.5 text-xs sm:text-sm text-navy">
                <p className="font-display font-extrabold text-navy">
                  Out-Of-Hours &amp; Night Scheduling Available
                </p>
                <p className="text-slate-700">
                  We work around your kitchen trading hours — including early
                  mornings and overnight cleans — so you never lose covers.
                </p>
                <ul className="space-y-1.5 pt-1">
                  <li className="flex items-center gap-2 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-brandBlue shrink-0" />
                    <span>Zero disruption to lunch or dinner service</span>
                  </li>
                  <li className="flex items-center gap-2 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-brandBlue shrink-0" />
                    <span>Full motor &amp; bearing health check included</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-display text-xl font-black text-navy mb-4">
                  TR19® Cleaning FAQs
                </h3>
                <FaqAccordion items={CLEANING_FAQS} />
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-surface p-6 sm:p-8 shadow-card-soft">
              <div className="rounded-xl bg-white p-6 sm:p-7 border border-slate-200">
                <h3 className="font-display text-xl sm:text-2xl font-black text-navy mb-2">
                  Book Commercial Extractor Fan Cleaning
                </h3>
                <p className="text-sm text-slate-600 mb-6">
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
        </div>
      </section>

      <EmergencyCtaBanner />
    </>
  );
}
