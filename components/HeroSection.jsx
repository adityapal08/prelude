"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import Guitar3DCanvas from "./Guitar3DCanvas";
import MagneticButton from "./MagneticButton";
import { HERO_MEDIA } from "@/lib/preludeData";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ revealed = true }) {
  const sectionRef = useRef(null);
  const maskWrapRef = useRef(null);
  const photoWrapRef = useRef(null);
  const eyebrowRef = useRef(null);
  const headlineMasksRef = useRef([]);
  const headlineLinesRef = useRef([]);
  const subRef = useRef(null);
  const ctaRef = useRef(null);
  const metaRef = useRef(null);
  const waveRefs = useRef([]);
  const hasAnimatedReveal = useRef(false);

  // Scroll parallax + subtle waveform motion
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      waveRefs.current.filter(Boolean).forEach((bar, i) => {
        gsap.to(bar, {
          scaleY: 0.3 + ((i * 23) % 65) / 100,
          duration: 0.65 + (i % 4) * 0.18,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      if (photoWrapRef.current) {
        gsap.to(photoWrapRef.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scene 4: Coordinated cinematic hero reveal
  useEffect(() => {
    if (!revealed || hasAnimatedReveal.current) return;
    hasAnimatedReveal.current = true;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(
        [
          maskWrapRef.current,
          eyebrowRef.current,
          ...headlineLinesRef.current.filter(Boolean),
          subRef.current,
          ctaRef.current,
          metaRef.current,
        ],
        { clearProps: "all", opacity: 1 }
      );
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Cinematic mask & zoom-out on hero monochrome guitar photography
      if (maskWrapRef.current) {
        tl.fromTo(
          maskWrapRef.current,
          { clipPath: "inset(12% 10% 12% 10%)", scale: 1.12, opacity: 0.4 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            opacity: 1,
            duration: 1.25,
            ease: "power3.out",
          },
          0
        );
      }

      tl.fromTo(
        eyebrowRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
        0.18
      )
        .fromTo(
          headlineLinesRef.current.filter(Boolean),
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.14,
            ease: "power4.out",
            onComplete: () => {
              gsap.set(headlineMasksRef.current.filter(Boolean), {
                overflow: "visible",
              });
            },
          },
          0.26
        )
        .fromTo(
          subRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
          0.52
        )
        .fromTo(
          ctaRef.current,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, ease: "power3.out" },
          0.66
        )
        .fromTo(
          metaRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.7, ease: "power2.out" },
          0.78
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [revealed]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-obsidian pt-28 pb-20 sm:pt-36 sm:pb-24"
    >
      {/* Subtle monochrome lighting radial gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-1/4 h-[520px] w-[520px] rounded-full bg-white/[0.03] blur-[140px]"
      />

      {/* Cinematic Monochrome Guitar Photography with Clip-Path Mask */}
      <div
        ref={maskWrapRef}
        className="pointer-events-none absolute inset-0 lg:left-[26%] overflow-hidden will-change-transform"
      >
        <div ref={photoWrapRef} className="relative h-full w-full will-change-transform">
          <Image
            src={HERO_MEDIA.primaryImage}
            alt={HERO_MEDIA.primaryAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 75vw"
            className="object-cover object-center monochrome-photo opacity-55 sm:opacity-70 lg:opacity-80"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-obsidian/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/70" />
      </div>

      {/* Subtle Guitar-String-Inspired 3D Layer */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[56%] z-10">
        <Guitar3DCanvas />
      </div>

      {/* Delicate guitar string lines running across background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-28 z-10 hidden lg:flex flex-col gap-3 opacity-15"
      >
        <div className="h-px w-full bg-gradient-to-r from-transparent via-offwhite to-transparent" />
        <div className="h-px w-full bg-gradient-to-r from-transparent via-offwhite to-transparent" />
        <div className="h-px w-full bg-gradient-to-r from-transparent via-offwhite to-transparent" />
      </div>

      {/* Main Editorial Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <div
            ref={eyebrowRef}
            className="inline-flex items-center gap-3 mb-7 sm:mb-9 opacity-0"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
            <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.28em] text-muted">
              PRELUDE — Guitar Learning Institute
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.6rem] font-extrabold uppercase leading-[0.98] tracking-tight text-offwhite">
            <span
              ref={(el) => {
                headlineMasksRef.current[0] = el;
              }}
              className="block overflow-hidden pb-1"
            >
              <span
                ref={(el) => {
                  headlineLinesRef.current[0] = el;
                }}
                className="block opacity-0"
              >
                FIND YOUR RHYTHM.
              </span>
            </span>
            <span
              ref={(el) => {
                headlineMasksRef.current[1] = el;
              }}
              className="block overflow-hidden pt-1"
            >
              <span
                ref={(el) => {
                  headlineLinesRef.current[1] = el;
                }}
                className="block text-offwhite/90 opacity-0"
              >
                PLAY YOUR{" "}
                <span className="font-serif italic font-normal normal-case text-offwhite">
                  story.
                </span>
              </span>
            </span>
          </h1>

          <p
            ref={subRef}
            className="mt-7 sm:mt-8 max-w-lg text-base sm:text-xl leading-relaxed text-muted opacity-0"
          >
            Every great musician starts with a single chord.
          </p>

          <div
            ref={ctaRef}
            className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-stretch sm:items-center gap-5 opacity-0"
          >
            <MagneticButton
              href="#join"
              className="group rounded-full bg-offwhite hover:bg-crimson px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-obsidian hover:text-offwhite transition-all duration-300"
            >
              <span>START YOUR JOURNEY</span>
              <ArrowDownRight className="ml-2.5 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <a
              href="#programs"
              className="group inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-mono uppercase tracking-[0.22em] text-muted hover:text-offwhite transition-colors"
            >
              <span>Explore Courses</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Minimal Footer Metadata & Decorative Waveform */}
          <div
            ref={metaRef}
            className="mt-14 sm:mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-6 opacity-0"
          >
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-offwhite/70" />
                <span>Batanagar, Maheshtala, Kolkata 700139</span>
              </span>
              <span className="hidden sm:inline text-white/15">•</span>
              <span className="font-mono tracking-wider text-offwhite/75">
                Acoustic • Electric • Classical
              </span>
            </div>

            {/* Subtle Decorative Waveform */}
            <div
              aria-hidden="true"
              className="hidden sm:flex items-center gap-1 h-5"
            >
              {[0.4, 0.75, 0.55, 0.95, 0.6, 0.85, 0.45, 0.7, 0.5].map((h, idx) => (
                <span
                  key={idx}
                  ref={(el) => {
                    waveRefs.current[idx] = el;
                  }}
                  style={{ height: `${h * 100}%` }}
                  className={`w-[1.5px] origin-center rounded-full ${
                    idx === 3 ? "bg-crimson" : "bg-offwhite/45"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
