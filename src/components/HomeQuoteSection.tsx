import { CheckCircle2, Clock, PhoneCall, ShieldCheck } from "lucide-react";
import { HOME_FAQS, SITE } from "@/data/site";
import { QuoteForm } from "./QuoteForm";
import { FaqAccordion } from "./FaqAccordion";

export function HomeQuoteAndFaqSection() {
  return (
    <section id="quote" className="bg-graphite py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Direct Quote Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/12 bg-obsidian p-6 sm:p-8 shadow-card-dark">
              <div className="mb-6">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-electric">
                  Fast Commercial Quote &amp; Booking
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-black text-white">
                  Book an Extractor Fan Engineer or Free Quote
                </h2>
                <p className="mt-2 text-sm text-zinc-400">
                  Tell us your postcode and fan issue for rapid scheduling
                  across England &amp; Wales.
                </p>
              </div>
              <QuoteForm />
            </div>
          </div>

          {/* Right: Technical FAQs + Direct Guarantee */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-electric">
                Engineering &amp; Compliance FAQ
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-black text-white">
                Common Commercial Extraction Questions
              </h2>
            </div>

            <FaqAccordion items={HOME_FAQS} />

            {/* Direct Emergency Card */}
            <div className="rounded-2xl border border-electric/35 bg-obsidian p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-electric/15 border border-electric/40 text-electric">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-base font-extrabold text-white">
                    Prefer Speaking Directly To An Engineer?
                  </p>
                  <p className="text-xs text-zinc-400">
                    24 hours a day, 7 days a week across England &amp; Wales
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-zinc-300">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-electric" />
                  Fully Insured Team
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-electric" />
                  TR19® Compliant Work
                </span>
              </div>

              <a
                href={SITE.phoneHref}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-electric px-5 py-3.5 font-display text-sm font-extrabold text-obsidian transition hover:bg-electric-bright"
              >
                <PhoneCall className="h-4 w-4" />
                Call Now: {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
