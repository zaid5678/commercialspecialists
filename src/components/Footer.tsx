import Link from "next/link";
import {
  Clock,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Award,
  Wrench,
  CheckCircle2,
} from "lucide-react";
import { NAV_ITEMS, SERVICE_REGIONS, SITE } from "@/data/site";
import { BrandLogo } from "./BrandLogo";

const CERTIFIED_BADGES = [
  {
    icon: ShieldCheck,
    title: "TR19® Standards",
    subtitle: "Grease Hygiene Aligned",
  },
  {
    icon: Clock,
    title: "24/7 Emergency",
    subtitle: "Rapid Dispatch Desk",
  },
  {
    icon: Award,
    title: "Fully Insured",
    subtitle: "Commercial Liability",
  },
  {
    icon: Wrench,
    title: "All Fan Makes",
    subtitle: "1-Phase & 3-Phase",
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-[#070708] pb-24 sm:pb-10">
      {/* Top subtle green engineering accent hairline */}
      <div
        className="h-px w-full bg-gradient-to-r from-transparent via-electric/50 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1400px] px-4 pt-14 sm:px-6 lg:px-8">
        {/* Certified Badges Row */}
        <div className="mb-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {CERTIFIED_BADGES.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.title}
                className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-graphite/90 px-4 py-3.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-electric/30 bg-electric/10 text-electric">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-xs sm:text-sm font-bold text-white truncate">
                    {badge.title}
                  </p>
                  <p className="text-[11px] sm:text-xs text-zinc-400 truncate">
                    {badge.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Footer Columns */}
        <div className="grid gap-10 pb-12 border-b border-white/10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo size="footer" />
            <p className="text-sm leading-relaxed text-zinc-400 max-w-sm">
              Specialist commercial kitchen extractor fan engineers delivering
              24-hour emergency breakdown repairs, TR19® compliant degreasing,
              and mechanical fan replacements across England &amp; Wales.
            </p>

            <div className="space-y-2.5 pt-1">
              <a
                href={SITE.phoneHref}
                className="group inline-flex items-center gap-3 rounded-xl border border-electric/35 bg-electric/10 px-4 py-3 transition hover:bg-electric hover:text-obsidian"
              >
                <PhoneCall className="h-5 w-5 text-electric group-hover:text-obsidian" />
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-zinc-300 group-hover:text-obsidian/80">
                    24/7 Emergency Breakdown Line
                  </span>
                  <span className="font-mono text-base font-extrabold text-white group-hover:text-obsidian">
                    {SITE.phoneDisplay}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-2.5 text-xs text-zinc-400 pt-1">
                <MapPin className="h-4 w-4 shrink-0 text-electric" />
                <span>
                  Mobile Engineering Fleet Covering England &amp; Wales
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-zinc-400">
                <Clock className="h-4 w-4 shrink-0 text-electric" />
                <span>{SITE.hours}</span>
              </div>
            </div>
          </div>

          {/* Services Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-widest text-white">
              Core Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/emergency-repair/"
                  className="text-zinc-400 transition hover:text-electric"
                >
                  24-Hour Emergency Fan Repair
                </Link>
              </li>
              <li>
                <Link
                  href="/extractor-fan-cleaning/"
                  className="text-zinc-400 transition hover:text-electric"
                >
                  TR19® Extractor Fan Cleaning
                </Link>
              </li>
              <li>
                <Link
                  href="/commercial-fan-repair/"
                  className="text-zinc-400 transition hover:text-electric"
                >
                  Commercial Fan Repair &amp; Upgrades
                </Link>
              </li>
              <li>
                <Link
                  href="/commercial-fan-repair/#motors-controllers"
                  className="text-zinc-400 transition hover:text-electric"
                >
                  Motor, Bearing &amp; Controller Faults
                </Link>
              </li>
              <li>
                <Link
                  href="/commercial-fan-repair/#replacements"
                  className="text-zinc-400 transition hover:text-electric"
                >
                  Replacement Fan Installations
                </Link>
              </li>
            </ul>
          </div>

          {/* Regions Covered */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-widest text-white">
              England &amp; Wales Regions
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {SERVICE_REGIONS.map((region) => (
                <li key={region.id}>
                  <Link
                    href={`/service-areas/#${region.id}`}
                    className="inline-flex items-center gap-1.5 text-zinc-400 transition hover:text-electric"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-electric/70" />
                    <span>{region.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-widest text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-zinc-400 transition hover:text-electric"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Compliance Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 text-xs text-zinc-500">
          <p>
            © {year} {SITE.name}. All rights reserved. Commercial Kitchen
            Extractor Fan Repairs, Cleaning &amp; Installations.
          </p>
          <p className="text-center sm:text-right">
            TR19® is a registered trademark of BESA. Services delivered in
            alignment with TR19® commercial kitchen grease hygiene guidance.
          </p>
        </div>
      </div>
    </footer>
  );
}
