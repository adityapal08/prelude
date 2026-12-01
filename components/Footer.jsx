import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { INSTITUTE_INFO, NAV_LINKS } from "@/lib/preludeData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-charcoal border-t border-white/10 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" aria-label="Back to PRELUDE Home">
              <BrandLogo showSubtitle />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              {INSTITUTE_INFO.category} dedicated to helping beginners and
              passionate musicians find their rhythm and play their story.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-offwhite/90">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted hover:text-offwhite transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-offwhite/90">
              Institute Details
            </h3>
            <div className="space-y-3 text-sm text-muted">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="h-4 w-4 text-offwhite/75 shrink-0 mt-0.5" />
                <span>{INSTITUTE_INFO.addressFull}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-offwhite/75 shrink-0" />
                <a
                  href={INSTITUTE_INFO.phoneHref}
                  className="text-offwhite hover:text-muted transition-colors"
                >
                  {INSTITUTE_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 text-offwhite/75 shrink-0" />
                <a
                  href={INSTITUTE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-offwhite hover:text-muted transition-colors"
                >
                  Chat on WhatsApp
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <p>
            &copy; {year} {INSTITUTE_INFO.fullTitle}. All rights reserved.
          </p>
          <p className="font-mono tracking-wider text-offwhite/60 inline-flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-crimson" />
            Maheshtala • Kolkata
          </p>
        </div>
      </div>
    </footer>
  );
}
