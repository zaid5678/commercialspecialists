import type { Metadata } from "next";
import {
  CheckCircle2,
  Cpu,
  Fan,
  RefreshCw,
  Sliders,
  Wrench,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { EmergencyCtaBanner } from "@/components/EmergencyCtaBanner";
import { QuoteForm } from "@/components/QuoteForm";
import { FAN_TYPES_SUPPORTED } from "@/data/site";

export const metadata: Metadata = {
  title: "Commercial Fan Repair, Motor Upgrades & Replacements",
  description:
    "Specialist commercial extractor fan repair & replacement installations across England & Wales. Bearing replacements, speed controller repairs, motor rewinds/swaps & new boxed centrifugal fans.",
};

const REPAIR_CAPABILITIES = [
  {
    icon: Wrench,
    title: "Bearing & Shaft Overhauls",
    detail:
      "Eliminate loud rumbling, squealing, and shaft play with high-temperature sealed commercial bearings fitted and aligned accurately.",
  },
  {
    icon: Sliders,
    title: "Speed Controller & Inverter Diagnostics",
    detail:
      "Repair or upgrade transformer step controllers, electronic speed regulators, and 3-phase variable frequency drives (VFDs) for smooth airflow control.",
  },
  {
    icon: Cpu,
    title: "Single-Phase & Three-Phase Motor Repairs",
    detail:
      "Capacitor replacement, terminal block rebuilds, winding insulation testing, thermal overload troubleshooting, and like-for-like motor swaps.",
  },
  {
    icon: RefreshCw,
    title: "Complete Fan Replacement & Upgrades",
    detail:
      "When an older extractor reaches end-of-life, we specify, supply, and install properly sized replacement fans with acoustic & anti-vibration isolation.",
  },
];

export default function CommercialFanRepairPage() {
  return (
    <>
      <PageHero
        breadcrumb="Commercial Fan Repair"
        badge="Diagnosis, Repairs & Upgrades"
        title="Commercial Fan Repair"
        highlight="& Replacement Installations"
        description="Precision fault diagnosis, bearing & motor rebuilds, speed controller fixes, and complete commercial extraction fan replacements engineered for heavy-duty hospitality environments."
        ctaLabel="Request Repair Quote"
        quotePrefill={{
          serviceType: "Commercial Fan Repair & Replacement",
          urgency: "Urgent — Within 24–48 Hours",
        }}
        imageSrc="/images/motor-repair.jpg"
        imageAlt="Specialist technician testing commercial kitchen extractor fan motor terminals and speed controller"
      />

      {/* Core Repair Capabilities */}
      <section
        id="motors-controllers"
        className="border-b border-white/10 bg-graphite py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-electric">
              Mechanical &amp; Electrical Engineering
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black text-white">
              Repair First Where Economical — Replace Correctly When Needed
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              We never push unnecessary full-unit replacements when a bearing,
              capacitor, or speed controller repair will safely extend your
              extractor fan&apos;s service life. When a replacement is required,
              we match static pressure and cubic airflow accurately.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {REPAIR_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="rounded-2xl p-6 sm:p-7 card-surface card-surface-hover"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-electric/35 bg-electric/10 text-electric">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {cap.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Supported Systems + Quote Form */}
      <section
        id="replacements"
        className="border-b border-white/10 bg-obsidian py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-electric">
                  <Fan className="h-4 w-4" />
                  Equipment &amp; Installations
                </div>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-black text-white">
                  Commercial Fan Systems We Repair &amp; Install
                </h2>
                <p className="mt-2 text-sm text-zinc-400">
                  From compact takeaway inline extractors to heavy-duty
                  rooftop boxed centrifugal kitchen fans, our engineers work
                  across all major UK commercial ventilation hardware.
                </p>
              </div>

              <div className="grid gap-2.5">
                {FAN_TYPES_SUPPORTED.map((type) => (
                  <div
                    key={type}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-graphite px-4 py-3 text-sm font-medium text-zinc-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-electric" />
                    <span>{type}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-white/12 bg-graphite p-6 sm:p-8">
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white mb-2">
                Request a Fan Repair or Replacement Quote
              </h3>
              <p className="text-sm text-zinc-400 mb-6">
                Share your postcode and fan fault or replacement requirements
                for a transparent engineering estimate.
              </p>
              <QuoteForm
                prefill={{
                  serviceType: "Commercial Fan Repair & Replacement",
                  urgency: "Urgent — Within 24–48 Hours",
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
