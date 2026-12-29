import type { Metadata } from "next";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  PhoneCall,
  ShieldAlert,
  Wrench,
  Zap,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { EmergencyCtaBanner } from "@/components/EmergencyCtaBanner";
import { QuoteForm } from "@/components/QuoteForm";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "24-Hour Emergency Commercial Extractor Fan Repair",
  description:
    "Urgent 24/7 commercial kitchen extractor fan breakdown repair across England & Wales. Motor failure, electrical faults, tripping circuits, excessive noise & gas interlock lockouts. Call 07517 758507.",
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
    title: "Call 07517 758507 (24/7)",
    body: "Speak directly with our extraction dispatch desk. We assess your fan type, phase supply, and symptom immediately.",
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
        title="24-Hour Emergency Commercial"
        highlight="Extractor Fan Repair"
        description="Immediate breakdown response across England & Wales when your commercial kitchen canopy or extraction fan stops, trips, or locks out your gas supply."
        ctaLabel="Request Urgent Callback"
        quotePrefill={{
          serviceType: "24-Hour Emergency Extractor Fan Repair",
          urgency: "Emergency — Immediate Dispatch Needed",
        }}
        imageSrc="/images/hero-engineer.jpg"
        imageAlt="Specialist commercial extraction engineer performing 24-hour emergency fan fault diagnosis"
      />

      {/* Emergency Fault Matrix */}
      <section className="border-b border-white/10 bg-graphite py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-electric">
              Breakdown Fault Coverage
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black text-white">
              Emergency Extraction Faults We Resolve 24/7
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              A dead extractor fan can close a commercial kitchen in minutes.
              Our engineers diagnose and fix both electrical and mechanical
              extraction failures on all commercial canopy fan systems.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {EMERGENCY_FAULTS.map((fault) => (
              <div
                key={fault.title}
                className="rounded-2xl p-6 card-surface card-surface-hover"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-electric/35 bg-electric/10 text-electric">
                  <Zap className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-extrabold text-white">
                  {fault.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {fault.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Dispatch Workflow */}
      <section className="border-b border-white/10 bg-obsidian py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-electric">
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
                className="rounded-2xl border border-white/10 bg-graphite p-6"
              >
                <span className="font-mono text-3xl font-black text-electric">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-extrabold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          {/* Safety Checklist + Form */}
          <div className="mt-14 grid gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 rounded-2xl border border-electric/35 bg-graphite p-6 sm:p-8 space-y-5">
              <div className="inline-flex items-center gap-2 text-electric font-mono text-xs font-bold uppercase tracking-wider">
                <ShieldAlert className="h-4 w-4" />
                While You Wait For Dispatch
              </div>
              <h3 className="font-display text-2xl font-black text-white">
                Safe Immediate Checks
              </h3>
              <ul className="space-y-3 text-sm text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                  <span>
                    Do not repeatedly reset a tripping breaker or RCD — this can
                    destroy motor windings or inverters.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                  <span>
                    Never bypass your kitchen gas interlock when extraction is
                    offline — carbon monoxide and heat build rapidly.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                  <span>
                    Ensure roof ladders, plant room keys, or loft hatches are
                    accessible for our engineer to speed up repair.
                  </span>
                </li>
              </ul>

              <div className="rounded-xl border border-white/10 bg-obsidian p-4">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                  <Clock className="h-4 w-4 text-electric" />
                  <span>24/7 Emergency Desk</span>
                </div>
                <a
                  href={SITE.phoneHref}
                  className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-electric px-4 py-3 font-display text-sm font-extrabold text-obsidian transition hover:bg-electric-bright"
                >
                  <PhoneCall className="h-4 w-4" />
                  Call Now: {SITE.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-white/12 bg-graphite p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-2.5">
                <AlertTriangle className="h-5 w-5 text-electric" />
                <h3 className="font-display text-xl font-extrabold text-white">
                  Log An Emergency Breakdown Online
                </h3>
              </div>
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
