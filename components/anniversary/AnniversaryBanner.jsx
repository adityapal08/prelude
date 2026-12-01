import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ANNIVERSARY_INFO } from "@/lib/preludeData";

export default function AnniversaryBanner() {
  return (
    <section
      aria-label="PRELUDE 18th Year Anniversary"
      className="relative bg-obsidian border-y border-white/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-5 sm:py-6">
        <Link
          href="/anniversary"
          className="group flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.26em] text-offwhite">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-crimson" />
              {ANNIVERSARY_INFO.label}
            </span>

            <span className="hidden sm:inline text-white/20">/</span>

            <p className="font-display text-sm sm:text-base font-bold uppercase tracking-wide text-offwhite/90 group-hover:text-offwhite transition-colors">
              {ANNIVERSARY_INFO.headline}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between md:justify-end gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              {ANNIVERSARY_INFO.eventDateDisplay} &bull; {ANNIVERSARY_INFO.venueShort}
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-charcoal px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-offwhite transition-all duration-300 group-hover:border-crimson group-hover:bg-crimson">
              <span>Experience</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
