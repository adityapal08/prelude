"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AudioWaveform,
  Award,
  Clock3,
  Headphones,
  HeartHandshake,
} from "lucide-react";
import { HIGHLIGHTS } from "@/lib/preludeData";

gsap.registerPlugin(ScrollTrigger);

const ICONS = [HeartHandshake, AudioWaveform, Clock3, Headphones, Award];

export default function WhyPreludeSection() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const rowsRef = useRef([]);
  const meterBarsRef = useRef([]);
  const eqBarsRef = useRef([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
          },
        }
      );

      gsap.fromTo(
        rowsRef.current.filter(Boolean),
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rowsRef.current[0],
            start: "top 82%",
          },
        }
      );

      meterBarsRef.current.filter(Boolean).forEach((bar, i) => {
        const targetWidth = bar.dataset.meter || "0.8";
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: Number(targetWidth),
            duration: 1.05,
            delay: i * 0.07,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bar,
              start: "top 90%",
            },
          }
        );
      });

      eqBarsRef.current.filter(Boolean).forEach((bar, idx) => {
        gsap.to(bar, {
          scaleY: 0.28 + ((idx * 37) % 65) / 100,
          duration: 0.55 + (idx % 4) * 0.16,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-prelude"
      ref={sectionRef}
      className="relative overflow-hidden subtle-grey-surface py-28 sm:py-36"
    >
      <div aria-hidden="true" className="monochrome-hairline h-px w-full absolute top-0 left-0" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-18 items-start">
          {/* Left Sticky Manifesto + Monochrome Equalizer */}
          <div ref={headerRef} className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-muted">
              <span className="h-px w-8 bg-crimson" />
              <span>Why Choose Prelude</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase leading-[1.06] tracking-tight text-offwhite">
              Crafted Around{" "}
              <span className="font-serif italic font-normal normal-case text-offwhite/85">
                real musical growth.
              </span>
            </h2>

            <p className="text-base leading-relaxed text-muted">
              Every detail at PRELUDE is built so students feel comfortable
              picking up the instrument, stay inspired through hands-on playing,
              and steadily build genuine confidence.
            </p>

            {/* Minimalist Studio Resonance Panel */}
            <div className="rounded-xl border border-white/10 bg-obsidian p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                    Studio Resonance
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-offwhite">
                    6 Strings • Pure Focus
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-charcoal px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-offwhite/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
                  Practice First
                </span>
              </div>

              <div
                aria-hidden="true"
                className="flex items-end justify-between gap-1.5 h-16 px-3 py-2.5 rounded-lg bg-charcoal/70 border border-white/5"
              >
                {[
                  0.45, 0.78, 0.62, 0.92, 0.55, 0.85, 0.7, 0.98, 0.6, 0.82,
                  0.5, 0.88, 0.72, 0.95, 0.58, 0.76,
                ].map((heightRatio, idx) => (
                  <span
                    key={idx}
                    ref={(el) => {
                      eqBarsRef.current[idx] = el;
                    }}
                    style={{ height: `${heightRatio * 100}%` }}
                    className={`w-full origin-bottom rounded-full ${
                      idx === 7 ? "bg-crimson" : "bg-offwhite/65"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-muted pt-1">
                <span>E2 • A2 • D3</span>
                <span>G3 • B3 • E4</span>
              </div>
            </div>
          </div>

          {/* Right Architectural Editorial Track Rows */}
          <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    rowsRef.current[idx] = el;
                  }}
                  className="group py-7 sm:py-8"
                >
                  <div className="flex items-start gap-5 sm:gap-7">
                    <div className="flex flex-col items-center gap-2 pt-1 shrink-0">
                      <span className="font-mono text-xs font-medium tracking-widest text-muted group-hover:text-offwhite transition-colors">
                        0{idx + 1}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-obsidian text-offwhite/80 transition-colors duration-300 group-hover:border-white/30">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>

                    <div className="flex-1 space-y-2.5">
                      <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                        {item.keyLabel}
                      </span>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-offwhite">
                        {item.title}
                      </h3>

                      <p className="text-sm sm:text-base leading-relaxed text-muted">
                        {item.description}
                      </p>

                      {/* Minimal monochrome tension bar */}
                      <div className="pt-2">
                        <div className="h-px w-full overflow-hidden bg-white/10">
                          <div
                            ref={(el) => {
                              meterBarsRef.current[idx] = el;
                            }}
                            data-meter={item.meter}
                            className="h-full w-full origin-left bg-offwhite/65"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
