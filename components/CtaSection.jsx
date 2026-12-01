"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageCircle, Phone } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { INSTITUTE_INFO } from "@/lib/preludeData";

gsap.registerPlugin(ScrollTrigger);

export default function CtaSection() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="join"
      ref={sectionRef}
      className="relative overflow-hidden subtle-grey-surface py-28 sm:py-36"
    >
      <div aria-hidden="true" className="monochrome-hairline h-px w-full absolute top-0 left-0" />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <div
          ref={contentRef}
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-obsidian px-6 py-16 sm:px-16 sm:py-24 text-center"
        >
          {/* Subtle single crimson hairline accent */}
          <div aria-hidden="true" className="mx-auto mb-8 h-px w-12 bg-crimson" />

          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[1.04] tracking-tight text-offwhite max-w-3xl mx-auto">
            YOUR MUSICAL JOURNEY{" "}
            <span className="font-serif italic font-normal normal-case text-offwhite/85">
              starts here.
            </span>
          </h2>

          <p className="mt-6 max-w-xl mx-auto text-base sm:text-lg leading-relaxed text-muted">
            Pick up a guitar, discover your sound, and let the music begin.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
            <MagneticButton
              href={INSTITUTE_INFO.phoneHref}
              className="rounded-full border border-white/25 bg-charcoal px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-offwhite hover:border-white/60 transition-all"
            >
              <Phone className="mr-2.5 h-4 w-4 text-offwhite/80" />
              <span>Call Now</span>
            </MagneticButton>

            <MagneticButton
              href={INSTITUTE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-offwhite hover:bg-crimson px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-obsidian hover:text-offwhite transition-all duration-300"
            >
              <MessageCircle className="mr-2.5 h-4 w-4" />
              <span>Join PRELUDE</span>
            </MagneticButton>
          </div>

          <p className="mt-8 font-mono text-xs tracking-widest text-muted">
            Direct Line:{" "}
            <a
              href={INSTITUTE_INFO.phoneHref}
              className="text-offwhite hover:underline"
            >
              {INSTITUTE_INFO.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
