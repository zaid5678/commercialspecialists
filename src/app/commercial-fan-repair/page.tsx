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
  FAN_MANUFACTURERS,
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
        className="border-b border-slate-200 bg-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brandBlue">
              Mechanical &amp; Electrical Engineering
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black text-navy">
              Repair First Where Economical — Replace Correctly When Needed
            </h2>
            <p className="mt-3 text-base text-slate-600">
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
                  className="rounded-2xl p-6 sm:p-7 premium-card"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brandBlue-soft border border-brandBlue/25 text-brandBlue">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-navy">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {cap.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Repair vs Replacement Transparent Decision Matrix */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brandBlue">
              Honest Engineering Guidance
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black text-navy">
              Repair vs Full Replacement: How We Advise You
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-card-soft">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-navy text-white">
                    <th className="px-6 py-4 font-display text-xs uppercase tracking-wider">
                      Decision Factor
                    </th>
                    <th className="px-6 py-4 font-display text-xs uppercase tracking-wider text-brandBlue-light">
                      Component Repair / Overhaul
                    </th>
                    <th className="px-6 py-4 font-display text-xs uppercase tracking-wider text-red-300">
                      Full Commercial Replacement
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {REPAIR_VS_REPLACE_MATRIX.map((row, idx) => (
                    <tr
                      key={row.factor}
                      className={idx % 2 === 0 ? "bg-white" : "bg-surface"}
                    >
                      <td className="px-6 py-4 font-display font-extrabold text-navy whitespace-nowrap">
                        {row.factor}
                      </td>
                      <td className="px-6 py-4 text-slate-700 leading-relaxed">
                        {row.repair}
                      </td>
                      <td className="px-6 py-4 text-slate-700 leading-relaxed">
                        {row.replace}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Supported Brands */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-surface p-6">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-brandBlue mb-4">
              Commercial Fan Brands Supported
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {FAN_MANUFACTURERS.map((brand) => (
                <div
                  key={brand}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-center font-display text-xs sm:text-sm font-extrabold text-navy"
                >
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Supported Systems + FAQs + Quote Form */}
      <section
        id="replacements"
        className="bg-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-brandBlue">
                  <Fan className="h-4 w-4" />
                  Equipment &amp; Installations
                </div>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-black text-navy">
                  Commercial Fan Systems We Repair &amp; Install
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  From compact takeaway inline extractors to heavy-duty rooftop
                  boxed centrifugal kitchen fans, our engineers work across all
                  commercial ventilation hardware.
                </p>
              </div>

              <div className="grid gap-2.5">
                {FAN_TYPES_SUPPORTED.map((type) => (
                  <div
                    key={type}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-navy shadow-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brandBlue" />
                    <span>{type}</span>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="font-display text-xl font-black text-navy mb-4">
                  Repair &amp; Replacement FAQs
                </h3>
                <FaqAccordion items={REPAIR_FAQS} />
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card-elevated">
              <h3 className="font-display text-xl sm:text-2xl font-black text-navy mb-2">
                Request a Fan Repair or Replacement Quote
              </h3>
              <p className="text-sm text-slate-600 mb-6">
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
