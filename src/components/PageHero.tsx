"use client";

import Link from "next/link";
import { ArrowRight, ChevronRight, PhoneCall } from "lucide-react";
import { SITE } from "@/data/site";
import { useQuoteModal, type QuotePrefill } from "./QuoteModalContext";

interface PageHeroProps {
  breadcrumb: string;
  badge: string;
  badgeVariant?: "blue" | "red";
  title: string;
  highlight?: string;
  description: string;
  ctaLabel?: string;
  quotePrefill?: QuotePrefill;
  imageSrc?: string;
  imageAlt?: string;
}

export function PageHero({
  breadcrumb,
  badge,
  badgeVariant = "blue",
  title,
  highlight,
  description,
  ctaLabel = "Get a Free Quote",
  quotePrefill,
  imageSrc,
  imageAlt,
}: PageHeroProps) {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section className="relative overflow-hidden border-b border-brandBlue/25 bg-navy blueprint-grid py-12 sm:py-16 lg:py-20 text-white">
      <div
        className="pointer-events-none absolute inset-0 blue-radial-glow"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-1.5 text-xs font-mono text-surface-muted"
        >
          <Link href="/" className="hover:text-brandBlue-light transition">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-brandBlue/60" />
          <span className="text-white font-semibold">{breadcrumb}</span>
        </nav>

        <div
          className={
            imageSrc
              ? "grid items-center gap-10 lg:grid-cols-12"
              : "max-w-4xl space-y-6"
          }
        >
          <div className={imageSrc ? "lg:col-span-7 space-y-5" : "space-y-5"}>
            <div
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[11px] font-extrabold uppercase tracking-widest ${
                badgeVariant === "red"
                  ? "bg-brandRed text-white shadow-red-glow"
                  : "border border-brandBlue/50 bg-brandBlue/20 text-brandBlue-light"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              {badge}
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-[1.08]">
              {title}{" "}
              {highlight && (
                <span className="text-brandBlue-light">{highlight}</span>
              )}
            </h1>

            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-surface-muted">
              {description}
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brandRed px-6 py-3.5 font-display text-sm sm:text-base font-extrabold text-white shadow-red-glow transition hover:bg-brandRed-dark"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Call 24/7: {SITE.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={() => openQuoteModal(quotePrefill)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brandBlue px-6 py-3.5 font-display text-sm sm:text-base font-bold text-white shadow-blue-glow transition hover:bg-brandBlue-dark"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {imageSrc && (
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-brandBlue/35 bg-navy-card p-2.5 shadow-navy-elevated">
                <div className="aspect-[16/10] overflow-hidden rounded-xl">
                  <img
                    src={imageSrc}
                    alt={imageAlt || title}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
