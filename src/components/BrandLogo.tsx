import Link from "next/link";
import { SITE } from "@/data/site";

interface BrandLogoProps {
  variant?: "header" | "footer";
  className?: string;
}

export function BrandLogo({
  variant = "header",
  className = "",
}: BrandLogoProps) {
  if (variant === "footer") {
    return (
      <Link
        href="/"
        aria-label={`${SITE.name} — Home`}
        className={`inline-flex items-center rounded-xl bg-white px-4 py-2.5 shadow-xl ring-1 ring-white/30 transition hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue ${className}`}
      >
        <img
          src="/images/commercial-fan-repairs-logo.jpg"
          alt="Commercial Fan Repairs — Repairs, Replacements, Installations"
          width={1536}
          height={605}
          className="h-14 sm:h-16 w-auto object-contain select-none"
        />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      aria-label={`${SITE.name} — Home`}
      className={`inline-flex items-center shrink-0 rounded-xl bg-white px-2.5 py-1.5 sm:px-3 sm:py-1.5 shadow-lg ring-1 ring-white/30 transition hover:shadow-blue-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue ${className}`}
    >
      <img
        src="/images/commercial-fan-repairs-logo.jpg"
        alt="Commercial Fan Repairs — Repairs, Replacements, Installations"
        width={1536}
        height={605}
        className="h-11 sm:h-13 md:h-14 xl:h-[54px] 2xl:h-[62px] w-auto object-contain select-none"
      />
    </Link>
  );
}
