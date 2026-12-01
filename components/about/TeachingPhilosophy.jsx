"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PHILOSOPHY_PILLARS } from "@/lib/preludeData";

gsap.registerPlugin(ScrollTrigger);

export default function TeachingPhilosophy() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        itemsRef.current.filter(Boolean),
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: itemsRef.current[0],
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative bg-obsidian py-28 sm:py-36"
    >
      <div aria-hidden="true" className="monochrome-hairline h-px w-full absolute top-0 left-0" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-18 items-start">
          {/* Sticky Editorial Heading */}
          <div ref={headingRef} className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-muted">
              <span className="h-px w-8 bg-crimson" />
              <span>Teaching Philosophy</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase leading-[1.05] tracking-tight text-offwhite">
              MORE THAN TEACHING.{" "}
              <span className="font-serif italic font-normal normal-case text-offwhite/85">
                It&apos;s about creating musicians.
              </span>
            </h2>

            <p className="text-base leading-relaxed text-muted">
              Great guitar instruction does more than pass along chord shapes—it
              teaches a student how to listen, feel time, build patience, and
              speak naturally through six strings.
            </p>
          </div>

          {/* 5 Architectural Philosophy Rows */}
          <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
            {PHILOSOPHY_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.index}
                ref={(el) => {
                  itemsRef.current[idx] = el;
                }}
                className="group py-7 sm:py-9"
              >
                <div className="flex items-start gap-6 sm:gap-8">
                  <span className="font-mono text-xs tracking-widest text-crimson pt-1.5 shrink-0">
                    {pillar.index}
                  </span>

                  <div className="space-y-2">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                      {pillar.label}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-offwhite transition-colors duration-300 group-hover:text-offwhite/90">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-muted">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
