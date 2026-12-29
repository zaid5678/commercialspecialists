import { Building2, CheckCircle2, Gauge, Shield, Wrench } from "lucide-react";
import { SECTORS_SERVED } from "@/data/site";

const ENGINEERING_PILLARS = [
  {
    icon: Wrench,
    metric: "All Makes & Models",
    detail: "Boxed centrifugal, axial, inline & rooftop commercial units",
  },
  {
    icon: Gauge,
    metric: "First-Visit Diagnostics",
    detail: "Vans stocked with bearings, capacitors, belts & controllers",
  },
  {
    icon: Shield,
    metric: "TR19® Grease Compliance",
    detail: "Insurance-aligned cleaning & post-service documentation",
  },
  {
    icon: Building2,
    metric: "Commercial Kitchen Only",
    detail: "Dedicated hospitality, catering & industrial ventilation specialists",
  },
];

export function SectorsTrustStrip() {
  return (
    <section className="border-b border-white/10 bg-graphite">
      <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8">
        {/* 4 Engineering Proof Pillars */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ENGINEERING_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.metric}
                className="flex items-start gap-3.5 rounded-xl border border-white/8 bg-obsidian/70 p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-electric/25 bg-electric/10 text-electric">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-sm font-bold text-white">
                    {item.metric}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Commercial Sectors Bar */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-6">
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-zinc-400">
            Trusted By Commercial Operators:
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {SECTORS_SERVED.map((sector) => (
              <span
                key={sector}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-obsidian/80 px-3 py-1 text-xs font-medium text-zinc-300"
              >
                <CheckCircle2 className="h-3 w-3 text-electric" />
                {sector}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
