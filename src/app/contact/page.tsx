import type { Metadata } from "next";
import {
  Camera,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQS, SERVICE_REGIONS, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact & 24/7 Emergency Dispatch",
  description:
    "Contact Commercial Fan Repairs for 24-hour emergency extractor fan repair, TR19® cleaning, or a free commercial quote across England & Wales. Call 07517758507.",
};

const FAST_QUOTE_TIPS = [
  "Your commercial premises postcode and venue type",
  "Whether the fan supply is single-phase (230V) or three-phase (400V)",
  "Fan location (rooftop, external wall, loft/ceiling void, or plant room)",
  "Observed symptoms (tripping RCD, grinding noise, gas interlock lockout, or TR19® clean due)",
  "Make/model or photo of the fan data plate & speed controller if accessible",
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumb="Contact"
        badge="24/7 Direct Dispatch & Quotes"
        badgeVariant="red"
        title="Contact Commercial"
        highlight="Fan Repairs"
        description="Speak directly to our 24-hour commercial extraction breakdown line or request a fast quote for fan cleaning, motor repairs, or replacement installations across England & Wales."
        ctaLabel="Open Quick Quote Drawer"
      />

      <section className="bg-navy-band blue-band-glow py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            {/* Left: Direct Dispatch Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-brandRed/45 bg-navy p-6 sm:p-8 text-white shadow-navy-elevated">
                <div className="inline-flex items-center gap-2 rounded-full bg-brandRed px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-white">
                  <Zap className="h-3.5 w-3.5" />
                  24-Hour Emergency Hotline
                </div>
                <h2 className="mt-4 font-display text-2xl font-black text-white">
                  Need An Engineer Immediately?
                </h2>
                <p className="mt-2 text-sm text-surface-muted leading-relaxed">
                  If your commercial kitchen extraction has stopped, tripped, or
                  locked out your gas supply, call us directly for immediate
                  engineer availability across England &amp; Wales.
                </p>

                <a
                  href={SITE.phoneHref}
                  className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-xl bg-brandRed px-6 py-4 font-mono text-lg font-extrabold text-white shadow-red-glow animate-pulse-red transition hover:bg-brandRed-dark"
                >
                  <PhoneCall className="h-5 w-5" />
                  <span>{SITE.phoneDisplay}</span>
                </a>
              </div>

              {/* Direct Details Card */}
              <div className="rounded-2xl blue-panel p-6 space-y-4">
                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brandBlue-light" />
                  <div>
                    <h3 className="font-display text-sm font-extrabold text-white">
                      Email &amp; Quotations Desk
                    </h3>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="mt-1 block text-sm font-medium text-brandBlue-light hover:underline"
                    >
                      {SITE.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-brandBlue/25 pt-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brandBlue-light" />
                  <div>
                    <h3 className="font-display text-sm font-extrabold text-white">
                      Operating Hours
                    </h3>
                    <p className="mt-1 text-sm text-surface-muted">
                      {SITE.hours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-brandBlue/25 pt-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brandBlue-light" />
                  <div>
                    <h3 className="font-display text-sm font-extrabold text-white">
                      England &amp; Wales Service Coverage
                    </h3>
                    <p className="mt-1 text-sm text-surface-muted">
                      {SERVICE_REGIONS.map((r) => r.name).join(", ")}.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-brandBlue/25 pt-4">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brandBlue-light" />
                  <div>
                    <h3 className="font-display text-sm font-extrabold text-white">
                      Standards &amp; Commercial Insurance
                    </h3>
                    <p className="mt-1 text-sm text-surface-muted">
                      £5M commercial public liability insured engineers
                      delivering TR19® aligned degreasing and safe electrical
                      repairs.
                    </p>
                  </div>
                </div>
              </div>

              {/* Helpful Fast-Quote Info Card */}
              <div className="rounded-2xl border border-brandBlue/40 bg-brandBlue/15 p-6">
                <div className="flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-wider text-brandBlue-light">
                  <Camera className="h-4 w-4" />
                  Help Us Quote Faster
                </div>
                <h3 className="mt-2 font-display text-base font-extrabold text-white">
                  Helpful Details To Include
                </h3>
                <ul className="mt-3 space-y-2 text-xs sm:text-sm text-surface">
                  {FAST_QUOTE_TIPS.map((tip) => (
                    <li key={tip} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brandBlue-light" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Quote & Dispatch Form */}
            <div className="lg:col-span-7 space-y-8">
              <div className="rounded-2xl blue-panel p-6 sm:p-8">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-brandBlue-light">
                  Online Dispatch &amp; Quotation
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-black text-white">
                  Send Us Your Commercial Fan Details
                </h2>
                <p className="mt-2 mb-6 text-sm text-surface-muted">
                  Complete the form below for planned TR19® fan cleaning,
                  mechanical repairs, replacement quotes, or urgent breakdown
                  callbacks.
                </p>
                <QuoteForm />
              </div>

              <div>
                <h3 className="font-display text-xl font-black text-white mb-4">
                  Frequently Asked Questions
                </h3>
                <FaqAccordion items={HOME_FAQS.slice(0, 4)} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
