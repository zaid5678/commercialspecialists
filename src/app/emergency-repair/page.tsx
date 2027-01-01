import type { Metadata } from "next";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  PackageCheck,
  PhoneCall,
  ShieldAlert,
  Zap,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { EmergencyCtaBanner } from "@/components/EmergencyCtaBanner";
import { QuoteForm } from "@/components/QuoteForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { EMERGENCY_FAQS, SITE, VAN_STOCK_SPARES } from "@/data/site";

export const metadata: Metadata = {
  title: "24-Hour Emergency Commercial Kitchen Extractor Fan Repair",
  description:
    "Urgent 24/7 commercial kitchen extractor fan breakdown repair across England & Wales. Motor failure, electrical faults, tripping circuits, excessive noise & gas interlock lockouts. Call 07517758507.",
};

const EMERGENCY_FAULTS = [
  {
    title: "Complete Motor Failure & Burnout",
    detail:
      "Immediate electrical insulation testing, winding resistance checks, and same-visit motor or complete boxed fan replacement when windings have failed.",
  },
  {
    title: "Electrical Faults & Tripping Breakers / RCD",
    detail:
      "Pinpointing earth leakage, grease-contaminated junction boxes, seized rotors drawing locked-rotor current, and failed starter capacitors.",
  },
  {
    title: "Gas Interlock Shutoffs Due to Extraction Loss",
    detail:
      "Restoring extraction airflow and electrical current draw safely so your kitchen gas interlock resets and cooking operations resume cleanly.",
  },
  {
    title: "Excessive Noise, Screeching & Severe Vibration",
    detail:
      "Emergency bearing replacement, shaft inspection, anti-vibration mount replacement, and impeller cleaning/rebalancing before catastrophic failure.",
  },
  {
    title: "Speed Controller & Inverter Failure",
    detail:
      "Fault-finding and replacing burnt-out transformer regulators, electronic dimmers, and three-phase frequency inverters directly from van stock.",
  },
  {
    title: "Snapped Drive Belts & Mechanical Seizure",
    detail:
      "Rapid replacement of worn V-belts, pulley alignment, and seized shaft assemblies on belt-driven commercial roof and plant-room centrifugal units.",
  },
];

const DISPATCH_STEPS = [
  {
    step: "01",
    title: "Call 07517758507 (24/7)",
    body: "Speak directly with our extraction dispatch desk. We assess your fan type, phase supply, and fault symptom immediately.",
  },
  {
    step: "02",
    title: "Nearest Engineer Dispatched",
    body: "We allocate a mobile commercial fan engineer in your region stocked with critical electrical & mechanical spares.",
  },
  {
    step: "03",
    title: "Safe Isolation & Fault Diagnosis",
    body: "Full electrical, mechanical, and airflow testing on site with transparent breakdown pricing before major replacements.",
  },
  {
    step: "04",
    title: "Repair & Full Operational Test",
    body: "We restore full kitchen extraction, verify amperage draw, noise levels, and gas interlock reset so you return to service.",
  },
];

export default function EmergencyRepairPage() {
  return (
    <>
      <PageHero
        breadcrumb="24-Hour Emergency Repair"
        badge="24/7 Rapid Emergency Dispatch"
        badgeVariant="red"
        title="24-Hour Emergency Commercial Kitchen"
        highlight="Extractor Fan Repair"
        description="Immediate breakdown response across England & Wales when your commercial kitchen canopy or extraction fan stops, trips your electrics, or locks out your gas supply."
        ctaLabel="Request Urgent Callback"
        quotePrefill={{
          serviceType: "24-Hour Emergency Extractor Fan Repair",
          urgency: "Emergency — Immediate Dispatch Needed",
        }}
        imageSrc="/images/emergency-fan-repair.jpg"
        imageAlt="Engineer on ladder servicing an external commercial kitchen extraction fan and ductwork"
      />

      {/* Emergency Fault Matrix */}
      <section className="border-b border-brandBlue/25 bg-navy-band blue-band-glow py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brandRed-light">
              Breakdown Fault Coverage
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black text-white">
              Emergency Extraction Faults We Resolve 24/7
            </h2>
            <p className="mt-3 text-base text-surface-muted">
              A dead extractor fan can close a commercial kitchen in minutes.
              Our engineers diagnose and fix both electrical and mechanical
              extraction failures across single-phase and three-phase commercial
              canopy fan systems.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {EMERGENCY_FAULTS.map((fault) => (
              <div key={fault.title} className="rounded-2xl p-6 blue-card">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brandRed/20 border border-brandRed/45 text-brandRed-light">
                  <Zap className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-extrabold text-white">
                  {fault.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-surface-muted">
                  {fault.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Dispatch Workflow + Van-Stocked Spares */}
      <section className="border-b border-brandBlue/25 bg-navy blueprint-grid py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brandBlue-light">
              Rapid Response Protocol
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black text-white">
              How Our 24-Hour Dispatch Works
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DISPATCH_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-brandBlue/30 bg-navy-band p-6 shadow-navy-card"
              >
                <span className="font-mono text-3xl font-black text-brandBlue-light">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-extrabold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-surface-muted">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          {/* Van-Stocked Spares Banner */}
          <div className="mt-12 rounded-2xl blue-panel p-7 sm:p-9 text-white">
            <div className="grid gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5 space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-brandBlue/20 border border-brandBlue/40 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-brandBlue-light">
                  <PackageCheck className="h-3.5 w-3.5" />
                  First-Visit Fix Capability
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-black text-white">
                  What Our Emergency Engineers Carry On Board
                </h3>
                <p className="text-sm text-surface-muted leading-relaxed">
                  Waiting days for a trade counter to open isn&apos;t an option
                  when your restaurant is closed. Our service vans are equipped
                  with core commercial extraction parts.
                </p>
              </div>

              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
                {VAN_STOCK_SPARES.map((part) => (
                  <div
                    key={part}
                    className="flex items-start gap-2.5 rounded-xl border border-brandBlue/25 bg-navy-band px-4 py-3 text-sm text-surface"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brandBlue-light" />
                    <span>{part}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Safety Checklist + Emergency FAQs + Online Dispatch Form */}
      <section className="bg-navy-band py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-brandRed/40 bg-navy p-6 sm:p-7 shadow-navy-card space-y-5">
                <div className="inline-flex items-center gap-2 text-brandRed-light font-mono text-xs font-extrabold uppercase tracking-wider">
                  <ShieldAlert className="h-4 w-4" />
                  While You Wait For Dispatch
                </div>
                <h3 className="font-display text-2xl font-black text-white">
                  Safe Immediate Site Checks
                </h3>
                <ul className="space-y-3 text-sm text-surface-muted">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brandRed-light" />
                    <span>
                      Do not repeatedly reset a tripping breaker or RCD — this
                      can permanently destroy motor windings or inverter drives.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brandRed-light" />
                    <span>
                      Never bypass your kitchen gas interlock when extraction is
                      offline — carbon monoxide and heat accumulate rapidly.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brandRed-light" />
                    <span>
                      Locate roof access keys, ladder hatches, or plant-room
                      keys before our engineer arrives to save valuable repair
                      time.
                    </span>
                  </li>
                </ul>

                <div className="rounded-xl border border-brandBlue/30 bg-navy-band p-4 text-white">
                  <div className="flex items-center gap-2 text-xs font-mono text-surface-muted">
                    <Clock className="h-4 w-4 text-brandBlue-light" />
                    <span>24/7 Emergency Desk</span>
                  </div>
                  <a
                    href={SITE.phoneHref}
                    className="mt-2.5 flex items-center justify-center gap-2 rounded-lg bg-brandRed px-4 py-3 font-display text-sm font-extrabold text-white shadow-red-glow transition hover:bg-brandRed-dark"
                  >
                    <PhoneCall className="h-4 w-4" />
                    Call Now: {SITE.phoneDisplay}
                  </a>
                </div>
              </div>

              <div>
                <h3 className="font-display text-xl font-black text-white mb-4">
                  Emergency Call-Out FAQs
                </h3>
                <FaqAccordion items={EMERGENCY_FAQS} />
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl blue-panel p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-2.5">
                <AlertTriangle className="h-5 w-5 text-brandRed-light" />
                <h3 className="font-display text-xl sm:text-2xl font-black text-white">
                  Log An Emergency Breakdown Online
                </h3>
              </div>
              <p className="text-sm text-surface-muted mb-6">
                Enter your site postcode and fault symptoms for an immediate
                callback from our on-duty commercial extraction engineer.
              </p>
              <QuoteForm
                prefill={{
                  serviceType: "24-Hour Emergency Extractor Fan Repair",
                  urgency: "Emergency — Immediate Dispatch Needed",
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
