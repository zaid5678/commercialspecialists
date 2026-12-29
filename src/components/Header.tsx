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
    <header className="sticky top-0 z-50 w-full">
      {/* Top Emergency Announcement Bar */}
      <div className="border-b border-electric/25 bg-[#050506]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-center px-3 py-2 sm:px-6">
          <a
            href={SITE.phoneHref}
            className="group inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center text-[11px] sm:text-xs md:text-[13px] font-medium text-zinc-200 transition hover:text-white"
          >
            <span className="inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full rounded-full bg-electric opacity-80 animate-beacon-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-electric" />
              </span>
              <span>
                24-Hour Emergency Commercial Fan Repair across England &amp;
                Wales
              </span>
            </span>
            <span className="hidden sm:inline text-zinc-600" aria-hidden="true">
              •
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono font-bold text-electric group-hover:text-electric-bright">
              <PhoneCall className="h-3.5 w-3.5" />
              Call Now: {SITE.phoneDisplay}
            </span>
          </a>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="border-b border-white/10 bg-obsidian/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1460px] items-center justify-between gap-2 2xl:gap-3 px-3 py-2.5 sm:px-5 2xl:px-6">
          {/* Left: Exact Brand Logo */}
          <BrandLogo size="header" />

          {/* Center Nav (Desktop xl+) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center justify-center gap-0.5 2xl:gap-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-md px-1.5 2xl:px-2.5 py-2 text-[11.5px] 2xl:text-[13px] font-medium transition ${
                    active
                      ? "bg-white/[0.06] text-electric"
                      : "text-zinc-300 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Pulsing Electric Green Emergency CTA + Get a Quote */}
          <div className="flex items-center gap-1.5 2xl:gap-2.5 shrink-0">
            <a
              href={SITE.phoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 2xl:gap-2 whitespace-nowrap rounded-lg bg-electric px-2.5 2xl:px-3.5 py-2 2xl:py-2.5 font-display text-[11.5px] 2xl:text-[13px] font-extrabold tracking-tight text-obsidian animate-pulse-electric transition hover:bg-electric-bright"
            >
              <PhoneCall className="h-3.5 w-3.5 shrink-0" />
              <span>Emergency Repair: {SITE.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="hidden md:inline-flex items-center justify-center whitespace-nowrap rounded-lg border border-white/25 bg-white/[0.03] px-2.5 2xl:px-3.5 py-2 2xl:py-2.5 font-display text-[11.5px] 2xl:text-[13px] font-bold text-white transition hover:border-electric hover:text-electric"
            >
              Get a Quote
            </button>

            {/* Mobile Quick Call Icon */}
            <a
              href={SITE.phoneHref}
              aria-label={`Call 24/7 Emergency Repair ${SITE.phoneDisplay}`}
              className="inline-flex sm:hidden items-center gap-1.5 rounded-lg bg-electric px-3 py-2 font-display text-xs font-extrabold text-obsidian animate-pulse-electric"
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
              className="inline-flex xl:hidden items-center justify-center rounded-lg border border-white/15 bg-graphite p-2.5 text-zinc-200 transition hover:border-electric/60 hover:text-white"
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

      {/* Tablet / Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] z-50 xl:hidden overflow-y-auto border-t border-white/10 bg-obsidian/98 backdrop-blur-xl">
          <div className="mx-auto flex max-w-2xl flex-col gap-6 px-5 py-6 pb-28">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3.5 font-display text-base font-bold transition ${
                      active
                        ? "border-electric/45 bg-electric/10 text-electric"
                        : "border-white/8 bg-graphite/70 text-zinc-100 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.href === "/emergency-repair/" && (
                      <span className="rounded bg-electric px-2 py-0.5 font-mono text-[10px] font-extrabold text-obsidian">
                        24/7
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="space-y-3 border-t border-white/10 pt-5">
              <a
                href={SITE.phoneHref}
                className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-electric px-5 py-4 font-display text-base font-extrabold text-obsidian shadow-electric-sm"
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
                className="flex w-full items-center justify-center rounded-xl border border-white/25 bg-graphite px-5 py-3.5 font-display text-base font-bold text-white transition hover:border-electric hover:text-electric"
              >
                Get a Free Quote
              </button>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-graphite/60 p-4 text-xs text-zinc-300">
              <ShieldCheck className="h-5 w-5 shrink-0 text-electric" />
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
