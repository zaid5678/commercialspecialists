import Link from "next/link";
import { SITE } from "@/data/site";

interface BrandLogoProps {
  size?: "header" | "footer";
  className?: string;
}

export function BrandLogo({ size = "header", className = "" }: BrandLogoProps) {
  const heightClasses =
    size === "header"
      ? "h-9 sm:h-10 2xl:h-12 w-auto"
      : "h-14 sm:h-16 w-auto";

  return (
    <Link
      href="/"
      aria-label={`${SITE.name} — Home`}
      className={`inline-flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric rounded-sm ${className}`}
    >
      {/* Exact brand logo supplied by client (f38e9c68.jpg) */}
      <img
        src="/images/logo.jpg"
        alt="Commercial Fan Specialists — Repairs, Replacements, Installations"
        width={2000}
        height={666}
        className={`${heightClasses} object-contain logo-blend select-none`}
      />
    </Link>
  );
}
