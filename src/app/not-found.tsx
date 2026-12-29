import Link from "next/link";
import { ArrowLeft, PhoneCall } from "lucide-react";
import { SITE } from "@/data/site";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-obsidian engineering-grid px-4 py-20">
      <div className="max-w-lg text-center space-y-6">
        <span className="inline-block rounded-full border border-electric/35 bg-electric/10 px-4 py-1 font-mono text-xs font-bold text-electric">
          ERROR 404
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-black text-white">
          Page Not Found
        </h1>
        <p className="text-zinc-400 text-base">
          The page you are looking for has moved or does not exist. If your
          commercial kitchen extractor fan has stopped, call our 24/7 dispatch
          line directly.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-electric px-6 py-3.5 font-display text-sm font-extrabold text-obsidian hover:bg-electric-bright transition"
          >
            <PhoneCall className="h-4 w-4" />
            Call 24/7: {SITE.phoneDisplay}
          </a>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-graphite px-6 py-3.5 font-display text-sm font-bold text-white hover:border-electric hover:text-electric transition"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
