"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import MagneticButton from "@/components/MagneticButton";
import { ANNIVERSARY_INFO, INSTITUTE_INFO } from "@/lib/preludeData";

gsap.registerPlugin(ScrollTrigger);

const EVENT_ROWS = [
  { label: "INSTITUTE", value: ANNIVERSARY_INFO.brand },
  { label: "CELEBRATION", value: ANNIVERSARY_INFO.label },
  { label: "EVENT DATE", value: ANNIVERSARY_INFO.eventDateDisplay },
  {
    label: "VENUE",
    value: ANNIVERSARY_INFO.venueShort,
    subValue: ANNIVERSARY_INFO.venueFull,
  },
];

export default function AnniversaryShowcase() {
  const sectionRef = useRef(null);
  const clipRef = useRef(null);
  const parallaxRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        itemsRef.current.filter(Boolean),
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      if (clipRef.current) {
        gsap.fromTo(
          clipRef.current,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            ease: "power4.out",
            scrollTrigger: {
              trigger: clipRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }

      if (parallaxRef.current) {
        gsap.fromTo(
          parallaxRef.current,
          { yPercent: -5, scale: 1.06 },
          {
            yPercent: 5,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="celebration-details"
      ref={sectionRef}
      className="relative overflow-hidden subtle-grey-surface py-28 sm:py-36"
    >
      <div aria-hidden="true" className="monochrome-hairline h-px w-full absolute top-0 left-0" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-18 items-center">
          {/* Left Monochrome Guitar Detail */}
          <div className="lg:col-span-5">
            <div
              ref={clipRef}
              className="relative aspect-[4/5] w-full max-w-md mx-auto lg:mx-0 overflow-hidden rounded-2xl border border-white/10 bg-obsidian shadow-[0_24px_70px_rgba(0,0,0,0.75)]"
            >
              <div ref={parallaxRef} className="relative h-full w-full will-change-transform">
                <Image
                  src={ANNIVERSARY_INFO.detailImage}
                  alt={ANNIVERSARY_INFO.detailAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover monochrome-photo"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/15 to-transparent" />
              <div className="pointer-events-none absolute bottom-6 left-6 right-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-offwhite/85">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
                  18 Years
                </span>
                <span className="text-muted">PRELUDE</span>
              </div>
            </div>
          </div>

          {/* Right Event Details & Celebration CTAs */}
          <div className="lg:col-span-7 space-y-8">
            <div
              ref={(el) => {
                itemsRef.current[0] = el;
              }}
              className="space-y-4"
            >
              <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-muted">
                <span className="h-px w-8 bg-crimson" />
                <span>Event Information</span>
              </div>

              <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase leading-[1.06] tracking-tight text-offwhite">
                {ANNIVERSARY_INFO.headline}
              </h2>

              <p className="max-w-xl text-base leading-relaxed text-muted">
                {ANNIVERSARY_INFO.supportingText}
              </p>
            </div>

            {/* Clean Architectural Event Fact Rows */}
            <div
              ref={(el) => {
                itemsRef.current[1] = el;
              }}
              className="divide-y divide-white/10 border-y border-white/10"
            >
              {EVENT_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 py-4"
                >
                  <span className="font-mono text-xs uppercase tracking-[0.24em] text-muted shrink-0">
                    {row.label}
                  </span>
                  <div className="sm:text-right max-w-md">
                    <span className="block font-display text-base sm:text-lg font-bold text-offwhite">
                      {row.value}
                    </span>
                    {row.subValue && (
                      <span className="mt-1 block text-xs leading-relaxed text-muted">
                        {row.subValue}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div
              ref={(el) => {
                itemsRef.current[2] = el;
              }}
              className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4 pt-2"
            >
              <MagneticButton
                href={ANNIVERSARY_INFO.celebrateWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-offwhite hover:bg-crimson px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-obsidian hover:text-offwhite transition-all duration-300"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                <span>CELEBRATE WITH US</span>
              </MagneticButton>

              <MagneticButton
                href={INSTITUTE_INFO.phoneHref}
                className="rounded-full border border-white/20 bg-obsidian px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-offwhite hover:border-white/50 transition-colors"
              >
                <Phone className="mr-2 h-4 w-4 text-offwhite/80" />
                <span>Call {INSTITUTE_INFO.phoneDisplay}</span>
              </MagneticButton>

              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 px-3 py-3 text-xs font-mono uppercase tracking-[0.18em] text-muted hover:text-offwhite transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Meet Shyamal Manna</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Compact Minimal Venue Location & Embedded Map */}
        <div
          ref={(el) => {
            itemsRef.current[3] = el;
          }}
          className="mt-14 rounded-xl border border-white/10 bg-obsidian p-5 sm:p-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.26em] text-muted">
                  <span className="h-px w-6 bg-crimson" />
                  <span>LOCATION</span>
                </div>

                <p className="inline-flex items-center gap-2 font-display text-lg font-bold uppercase tracking-wide text-offwhite">
                  <MapPin className="h-4 w-4 text-crimson shrink-0" />
                  <span>{ANNIVERSARY_INFO.venueShort}</span>
                </p>

                <address className="not-italic space-y-0.5 pl-6 text-xs sm:text-sm leading-relaxed text-muted">
                  {ANNIVERSARY_INFO.venueLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </address>
              </div>

              <div>
                <a
                  href={ANNIVERSARY_INFO.venueMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-charcoal px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-offwhite hover:border-crimson hover:bg-crimson transition-all duration-300"
                >
                  <span>OPEN IN GOOGLE MAPS</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            <div className="md:col-span-7 overflow-hidden rounded-lg border border-white/10 bg-charcoal">
              <iframe
                title="PRELUDE 18th Anniversary Venue Map"
                src={ANNIVERSARY_INFO.venueMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[165px] md:h-[205px] w-full border-0 grayscale contrast-[1.12] invert-[92%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
