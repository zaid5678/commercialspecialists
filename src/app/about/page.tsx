import type { Metadata } from "next";
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { EmergencyCtaBanner } from "@/components/EmergencyCtaBanner";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { KEY_METRICS, SECTOR_DETAILS } from "@/data/site";

export const metadata: Metadata = {
  title: "About Commercial Fan Repairs",
  description:
    "Dedicated UK commercial kitchen extractor fan engineers providing 24/7 emergency breakdown support, TR19® compliant cleaning, and mechanical replacements across England & Wales.",
};

const CORE_VALUES = [
  {
    icon: Clock,
    title: "Built Around Zero Kitchen Downtime",
    body: "Every hour a restaurant or takeaway cannot operate costs revenue and reputation. Our 24/7 dispatch model and van-stocked spares are structured specifically to restore kitchen extraction fast.",
  },
  {
    icon: ShieldCheck,
    title: "TR19® Grease Hygiene & Safety First",
    body: "From safe electrical lock-off isolation to deep impeller degreasing and airflow verification, we follow strict UK commercial kitchen safety and TR19® aligned compliance standards.",
  },
  {
    icon: Wrench,
    title: "True Mechanical & Electrical Specialists",
    body: "Unlike general handymen or ductwork-only cleaners, we specialise exclusively in commercial extraction fans — motors, bearings, impellers, inverters, and replacement installations.",
  },
  {
    icon: Award,
    title: "£5M Fully Insured & Transparent Pricing",
    body: "Fully insured for commercial hospitality premises, rooftop plant rooms, and multi-site groups, with honest diagnostics and upfront written engineering quotes.",
  },
];

const FIVE_POINT_GUARANTEE = [
  "Strict electrical lock-off isolation & site safety procedures on every visit",
  "Honest repair-first diagnostics — we never sell replacements when a repair suffices",
  "Mobile vans stocked with core commercial motors, capacitors, belts & controllers",
  "Before-and-after photographic documentation for TR19® cleaning & major repairs",
  "Clean, respectful engineers working neatly inside live or closed commercial kitchens",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumb="About Us"
        badge="Specialist UK Extraction Engineers"
        title="Engineering Excellence For"
        highlight="Commercial Kitchens"
        description="Commercial Fan Repairs is a dedicated UK commercial extraction engineering firm focused on keeping restaurants, hotels, takeaways, and catering facilities safe, compliant, and operational 24 hours a day."
        ctaLabel="Speak With Our Team"
        imageSrc="/images/hero-engineer.jpg"
        imageAlt="Commercial Fan Repairs engineer working on a heavy-duty rooftop kitchen extraction unit"
      />

      {/* Key Operational Metrics Strip */}
      <section className="border-b border-slate-200 bg-white py-10">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {KEY_METRICS.map((m, idx) => (
              <div
                key={m.label}
                className="rounded-2xl border border-slate-200 bg-surface p-5"
              >
                <p
                  className={`font-display text-2xl sm:text-3xl font-black ${
                    idx === 0
                      ? "text-brandRed"
                      : idx === 2
                        ? "text-brandBlue"
                        : "text-navy"
                  }`}
                >
                  {m.value}
                </p>
                <p className="mt-1 font-display text-sm font-extrabold text-navy">
                  {m.label}
                </p>
                <p className="mt-0.5 text-xs text-slate-600">{m.subtext}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values & 5-Point Engineering Guarantee */}
      <section className="border-b border-slate-200 bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brandBlue">
              Why Hospitality Operators Choose Us
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black text-navy">
              Dedicated Extraction Specialists — Not General Contractors
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-2xl p-6 sm:p-8 premium-card"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brandBlue-soft border border-brandBlue/25 text-brandBlue">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-navy">
                    {val.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                    {val.body}
                  </p>
                </div>
              );
            })}
          </div>

          {/* 5-Point Guarantee Banner */}
          <div className="mt-12 rounded-2xl bg-navy p-7 sm:p-10 text-white shadow-card-elevated">
            <div className="grid gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5 space-y-3">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-brandBlue-light">
                  <ClipboardCheck className="h-4 w-4" />
                  Service Standards
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-black text-white">
                  Our 5-Point Commercial Engineering Guarantee
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Every call-out, TR19® clean, and replacement installation is
                  delivered to clear commercial mechanical and hygiene
                  standards.
                </p>
              </div>
              <div className="lg:col-span-7 space-y-3">
                {FIVE_POINT_GUARANTEE.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-3 rounded-xl border border-white/12 bg-white/[0.05] px-4 py-3 text-sm text-slate-100"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brandBlue-light" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Sectors We Serve */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brandBlue">
              Industries We Protect
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black text-navy">
              From Independent Takeaways to National Hotel Groups
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Our engineers understand the unique extraction load, noise
              constraints, and trading schedules of every commercial catering
              environment across England &amp; Wales.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SECTOR_DETAILS.map((sector) => (
              <div
                key={sector.title}
                className="rounded-2xl border border-slate-200 bg-surface p-5 transition hover:border-brandBlue/40 hover:bg-white hover:shadow-card-soft"
              >
                <div className="mb-3 h-1.5 w-10 rounded-full bg-brandBlue" />
                <h3 className="font-display text-base font-extrabold text-navy">
                  {sector.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {sector.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <EmergencyCtaBanner />
    </>
  );
}
