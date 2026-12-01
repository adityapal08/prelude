"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ANNIVERSARY_INFO } from "@/lib/preludeData";

const BRAND_LETTERS = ["P", "R", "E", "L", "U", "D", "E"];

export default function AnniversaryIntro({ onRevealStart, onComplete }) {
  const overlayRef = useRef(null);
  const crimsonGlowRef = useRef(null);
  const centerLineRef = useRef(null);
  const vinylWrapRef = useRef(null);
  const vinylDiscRef = useRef(null);
  const vinylBrandRef = useRef(null);
  const stringsWrapRef = useRef(null);
  const stringRefs = useRef([]);
  const numberWrapRef = useRef(null);
  const lightSweepRef = useRef(null);
  const brandStageRef = useRef(null);
  const brandLettersRef = useRef([]);
  const brandLine1Ref = useRef(null);
  const brandLine2Ref = useRef(null);
  const eventStageRef = useRef(null);
  const timelineRef = useRef(null);

  const [finished, setFinished] = useState(false);

  const handleSkip = useCallback(() => {
    if (finished) return;
    timelineRef.current?.kill();
    onRevealStart?.();
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.4,
      ease: "power2.out",
      onComplete: () => {
        setFinished(true);
        onComplete?.();
      },
    });
  }, [finished, onComplete, onRevealStart]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const frame = requestAnimationFrame(() => {
        onRevealStart?.();
        setFinished(true);
        onComplete?.();
      });
      return () => cancelAnimationFrame(frame);
    }

    const ctx = gsap.context(() => {
      // Continuous smooth vinyl disc rotation
      if (vinylDiscRef.current) {
        gsap.to(vinylDiscRef.current, {
          rotation: 360,
          duration: 8.5,
          repeat: -1,
          ease: "none",
        });
      }

      const tl = gsap.timeline({
        onComplete: () => {
          setFinished(true);
          onComplete?.();
        },
      });
      timelineRef.current = tl;

      // SCENE 1 – Dark Entrance (0.0s -> 1.0s)
      tl.fromTo(
        crimsonGlowRef.current,
        { opacity: 0, scale: 0.85 },
        { opacity: 1, scale: 1, duration: 0.95, ease: "power2.out" },
        0
      ).fromTo(
        centerLineRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 0.85, duration: 0.85, ease: "power3.out" },
        0.15
      );

      // SCENE 2 – Vinyl Experience (1.0s -> 2.5s)
      tl.to(
        centerLineRef.current,
        { opacity: 0.18, duration: 0.5, ease: "power2.out" },
        1.0
      )
        .fromTo(
          vinylWrapRef.current,
          { scale: 0.82, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.0, ease: "power3.out" },
          1.0
        )
        .fromTo(
          vinylBrandRef.current,
          { opacity: 0, letterSpacing: "0.45em" },
          {
            opacity: 1,
            letterSpacing: "0.28em",
            duration: 0.8,
            ease: "power2.out",
          },
          1.55
        );

      // SCENE 3 – Guitar String Animation (2.5s -> 4.0s)
      tl.to(
        vinylWrapRef.current,
        { opacity: 0.2, scale: 0.94, duration: 0.7, ease: "power2.out" },
        2.5
      )
        .fromTo(
          stringRefs.current.filter(Boolean),
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: (i) => (i === 2 || i === 3 ? 0.9 : 0.45),
            duration: 0.55,
            stagger: 0.04,
            ease: "power3.out",
          },
          2.55
        )
        // Rhythmic plucked string vibration
        .to(
          stringRefs.current.filter(Boolean),
          {
            y: (i) => (i % 2 === 0 ? -4 : 4),
            duration: 0.08,
            repeat: 5,
            yoyo: true,
            ease: "sine.inOut",
          },
          3.05
        )
        // Converge all 6 strings cleanly toward the center line
        .to(
          stringRefs.current.filter(Boolean),
          {
            y: (i) => (2.5 - i) * 14,
            opacity: 0.85,
            duration: 0.55,
            ease: "power3.inOut",
          },
          3.55
        );

      // SCENE 4 – Number Morphing into Massive "18" (4.0s -> 5.5s)
      tl.to(
        [vinylWrapRef.current, stringsWrapRef.current],
        { opacity: 0, duration: 0.45, ease: "power2.out" },
        4.1
      )
        .fromTo(
          numberWrapRef.current,
          {
            clipPath: "inset(50% 0% 50% 0%)",
            scale: 1.24,
            opacity: 0,
            filter: "blur(14px)",
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1.15,
            ease: "power4.out",
          },
          4.05
        )
        .fromTo(
          lightSweepRef.current,
          { xPercent: -120, opacity: 0 },
          {
            xPercent: 140,
            opacity: 0.85,
            duration: 1.0,
            ease: "power2.inOut",
          },
          4.45
        );

      // SCENE 5 – Anniversary Brand Reveal (5.5s -> 6.75s)
      tl.to(
        numberWrapRef.current,
        {
          opacity: 0.14,
          scale: 0.92,
          duration: 0.7,
          ease: "power3.out",
        },
        5.5
      )
        .fromTo(
          brandLettersRef.current.filter(Boolean),
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.045,
            ease: "power3.out",
          },
          5.6
        )
        .fromTo(
          brandLine1Ref.current,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" },
          5.95
        )
        .fromTo(
          brandLine2Ref.current,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" },
          6.15
        );

      // SCENE 6 – Event Information & Transition into Landing (6.7s -> 7.75s)
      tl.fromTo(
        eventStageRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" },
        6.65
      )
        .call(() => onRevealStart?.(), null, 7.15)
        .to(
          [brandStageRef.current, numberWrapRef.current],
          { scale: 1.05, opacity: 0, duration: 0.55, ease: "power3.inOut" },
          7.15
        )
        .to(
          overlayRef.current,
          { opacity: 0, duration: 0.65, ease: "power3.inOut" },
          7.2
        );
    }, overlayRef);

    return () => ctx.revert();
  }, [onRevealStart, onComplete]);

  if (finished) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      data-no-magnify="true"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-obsidian px-6 select-none"
    >
      {/* Subtle Film Grain */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(rgba(243, 241, 239, 0.05) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Scene 1: Subtle Crimson Atmospheric Light */}
      <div
        ref={crimsonGlowRef}
        className="pointer-events-none absolute h-[420px] w-[420px] sm:h-[560px] sm:w-[560px] rounded-full opacity-0"
        style={{
          background:
            "radial-gradient(circle, rgba(181,18,42,0.22) 0%, rgba(181,18,42,0.06) 45%, transparent 72%)",
        }}
      />

      {/* Scene 1: Thin Animated Horizontal Line */}
      <div
        ref={centerLineRef}
        className="pointer-events-none absolute inset-x-8 sm:inset-x-24 h-px origin-center bg-gradient-to-r from-transparent via-crimson to-transparent opacity-0"
      />

      {/* Scene 2: Realistic Rotating Vinyl Record */}
      <div
        ref={vinylWrapRef}
        className="pointer-events-none absolute flex items-center justify-center opacity-0"
      >
        <div
          ref={vinylDiscRef}
          className="relative flex h-64 w-64 sm:h-80 sm:w-80 items-center justify-center rounded-full border border-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.95)]"
          style={{
            background:
              "conic-gradient(from 40deg, #0b0b0b 0deg, #1b1b1e 48deg, #090909 110deg, #19191d 195deg, #0b0b0b 270deg, #1a1a1d 320deg, #0b0b0b 360deg)",
          }}
        >
          {/* Vinyl micro-grooves */}
          <div
            className="absolute inset-3 rounded-full opacity-70"
            style={{
              background:
                "repeating-radial-gradient(circle at center, rgba(243,241,239,0.06) 0px, rgba(243,241,239,0.06) 1px, transparent 1px, transparent 5px)",
            }}
          />
          {/* Inner Crimson Center Label */}
          <div className="relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full border border-white/15 bg-crimson shadow-inner">
            <div className="h-3 w-3 rounded-full border border-white/40 bg-obsidian" />
          </div>
        </div>

        {/* Non-rotating crisp PRELUDE branding */}
        <p
          ref={vinylBrandRef}
          className="absolute -bottom-10 font-mono text-[11px] uppercase tracking-[0.28em] text-offwhite/85 opacity-0"
        >
          PRELUDE • VINYL EDITION
        </p>
      </div>

      {/* Scene 3: Converging Guitar Strings */}
      <div
        ref={stringsWrapRef}
        className="pointer-events-none absolute inset-x-6 sm:inset-x-20 max-w-4xl mx-auto flex flex-col gap-3.5"
      >
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            ref={(el) => {
              stringRefs.current[i] = el;
            }}
            className={`h-px w-full origin-center opacity-0 ${
              i === 2 || i === 3
                ? "bg-gradient-to-r from-transparent via-crimson to-transparent"
                : "bg-gradient-to-r from-transparent via-offwhite/60 to-transparent"
            }`}
          />
        ))}
      </div>

      {/* Scene 4: Massive Morphing "18" + Crimson Light Sweep */}
      <div
        ref={numberWrapRef}
        className="pointer-events-none absolute flex items-center justify-center overflow-hidden opacity-0"
      >
        <span className="font-display text-[9rem] sm:text-[13rem] md:text-[16rem] font-extrabold leading-none tracking-tighter text-offwhite">
          18
        </span>
        <div
          ref={lightSweepRef}
          className="pointer-events-none absolute inset-y-0 w-28 -skew-x-12 opacity-0"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(181,18,42,0.55) 50%, transparent 100%)",
          }}
        />
      </div>

      {/* Scene 5 & 6: Anniversary Brand & Event Reveal */}
      <div
        ref={brandStageRef}
        className="relative z-10 flex flex-col items-center text-center max-w-3xl"
      >
        <div className="flex items-center justify-center font-mono text-xs sm:text-sm uppercase tracking-[0.34em] text-offwhite/90">
          {BRAND_LETTERS.map((ch, idx) => (
            <span
              key={idx}
              ref={(el) => {
                brandLettersRef.current[idx] = el;
              }}
              className="inline-block opacity-0"
            >
              {ch}
            </span>
          ))}
        </div>

        <p
          ref={brandLine1Ref}
          className="mt-5 font-display text-3xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-offwhite opacity-0"
        >
          18 YEARS OF MUSIC.
        </p>

        <p
          ref={brandLine2Ref}
          className="mt-2 font-serif italic text-2xl sm:text-4xl text-offwhite/85 opacity-0"
        >
          One beautiful journey.
        </p>

        {/* Scene 6: Event Information */}
        <div
          ref={eventStageRef}
          className="mt-8 flex flex-col items-center gap-2.5 opacity-0"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-crimson/50 bg-charcoal px-4 py-1 font-mono text-[10px] uppercase tracking-[0.26em] text-offwhite">
            <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
            {ANNIVERSARY_INFO.label}
          </span>
          <p className="mt-1 max-w-xl font-mono text-xs sm:text-sm leading-relaxed tracking-[0.2em] text-muted">
            {ANNIVERSARY_INFO.eventDateDisplay} &bull; {ANNIVERSARY_INFO.venueShort}
          </p>
        </div>
      </div>

      {/* Discreet Skip Control */}
      <button
        type="button"
        onClick={handleSkip}
        className="pointer-events-auto absolute bottom-6 right-6 z-20 rounded-full border border-white/15 bg-charcoal/80 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted hover:border-white/40 hover:text-offwhite transition-colors"
      >
        Skip Intro
      </button>
    </div>
  );
}
