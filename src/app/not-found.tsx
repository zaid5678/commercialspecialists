import Link from "next/link";
import { ArrowLeft, PhoneCall } from "lucide-react";
import { SITE } from "@/data/site";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-surface light-grid px-4 py-20">
      <div className="max-w-lg rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 text-center shadow-card-elevated space-y-6">
        <span className="inline-block rounded-full bg-brandRed-soft border border-brandRed/25 px-4 py-1 font-mono text-xs font-extrabold text-brandRed">
          ERROR 404
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-black text-navy">
          Page Not Found
        </h1>
        <p className="text-slate-600 text-base">
          The page you are looking for has moved or does not exist. If your
          commercial kitchen extractor fan has stopped, call our 24/7 dispatch
          line directly.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brandRed px-6 py-3.5 font-display text-sm font-extrabold text-white shadow-red-glow hover:bg-brandRed-dark transition"
          >
            <PhoneCall className="h-4 w-4" />
            Call 24/7: {SITE.phoneDisplay}
          </a>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3.5 font-display text-sm font-bold text-white hover:bg-brandBlue transition"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
