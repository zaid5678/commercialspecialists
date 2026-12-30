"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, PhoneCall, ShieldCheck, X } from "lucide-react";
import { NAV_ITEMS, SITE } from "@/data/site";
import { BrandLogo } from "./BrandLogo";
import { useQuoteModal } from "./QuoteModalContext";

export function Header() {
  const pathname = usePathname();
  const { openQuoteModal } = useQuoteModal();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <header className="sticky top-0 z-50 w-full shadow-lg">
      {/* Top Emergency Utility Bar — Deepest Midnight Navy */}
      <div className="bg-navy-deep text-white border-b border-brandBlue/25">
        <div className="mx-auto flex max-w-[1480px] items-center justify-center lg:justify-between gap-4 px-3 py-2 sm:px-5 2xl:px-6">
          <a
            href={SITE.phoneHref}
            className="group inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center text-[11px] sm:text-xs md:text-[13px] font-medium text-surface transition hover:text-white"
          >
            <span className="inline-flex items-center gap-1.5 rounded bg-brandRed px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-80 animate-beacon-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
              </span>
              24/7 LIVE
            </span>
            <span>
              24-Hour Emergency Commercial Fan Repair across England &amp; Wales
            </span>
            <span className="hidden sm:inline text-white/30" aria-hidden="true">
              •
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono font-bold text-white underline decoration-brandRed decoration-2 underline-offset-4 group-hover:text-brandBlue-light">
              <PhoneCall className="h-3.5 w-3.5 text-brandRed-light" />
              Call Now: {SITE.phoneDisplay}
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-4 text-[11px] font-mono text-surface-muted shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-brandBlue-light" />
              TR19® Compliant
            </span>
            <span className="text-white/25">|</span>
            <span>Fully Insured Engineers</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar — Midnight Navy Blue with Prominent Enlarged Logo */}
      <div className="bg-navy/95 backdrop-blur-md border-b border-brandBlue/30">
        <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-2 2xl:gap-4 px-3 py-2.5 sm:px-5 2xl:px-6">
          {/* Left: Enlarged New Brand Logo */}
          <BrandLogo variant="header" />

          {/* Center Navigation (Desktop xl+) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center justify-center gap-0.5 2xl:gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative whitespace-nowrap rounded-lg px-1.5 2xl:px-2.5 py-2 text-[11.5px] 2xl:text-[13px] font-semibold transition ${
                    active
                      ? "bg-brandBlue/20 text-white"
                      : "text-surface-muted hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute inset-x-2 -bottom-[11px] h-[3px] rounded-t-full bg-brandBlue"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Pulsing Deep Red Emergency CTA + Electric Blue Quote CTA */}
          <div className="flex items-center gap-1.5 2xl:gap-2.5 shrink-0">
            <a
              href={SITE.phoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 2xl:gap-2 whitespace-nowrap rounded-lg bg-brandRed px-2.5 2xl:px-4 py-2.5 font-display text-[11.5px] 2xl:text-[13px] font-extrabold tracking-tight text-white shadow-red-glow animate-pulse-red transition hover:bg-brandRed-dark"
            >
              <PhoneCall className="h-3.5 w-3.5 shrink-0" />
              <span>Emergency Repair: {SITE.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="hidden md:inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-brandBlue px-3 2xl:px-4 py-2.5 font-display text-[11.5px] 2xl:text-[13px] font-bold text-white shadow-blue-glow transition hover:bg-brandBlue-dark"
            >
              Get a Quote
            </button>

            {/* Mobile Quick Call */}
            <a
              href={SITE.phoneHref}
              aria-label={`Call 24/7 Emergency Repair ${SITE.phoneDisplay}`}
              className="inline-flex sm:hidden items-center gap-1.5 rounded-lg bg-brandRed px-3 py-2 font-display text-xs font-extrabold text-white animate-pulse-red"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              <span>24/7 Call</span>
            </a>

            {/* Mobile / Tablet Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open navigation menu"}
              className="inline-flex xl:hidden items-center justify-center rounded-lg border border-brandBlue/35 bg-navy-card p-2.5 text-white transition hover:border-brandBlue hover:bg-brandBlue"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Tablet / Mobile Navigation Drawer — Rich Midnight Navy */}
      {mobileOpen && (
        <div className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] z-50 xl:hidden overflow-y-auto border-t border-brandBlue/30 bg-navy">
          <div className="mx-auto flex max-w-2xl flex-col gap-6 px-5 py-6 pb-28">
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col gap-1.5"
            >
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3.5 font-display text-base font-bold transition ${
                      active
                        ? "border-brandBlue bg-brandBlue/20 text-white"
                        : "border-brandBlue/20 bg-navy-band text-surface hover:border-brandBlue hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.href === "/emergency-repair/" && (
                      <span className="rounded bg-brandRed px-2 py-0.5 font-mono text-[10px] font-extrabold text-white">
                        24/7
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="space-y-3 border-t border-brandBlue/25 pt-5">
              <a
                href={SITE.phoneHref}
                className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-brandRed px-5 py-4 font-display text-base font-extrabold text-white shadow-red-glow"
              >
                <PhoneCall className="h-5 w-5" />
                Emergency Repair: {SITE.phoneDisplay}
              </a>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openQuoteModal();
                }}
                className="flex w-full items-center justify-center rounded-xl bg-brandBlue px-5 py-3.5 font-display text-base font-bold text-white shadow-blue-glow transition hover:bg-brandBlue-dark"
              >
                Get a Free Quote
              </button>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-brandBlue/25 bg-navy-band p-4 text-xs text-surface-muted">
              <ShieldCheck className="h-5 w-5 shrink-0 text-brandBlue-light" />
              <span>
                TR19® Compliant Commercial Extraction Specialists • Fully
                Insured Engineers Across England &amp; Wales
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
