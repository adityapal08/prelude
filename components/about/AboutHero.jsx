"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import MagneticButton from "@/components/MagneticButton";
import { MENTOR_INFO } from "@/lib/preludeData";

gsap.registerPlugin(ScrollTrigger);

const MENTOR_WORDS = MENTOR_INFO.name.split(" ");

export default function AboutHero() {
  const sectionRef = useRef(null);
  const eyebrowRef = useRef(null);
  const headlineMasksRef = useRef([]);
  const headlineLinesRef = useRef([]);
  const nameCharsRef = useRef([]);
  const subtitleRef = useRef(null);
  const introRef = useRef(null);
  const ctaRef = useRef(null);

  // Portrait layered refs
  const visualColRef = useRef(null);
  const frame3DRef = useRef(null);
  const clipRef = useRef(null);
  const revealScaleRef = useRef(null);
  const scrollLayerRef = useRef(null);
  const hoverLayerRef = useRef(null);
  const depthLayerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const isDesktopFinePointer = window.matchMedia(
      "(pointer: fine) and (min-width: 1024px)"
    ).matches;
    const isMobileViewport = window.matchMedia("(max-width: 767px)").matches;

    let cleanupPointer = null;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 });

      tl.fromTo(
        eyebrowRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" },
        0
      )
        .fromTo(
          headlineLinesRef.current.filter(Boolean),
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.12,
            ease: "power4.out",
            onComplete: () => {
              gsap.set(headlineMasksRef.current.filter(Boolean), {
                overflow: "visible",
              });
            },
          },
          0.1
        )
        // Individual character reveal for SHYAMAL MANNA
        .fromTo(
          nameCharsRef.current.filter(Boolean),
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.032,
            ease: "power3.out",
          },
          0.42
        )
        .fromTo(
          [subtitleRef.current, introRef.current, ctaRef.current].filter(Boolean),
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
          },
          0.62
        );

      // Cinematic portrait bottom-to-top clip-path reveal + 1.15 -> 1 scale
      if (clipRef.current && revealScaleRef.current) {
        gsap.fromTo(
          clipRef.current,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.45,
            delay: 0.18,
            ease: "power4.out",
          }
        );

        gsap.fromTo(
          revealScaleRef.current,
          { scale: 1.15 },
          {
            scale: 1,
            duration: 1.45,
            delay: 0.18,
            ease: "power4.out",
          }
        );
      }

      // Subtle scroll parallax
      if (scrollLayerRef.current) {
        gsap.fromTo(
          scrollLayerRef.current,
          {
            yPercent: isMobileViewport ? -3 : -5,
            scale: isMobileViewport ? 1.02 : 1.05,
          },
          {
            yPercent: isMobileViewport ? 3 : 5,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // Desktop-only 3D tilt + opposite depth + smooth hover zoom
      const visualEl = visualColRef.current;
      const frameEl = frame3DRef.current;
      const depthEl = depthLayerRef.current;
      const hoverEl = hoverLayerRef.current;

      if (isDesktopFinePointer && visualEl && frameEl && depthEl) {
        gsap.set(frameEl, {
          transformPerspective: 1100,
          transformStyle: "preserve-3d",
        });

        const rotXTo = gsap.quickTo(frameEl, "rotationX", {
          duration: 0.7,
          ease: "power3.out",
        });
        const rotYTo = gsap.quickTo(frameEl, "rotationY", {
          duration: 0.7,
          ease: "power3.out",
        });
        const depthXTo = gsap.quickTo(depthEl, "x", {
          duration: 0.75,
          ease: "power3.out",
        });
        const depthYTo = gsap.quickTo(depthEl, "y", {
          duration: 0.75,
          ease: "power3.out",
        });

        const handleMouseMove = (e) => {
          const rect = frameEl.getBoundingClientRect();
          const relX = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
          const relY = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));

          rotXTo(-relY * 7);
          rotYTo(relX * 8);
          depthXTo(-relX * 18);
          depthYTo(-relY * 18);
        };

        const handleMouseEnter = () => {
          if (hoverEl) {
            gsap.to(hoverEl, {
              scale: 1.04,
              duration: 0.7,
              ease: "power3.out",
              overwrite: "auto",
            });
          }
        };

        const handleMouseLeave = () => {
          rotXTo(0);
          rotYTo(0);
          depthXTo(0);
          depthYTo(0);
          if (hoverEl) {
            gsap.to(hoverEl, {
              scale: 1,
              duration: 0.65,
              ease: "power3.out",
              overwrite: "auto",
            });
          }
        };

        visualEl.addEventListener("mousemove", handleMouseMove);
        visualEl.addEventListener("mouseenter", handleMouseEnter);
        visualEl.addEventListener("mouseleave", handleMouseLeave);

        cleanupPointer = () => {
          visualEl.removeEventListener("mousemove", handleMouseMove);
          visualEl.removeEventListener("mouseenter", handleMouseEnter);
          visualEl.removeEventListener("mouseleave", handleMouseLeave);
        };
      }
    }, sectionRef);

    return () => {
      cleanupPointer?.();
      ctx.revert();
    };
  }, []);

  let charCursor = 0;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-obsidian pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-[480px] w-[480px] rounded-full bg-white/[0.025] blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Editorial Typography Column */}
          <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
            <div
              ref={eyebrowRef}
              className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-muted"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
              <span>{MENTOR_INFO.institute}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold uppercase leading-[1.02] tracking-tight text-offwhite">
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
                  className="block"
                >
                  MEET THE MENTOR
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
                  className="block font-serif italic font-normal normal-case text-offwhite/90"
                >
                  behind the music.
                </span>
              </span>
            </h1>

            {/* Teacher Name with Individual Character Stagger Reveal + Global Magnify */}
            <div className="pt-2 border-t border-white/10">
              <p
                aria-label={MENTOR_INFO.name}
                className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-[0.14em] text-offwhite"
              >
                {MENTOR_WORDS.map((word, wIdx) => (
                  <span key={wIdx}>
                    <span className="inline-block whitespace-nowrap">
                      {Array.from(word).map((ch, cIdx) => {
                        const idx = charCursor++;
                        return (
                          <span
                            key={cIdx}
                            ref={(el) => {
                              nameCharsRef.current[idx] = el;
                            }}
                            className="inline-block"
                          >
                            {ch}
                          </span>
                        );
                      })}
                    </span>
                    {wIdx < MENTOR_WORDS.length - 1 ? " " : null}
                  </span>
                ))}
              </p>

              <p
                ref={subtitleRef}
                className="mt-3 font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-crimson"
              >
                {MENTOR_INFO.experienceHeadline}
              </p>
            </div>

            <p
              ref={introRef}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-muted"
            >
              As the mentor and guitar instructor behind{" "}
              <span className="text-offwhite font-medium">PRELUDE</span>,
              Shyamal Manna brings over two decades of dedicated guitar teaching—guiding
              beginners and committed learners alike toward clarity, rhythm, and
              confident musical expression.
            </p>

            <div
              ref={ctaRef}
              className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <MagneticButton
                href="#experience-counter"
                className="group rounded-full bg-offwhite hover:bg-crimson px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-obsidian hover:text-offwhite transition-all duration-300"
              >
                <span>Live Experience</span>
                <ArrowDownRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <Link
                href="/#programs"
                className="group inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-mono uppercase tracking-[0.2em] text-muted hover:text-offwhite transition-colors"
              >
                <span>Explore Programs</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Large Cinematic Teacher Portrait */}
          <div ref={visualColRef} className="lg:col-span-6 order-1 lg:order-2">
            <div
              ref={frame3DRef}
              className="relative aspect-[5/4] w-full overflow-visible will-change-transform"
            >
              <div
                ref={clipRef}
                className="relative h-full w-full overflow-hidden rounded-2xl border border-white/15 bg-charcoal shadow-[0_28px_80px_rgba(0,0,0,0.75)]"
              >
                <div ref={revealScaleRef} className="relative h-full w-full will-change-transform">
                  <div ref={scrollLayerRef} className="relative h-full w-full will-change-transform">
                    <div ref={hoverLayerRef} className="relative h-full w-full will-change-transform">
                      <div
                        ref={depthLayerRef}
                        className="relative h-full w-full scale-[1.06] will-change-transform"
                      >
                        <Image
                          src={MENTOR_INFO.portraitImage}
                          alt={MENTOR_INFO.portraitAlt}
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover object-[50%_22%] contrast-[1.06]"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Subtle editorial bottom vignette */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/15 to-transparent" />

                <div className="pointer-events-none absolute bottom-5 left-6 right-6 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-offwhite/90">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
                    Shyamal Manna
                  </span>
                  <span className="text-muted">21+ Years Mentoring</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
