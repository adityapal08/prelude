"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const BRAND_LETTERS = ["P", "R", "E", "L", "U", "D", "E"];
const WAVEFORM_HEIGHTS = [
  16, 28, 22, 38, 26, 46, 32, 54, 40, 62, 34, 48, 58, 36, 50, 28, 42, 24, 34,
  20, 28, 16,
];

export default function PageLoader({ onRevealStart, onComplete }) {
  const overlayRef = useRef(null);
  const stageRef = useRef(null);
  const waveBarsRef = useRef([]);
  const wavePathRef = useRef(null);
  const stringsRef = useRef([]);
  const lettersRef = useRef([]);
  const subtitleRef = useRef(null);
  const accentLineRef = useRef(null);
  const [finished, setFinished] = useState(false);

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
      // Continuous subtle waveform breathing during Scene 1 & 2
      waveBarsRef.current.filter(Boolean).forEach((bar, i) => {
        gsap.to(bar, {
          scaleY: 0.35 + ((i * 29) % 60) / 100,
          duration: 0.45 + (i % 5) * 0.11,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      const tl = gsap.timeline({
        onComplete: () => {
          setFinished(true);
          onComplete?.();
        },
      });

      // SCENE 1: Dark Entrance & Subtle Audio Waveform (0.0s -> 0.85s)
      tl.fromTo(
        waveBarsRef.current.filter(Boolean),
        { scaleY: 0.1, opacity: 0 },
        {
          scaleY: 1,
          opacity: 0.55,
          duration: 0.65,
          stagger: { amount: 0.35, from: "center" },
          ease: "power2.out",
        }
      );

      if (wavePathRef.current) {
        const len = wavePathRef.current.getTotalLength();
        gsap.set(wavePathRef.current, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
        tl.to(
          wavePathRef.current,
          {
            strokeDashoffset: 0,
            opacity: 0.45,
            duration: 0.9,
            ease: "power2.inOut",
          },
          0.2
        );
      }

      // SCENE 2: Guitar String Animation & Subtle Vibration (0.75s -> 2.0s)
      tl.fromTo(
        stringsRef.current.filter(Boolean),
        { scaleX: 0, opacity: 0 },
        {
          scaleX: 1,
          opacity: (i) => (i === 2 ? 0.8 : 0.32),
          duration: 0.7,
          stagger: 0.055,
          ease: "power3.out",
        },
        0.75
      )
        // Plucked harmonic string vibration + frequency settle
        .to(
          stringsRef.current.filter(Boolean),
          {
            y: (i) => (i % 2 === 0 ? -2.5 : 2.5),
            duration: 0.09,
            repeat: 5,
            yoyo: true,
            ease: "sine.inOut",
          },
          1.25
        )
        // Fade waveform softly to give center stage to strings & typography
        .to(
          waveBarsRef.current.filter(Boolean),
          { opacity: 0.12, duration: 0.6, ease: "power2.out" },
          1.5
        );

      // SCENE 3: Brand Reveal — Staggered PRELUDE Letters & Subtitle (1.85s -> 3.1s)
      tl.to(
        stringsRef.current.filter(Boolean),
        { opacity: 0.16, duration: 0.55, ease: "power2.out" },
        1.8
      )
        .fromTo(
          lettersRef.current.filter(Boolean),
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.055,
            ease: "power3.out",
          },
          1.9
        )
        .fromTo(
          stageRef.current,
          { letterSpacing: "0.46em" },
          { letterSpacing: "0.28em", duration: 0.85, ease: "power2.out" },
          1.95
        )
        .fromTo(
          accentLineRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.45, ease: "power2.out" },
          2.35
        )
        .fromTo(
          subtitleRef.current,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: "power2.out" },
          2.45
        );

      // SCENE 4: Homepage Reveal — Cinematic Zoom-Out & Mask Transition (3.1s -> 4.05s)
      tl.call(() => onRevealStart?.(), null, 3.1)
        .to(
          stageRef.current,
          {
            scale: 1.06,
            opacity: 0,
            duration: 0.65,
            ease: "power3.inOut",
          },
          3.15
        )
        .to(
          overlayRef.current,
          {
            opacity: 0,
            scale: 1.04,
            duration: 0.85,
            ease: "power3.inOut",
          },
          3.2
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
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-obsidian px-6 will-change-transform"
    >
      {/* Scene 1 & 2: Subtle Monochrome Frequency Curve & Guitar Strings */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <svg
          viewBox="0 0 1200 160"
          fill="none"
          className="w-full max-w-5xl opacity-65"
        >
          <path
            ref={wavePathRef}
            d="M0 80 Q 150 30, 300 80 T 600 80 T 900 80 T 1200 80"
            stroke="#888888"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
        </svg>
      </div>

      {/* Six Full-Width Guitar Strings */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col gap-3.5 px-6 sm:px-16 max-w-5xl mx-auto">
        {[0, 1, 2, 3, 4, 5].map((idx) => (
          <div
            key={idx}
            ref={(el) => {
              stringsRef.current[idx] = el;
            }}
            className={`h-px w-full origin-center ${
              idx === 2
                ? "bg-gradient-to-r from-transparent via-crimson to-transparent"
                : "bg-gradient-to-r from-transparent via-offwhite/50 to-transparent"
            }`}
          />
        ))}
      </div>

      {/* Scene 1 Waveform + Scene 3 Brand Centerpiece */}
      <div
        ref={stageRef}
        className="relative z-10 flex flex-col items-center text-center will-change-transform"
      >
        {/* Subtle Audio Waveform */}
        <div className="mb-8 flex items-center justify-center gap-1.5 h-10">
          {WAVEFORM_HEIGHTS.map((h, i) => (
            <span
              key={i}
              ref={(el) => {
                waveBarsRef.current[i] = el;
              }}
              style={{ height: `${h}%` }}
              className="w-[1.5px] origin-center rounded-full bg-offwhite/60"
            />
          ))}
        </div>

        {/* Staggered Letter Reveal: PRELUDE */}
        <div className="overflow-hidden py-1">
          <div className="flex items-center justify-center font-display text-3xl sm:text-5xl md:text-6xl font-extrabold text-offwhite tracking-[0.28em]">
            {BRAND_LETTERS.map((char, idx) => (
              <span
                key={idx}
                ref={(el) => {
                  lettersRef.current[idx] = el;
                }}
                className="inline-block opacity-0"
              >
                {char}
              </span>
            ))}
          </div>
        </div>

        {/* Restrained Crimson Hairline */}
        <div
          ref={accentLineRef}
          className="mt-5 h-px w-12 origin-center bg-crimson opacity-0"
        />

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="mt-4 font-mono text-[11px] sm:text-xs uppercase tracking-[0.38em] text-muted opacity-0"
        >
          WHERE MUSIC BEGINS
        </p>
      </div>
    </div>
  );
}
