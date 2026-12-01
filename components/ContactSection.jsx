"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { INSTITUTE_INFO } from "@/lib/preludeData";

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        [leftRef.current, mapRef.current].filter(Boolean),
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-obsidian py-28 sm:py-36"
    >
      <div aria-hidden="true" className="monochrome-hairline h-px w-full absolute top-0 left-0" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Contact Details Panel */}
          <div
            ref={leftRef}
            className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-white/10 bg-charcoal p-7 sm:p-10"
          >
            <div>
              <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-muted">
                <span className="h-px w-7 bg-crimson" />
                <span>Visit or Reach Out</span>
              </div>

              <h2 className="mt-4 font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-offwhite">
                {INSTITUTE_INFO.fullTitle}
              </h2>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-obsidian text-offwhite/85">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                      Address
                    </p>
                    <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-offwhite/90">
                      {INSTITUTE_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-obsidian text-offwhite/85">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                      Phone
                    </p>
                    <a
                      href={INSTITUTE_INFO.phoneHref}
                      className="mt-1.5 inline-block font-display text-xl sm:text-2xl font-bold tracking-wide text-offwhite hover:text-muted transition-colors"
                    >
                      {INSTITUTE_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-3 pt-6 border-t border-white/10">
              <MagneticButton
                href={INSTITUTE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-full bg-offwhite hover:bg-crimson px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-obsidian hover:text-offwhite transition-all duration-300"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                <span>WhatsApp Us</span>
              </MagneticButton>

              <a
                href={INSTITUTE_INFO.mapsLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center rounded-full border border-white/15 bg-obsidian px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-offwhite hover:border-white/45 transition-colors"
              >
                <span>Open Maps</span>
                <ExternalLink className="ml-2 h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Embedded Monochrome Google Map */}
          <div
            ref={mapRef}
            className="lg:col-span-7 relative min-h-[360px] sm:min-h-[440px] overflow-hidden rounded-xl border border-white/10 bg-charcoal"
          >
            <iframe
              title="PRELUDE Guitar Learning Institute Location Map"
              src={INSTITUTE_INFO.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full min-h-[360px] sm:min-h-[440px] border-0 grayscale contrast-[1.1] invert-[92%]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-obsidian/70 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
