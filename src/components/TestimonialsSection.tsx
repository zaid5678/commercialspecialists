import { Building2, Quote, Star } from "lucide-react";
import { SECTORS_SERVED, TESTIMONIALS } from "@/data/site";

export function TestimonialsSection() {
  return (
    <section className="border-b border-brandBlue/25 bg-navy-band blue-band-glow py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-brandBlue/20 border border-brandBlue/45 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-brandBlue-light">
              Commercial Hospitality Feedback
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-black tracking-tight text-white">
              Trusted By UK Kitchen Managers &amp; Hospitality Groups
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 rounded-xl border border-brandBlue/30 bg-navy px-4 py-3">
            <div className="flex items-center gap-0.5 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span className="text-xs font-bold text-white">
              Rated 5/5 by Commercial Kitchen Operators
            </span>
          </div>
        </div>

        {/* 4 Testimonial Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.author}
              className="flex flex-col justify-between rounded-2xl blue-card p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="rounded-full bg-brandBlue/20 border border-brandBlue/40 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-brandBlue-light">
                    {item.service}
                  </span>
                </div>

                <Quote className="h-7 w-7 text-brandBlue-light/30 mb-2" />
                <blockquote className="text-sm sm:text-base leading-relaxed text-surface font-medium">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 flex items-center justify-between gap-3 border-t border-brandBlue/25 pt-4">
                <div>
                  <p className="font-display text-sm font-extrabold text-white">
                    {item.author}
                  </p>
                  <p className="text-xs text-surface-muted">
                    {item.role}, {item.venue}
                  </p>
                </div>
                <span className="font-mono text-xs font-bold text-brandBlue-light">
                  {item.location}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Hospitality Sectors Served Bar */}
        <div className="mt-12 rounded-2xl border border-brandBlue/35 bg-navy p-6 sm:p-7 text-white shadow-navy-card">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Building2 className="h-5 w-5 text-brandBlue-light" />
              <span className="font-display text-sm font-extrabold uppercase tracking-wider">
                Commercial Sectors Supported:
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SECTORS_SERVED.map((sector) => (
                <span
                  key={sector}
                  className="rounded-full border border-brandBlue/30 bg-navy-band px-3 py-1 text-xs font-medium text-surface"
                >
                  {sector}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
