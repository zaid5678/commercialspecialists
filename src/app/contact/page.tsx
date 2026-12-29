import type { Metadata } from "next";
import { Clock, MapPin, PhoneCall, ShieldCheck, Zap } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { SERVICE_REGIONS, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact & 24/7 Emergency Dispatch",
  description:
    "Contact Commercial Fan Specialists for 24-hour emergency extractor fan repair, TR19® cleaning, or a free commercial quote across England & Wales. Call 07517 758507.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumb="Contact"
        badge="24/7 Direct Dispatch & Quotes"
        title="Contact Commercial"
        highlight="Fan Specialists"
        description="Speak directly to our 24-hour commercial extraction breakdown line or request a fast quote for fan cleaning, motor repairs, or replacement installations across England & Wales."
        ctaLabel="Open Quick Quote Drawer"
      />

      <section className="bg-graphite py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            {/* Left: Direct Dispatch Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-electric/45 bg-obsidian p-6 sm:p-8 shadow-electric-sm">
                <div className="inline-flex items-center gap-2 rounded-full bg-electric/15 border border-electric/40 px-3 py-1 font-mono text-xs font-bold text-electric">
                  <Zap className="h-3.5 w-3.5" />
                  24-Hour Emergency Hotline
                </div>
                <h2 className="mt-4 font-display text-2xl font-black text-white">
                  Need An Engineer Immediately?
                </h2>
                <p className="mt-2 text-sm text-zinc-400">
                  If your commercial kitchen extraction has stopped, tripped, or
                  locked out your gas supply, call us directly for immediate
                  engineer availability.
                </p>

                <a
                  href={SITE.phoneHref}
                  className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-xl bg-electric px-6 py-4 font-mono text-lg font-extrabold text-obsidian animate-pulse-electric transition hover:bg-electric-bright"
                >
                  <PhoneCall className="h-5 w-5" />
                  <span>{SITE.phoneDisplay}</span>
                </a>
              </div>

              <div className="rounded-2xl border border-white/10 bg-obsidian p-6 space-y-4">
                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-electric" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-white">
                      Operating Hours
                    </h3>
                    <p className="mt-1 text-sm text-zinc-400">{SITE.hours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-white/8 pt-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-electric" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-white">
                      Service Coverage
                    </h3>
                    <p className="mt-1 text-sm text-zinc-400">
                      England &amp; Wales:{" "}
                      {SERVICE_REGIONS.map((r) => r.name).join(", ")}.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-white/8 pt-4">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-electric" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-white">
                      Standards &amp; Insurance
                    </h3>
                    <p className="mt-1 text-sm text-zinc-400">
                      Fully insured commercial extraction engineers delivering
                      TR19® standards-aligned degreasing and safe electrical
                      repairs.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Quote & Dispatch Form */}
            <div className="lg:col-span-7 rounded-2xl border border-white/12 bg-obsidian p-6 sm:p-8 shadow-card-dark">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-electric">
                Online Dispatch &amp; Quotation
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-black text-white">
                Send Us Your Fan Details
              </h2>
              <p className="mt-2 mb-6 text-sm text-zinc-400">
                Complete the form below for planned TR19® fan cleaning,
                mechanical repairs, replacement quotes, or urgent breakdown
                callbacks.
              </p>
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
