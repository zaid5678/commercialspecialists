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
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  FAN_TYPES_SUPPORTED,
  REPAIR_FAQS,
  REPAIR_VS_REPLACE_MATRIX,
} from "@/data/site";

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
      "Eliminate loud rumbling, squealing, and shaft play with high-temperature sealed commercial bearings fitted, greased, and aligned accurately.",
  },
  {
    icon: Sliders,
    title: "Speed Controller & Inverter Diagnostics",
    detail:
      "Repair or upgrade 5-step transformer regulators, electronic dimmers, and three-phase variable frequency drives (VFDs) for smooth, reliable airflow control.",
  },
  {
    icon: Cpu,
    title: "Single-Phase & Three-Phase Motor Repairs",
    detail:
      "Capacitor replacement, terminal block rebuilds, Megger winding insulation testing, thermal overload troubleshooting, and like-for-like motor swaps.",
  },
  {
    icon: RefreshCw,
    title: "Complete Fan Replacement & Acoustic Upgrades",
    detail:
      "When an older extractor reaches end-of-life, we specify, supply, and install properly sized double-skinned acoustic boxed fans with anti-vibration isolation.",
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
        className="border-b border-brandBlue/25 bg-navy-band blue-band-glow py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brandBlue-light">
              Mechanical &amp; Electrical Engineering
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black text-white">
              Repair First Where Economical — Replace Correctly When Needed
            </h2>
            <p className="mt-3 text-base text-surface-muted">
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
                  className="rounded-2xl p-6 sm:p-7 blue-card"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brandBlue/20 border border-brandBlue/40 text-brandBlue-light">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-surface-muted">
                    {cap.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Repair vs Replacement Decision Matrix */}
      <section className="border-b border-brandBlue/25 bg-navy blueprint-grid py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brandBlue-light">
              Honest Engineering Guidance
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black text-white">
              Repair vs Full Replacement: How We Advise You
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-brandBlue/35 shadow-navy-elevated">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-navy-deep text-white border-b border-brandBlue/30">
                    <th className="px-6 py-4 font-display text-xs uppercase tracking-wider">
                      Decision Factor
                    </th>
                    <th className="px-6 py-4 font-display text-xs uppercase tracking-wider text-brandBlue-light">
                      Component Repair / Overhaul
                    </th>
                    <th className="px-6 py-4 font-display text-xs uppercase tracking-wider text-brandRed-light">
                      Full Commercial Replacement
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brandBlue/20 text-sm">
                  {REPAIR_VS_REPLACE_MATRIX.map((row, idx) => (
                    <tr
                      key={row.factor}
                      className={idx % 2 === 0 ? "bg-navy-band" : "bg-navy-card"}
                    >
                      <td className="px-6 py-4 font-display font-extrabold text-white whitespace-nowrap">
                        {row.factor}
                      </td>
                      <td className="px-6 py-4 text-surface leading-relaxed">
                        {row.repair}
                      </td>
                      <td className="px-6 py-4 text-surface leading-relaxed">
                        {row.replace}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Supported Brands Graphic */}
          <div className="mt-10 rounded-2xl blue-panel p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-brandBlue/25 pb-4 mb-6">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-brandBlue-light">
                  Multi-Brand Engineering Expertise
                </p>
                <h3 className="mt-1 font-display text-lg sm:text-xl font-extrabold text-white">
                  We Repair, Clean &amp; Replace All Major Commercial Fan Makes
                </h3>
              </div>
              <span className="font-mono text-xs font-semibold text-surface-muted">
                Single-Phase &amp; Three-Phase • Direct &amp; Belt-Drive
              </span>
            </div>
            <div className="overflow-hidden rounded-xl border border-brandBlue/35 bg-navy-deep shadow-navy-elevated">
              <img
                src="/images/fan-brands-banner.jpg"
                alt="Fan brands we supply, fit and repair: Helios, Systemair, S&P, Elta Fans, ruck Air Movement, Woods Air Movement, and Ventorn Engineered Ventilation Services"
                className="w-full h-auto block object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Supported Systems + FAQs + Quote Form */}
      <section id="replacements" className="bg-navy-band py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-brandBlue-light">
                  <Fan className="h-4 w-4" />
                  Extraction Fans &amp; Installations
                </div>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-black text-white">
                  Commercial Fan Systems We Repair &amp; Install
                </h2>
                <p className="mt-2 text-sm text-surface-muted">
                  From compact takeaway inline extractors to heavy-duty rooftop
                  boxed centrifugal kitchen fans, our engineers work across all
                  commercial fan systems.
                </p>
              </div>

              <div className="grid gap-2.5">
                {FAN_TYPES_SUPPORTED.map((type) => (
                  <div
                    key={type}
                    className="flex items-center gap-3 rounded-xl border border-brandBlue/25 bg-navy px-4 py-3 text-sm font-semibold text-white"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brandBlue-light" />
                    <span>{type}</span>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="font-display text-xl font-black text-white mb-4">
                  Repair &amp; Replacement FAQs
                </h3>
                <FaqAccordion items={REPAIR_FAQS} />
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl blue-panel p-6 sm:p-8">
              <h3 className="font-display text-xl sm:text-2xl font-black text-white mb-2">
                Request a Fan Repair or Replacement Quote
              </h3>
              <p className="text-sm text-surface-muted mb-6">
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
