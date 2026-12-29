import Link from "next/link";
import {
  Award,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Wrench,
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
    subtitle: "£5M Commercial Liability",
  },
  {
    icon: Wrench,
    title: "All Fan Makes",
    subtitle: "1-Phase & 3-Phase Systems",
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-navy text-white pb-24 sm:pb-10">
      {/* Dual-accent engineering top stripe (Electric Blue + Deep Red) */}
      <div className="flex h-1.5 w-full" aria-hidden="true">
        <div className="w-2/3 bg-brandBlue" />
        <div className="w-1/3 bg-brandRed" />
      </div>

      <div className="mx-auto max-w-[1400px] px-4 pt-14 sm:px-6 lg:px-8">
        {/* Certified Compliance Badges Strip */}
        <div className="mb-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {CERTIFIED_BADGES.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.title}
                className="flex items-center gap-3.5 rounded-xl border border-white/12 bg-navy-mid/70 px-4 py-3.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brandBlue/20 border border-brandBlue/40 text-brandBlue-light">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-xs sm:text-sm font-bold text-white truncate">
                    {badge.title}
                  </p>
                  <p className="text-[11px] sm:text-xs text-slate-300 truncate">
                    {badge.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Footer Columns */}
        <div className="grid gap-10 pb-12 border-b border-white/12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="footer" />
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              Specialist UK commercial kitchen extractor fan engineers
              delivering 24-hour emergency breakdown repairs, TR19® compliant
              grease hygiene cleaning, and mechanical replacements across
              England &amp; Wales.
            </p>

            <div className="space-y-3 pt-1">
              <a
                href={SITE.phoneHref}
                className="group inline-flex items-center gap-3 rounded-xl bg-brandRed px-4 py-3 shadow-red-glow transition hover:bg-brandRed-dark"
              >
                <PhoneCall className="h-5 w-5 text-white" />
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-white/85">
                    24/7 Emergency Breakdown Line
                  </span>
                  <span className="font-mono text-base font-extrabold text-white">
                    {SITE.phoneDisplay}
                  </span>
                </div>
              </a>

              <div className="space-y-2 pt-1 text-xs text-slate-300">
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-2.5 transition hover:text-brandBlue-light"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brandBlue-light" />
                  <span>{SITE.email}</span>
                </a>
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-brandBlue-light" />
                  <span>
                    Mobile Engineering Fleet Covering England &amp; Wales
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-brandBlue-light" />
                  <span>{SITE.hours}</span>
                </div>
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
                  className="text-slate-300 transition hover:text-brandBlue-light"
                >
                  24-Hour Emergency Fan Repair
                </Link>
              </li>
              <li>
                <Link
                  href="/extractor-fan-cleaning/"
                  className="text-slate-300 transition hover:text-brandBlue-light"
                >
                  TR19® Extractor Fan Cleaning
                </Link>
              </li>
              <li>
                <Link
                  href="/commercial-fan-repair/"
                  className="text-slate-300 transition hover:text-brandBlue-light"
                >
                  Commercial Fan Repair &amp; Upgrades
                </Link>
              </li>
              <li>
                <Link
                  href="/commercial-fan-repair/#motors-controllers"
                  className="text-slate-300 transition hover:text-brandBlue-light"
                >
                  Motor, Bearing &amp; Controller Faults
                </Link>
              </li>
              <li>
                <Link
                  href="/commercial-fan-repair/#replacements"
                  className="text-slate-300 transition hover:text-brandBlue-light"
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
                    className="inline-flex items-center gap-1.5 text-slate-300 transition hover:text-brandBlue-light"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brandBlue-light" />
                    <span>{region.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-widest text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition hover:text-brandBlue-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Compliance Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 text-xs text-slate-400">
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
