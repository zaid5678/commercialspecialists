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
        className={`inline-flex items-center rounded-xl bg-white px-4 py-2.5 shadow-lg ring-1 ring-white/20 transition hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue ${className}`}
      >
        <img
          src="/images/logo.jpg"
          alt="Commercial Fan Repairs — Repairs, Replacements, Installations"
          width={1536}
          height={605}
          className="h-11 sm:h-12 w-auto object-contain select-none"
        />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      aria-label={`${SITE.name} — Home`}
      className={`inline-flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue rounded-sm ${className}`}
    >
      <img
        src="/images/logo.jpg"
        alt="Commercial Fan Repairs — Repairs, Replacements, Installations"
        width={1536}
        height={605}
        className="h-10 sm:h-11 2xl:h-[52px] w-auto object-contain select-none"
      />
    </Link>
  );
}
