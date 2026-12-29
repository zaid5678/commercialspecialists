import type { Metadata } from "next";
import { Award, CheckCircle2, Clock, ShieldCheck, Wrench } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { EmergencyCtaBanner } from "@/components/EmergencyCtaBanner";
import { SECTORS_SERVED } from "@/data/site";

export const metadata: Metadata = {
  title: "About Commercial Fan Specialists",
  description:
    "Dedicated commercial kitchen extractor fan engineers providing 24/7 emergency breakdown support, TR19® compliant cleaning, and mechanical replacements across England & Wales.",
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
    title: "Fully Insured & Transparent Pricing",
    body: "Fully insured for commercial hospitality premises, rooftop plant rooms, and multi-site groups, with honest diagnostics and upfront engineering quotes.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumb="About Us"
        badge="Specialist UK Extraction Engineers"
        title="Engineering Excellence For"
        highlight="Commercial Kitchens"
        description="Commercial Fan Specialists is a dedicated UK commercial extraction engineering firm focused on keeping restaurants, hotels, takeaways, and catering facilities safe, compliant, and operational 24 hours a day."
        ctaLabel="Speak With Our Team"
        imageSrc="/images/hero-engineer.jpg"
        imageAlt="Commercial Fan Specialists engineer working on a heavy-duty rooftop kitchen extraction unit"
      />

      {/* Values Grid */}
      <section className="border-b border-white/10 bg-graphite py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-electric">
              Why Hospitality Operators Choose Us
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black text-white">
              Dedicated Extraction Specialists — Not General Contractors
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-2xl p-6 sm:p-8 card-surface card-surface-hover"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-electric/35 bg-electric/10 text-electric">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-white">
                    {val.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-400">
                    {val.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sectors We Support */}
      <section className="border-b border-white/10 bg-obsidian py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-electric">
                Industries We Protect
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-black text-white">
                From Independent Takeaways to National Hotel Groups
              </h2>
              <p className="text-base leading-relaxed text-zinc-400">
                Whether you run a single high-street takeaway facing an evening
                breakdown or manage compliance across dozens of commercial
                kitchens across England &amp; Wales, our engineers deliver rapid
                response and documented hygiene standards.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                {SECTORS_SERVED.map((sector) => (
                  <div
                    key={sector}
                    className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-graphite px-4 py-3 text-sm font-medium text-zinc-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-electric" />
                    <span>{sector}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 grid gap-4 sm:grid-cols-2">
              <div className="overflow-hidden rounded-2xl border border-white/12 bg-graphite">
                <img
                  src="/images/tr19-cleaning.jpg"
                  alt="Spotless commercial extractor fan blades inspected for TR19 standards"
                  className="h-56 w-full object-cover"
                />
                <div className="p-4">
                  <p className="font-display text-sm font-bold text-white">
                    TR19® Grease Hygiene Precision
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    Deep mechanical degreasing &amp; compliance reporting
                  </p>
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/12 bg-graphite">
                <img
                  src="/images/motor-repair.jpg"
                  alt="Commercial extraction motor terminal diagnostics and bearing inspection"
                  className="h-56 w-full object-cover"
                />
                <div className="p-4">
                  <p className="font-display text-sm font-bold text-white">
                    Electrical &amp; Motor Mastery
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    Multimeter fault-finding on 1-phase &amp; 3-phase systems
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EmergencyCtaBanner />
    </>
  );
}
