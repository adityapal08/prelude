"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowUpRight, Calendar, MailOpen, MapPin } from "lucide-react";
import MagneticButton from "@/components/MagneticButton";
import AnniversaryCountdown from "./AnniversaryCountdown";
import { ANNIVERSARY_INFO } from "@/lib/preludeData";

gsap.registerPlugin(ScrollTrigger);

export default function AnniversaryHero({ revealed = true, onOpenCard }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const headlineMasksRef = useRef([]);
  const headlineLinesRef = useRef([]);
  const revealItemsRef = useRef([]);
  const visualColRef = useRef(null);
  const frame3DRef = useRef(null);
  const clipRef = useRef(null);
  const scrollLayerRef = useRef(null);
  const depthLayerRef = useRef(null);
  const vinylDiscRef = useRef(null);
  const waveBarsRef = useRef([]);
  const hasPlayedReveal = useRef(false);

  // Subtle crimson particle ambiance (desktop only, prefers-reduced-motion safe)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    if (prefersReducedMotion || !isDesktop) return;

    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles = Array.from({ length: 24 }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.8 + Math.random() * 1.4,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.12 - Math.random() * 0.22,
      isCrimson: idx % 3 === 0,
      alpha: 0.18 + Math.random() * 0.35,
    }));

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize, { passive: true });

    let frameId;
    const render = () => {
      ctx2d.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx2d.beginPath();
        ctx2d.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx2d.fillStyle = p.isCrimson
          ? `rgba(181, 18, 42, ${p.alpha})`
          : `rgba(243, 241, 239, ${p.alpha * 0.55})`;
        ctx2d.fill();
      }
      frameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Vinyl rotation, soundwave pulse, scroll parallax & desktop 3D tilt
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const isDesktopFinePointer = window.matchMedia(
      "(pointer: fine) and (min-width: 1024px)"
    ).matches;

    let cleanupPointer = null;

    const ctx = gsap.context(() => {
      if (vinylDiscRef.current) {
        gsap.to(vinylDiscRef.current, {
          rotation: 360,
          duration: 12,
          repeat: -1,
          ease: "none",
        });
      }

      waveBarsRef.current.filter(Boolean).forEach((bar, i) => {
        gsap.to(bar, {
          scaleY: 0.3 + ((i * 31) % 65) / 100,
          duration: 0.55 + (i % 4) * 0.16,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      if (scrollLayerRef.current) {
        gsap.fromTo(
          scrollLayerRef.current,
          { yPercent: -4, scale: 1.05 },
          {
            yPercent: 4,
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

      const visualEl = visualColRef.current;
      const frameEl = frame3DRef.current;
      const depthEl = depthLayerRef.current;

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
          const rx = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
          const ry = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
          rotXTo(-ry * 7);
          rotYTo(rx * 8);
          depthXTo(-rx * 16);
          depthYTo(-ry * 16);
        };

        const handleMouseLeave = () => {
          rotXTo(0);
          rotYTo(0);
          depthXTo(0);
          depthYTo(0);
        };

        visualEl.addEventListener("mousemove", handleMouseMove);
        visualEl.addEventListener("mouseleave", handleMouseLeave);

        cleanupPointer = () => {
          visualEl.removeEventListener("mousemove", handleMouseMove);
          visualEl.removeEventListener("mouseleave", handleMouseLeave);
        };
      }
    }, sectionRef);

    return () => {
      cleanupPointer?.();
      ctx.revert();
    };
  }, []);

  // Coordinated reveal after AnniversaryIntro finishes Scene 6
  useEffect(() => {
    if (!revealed || hasPlayedReveal.current) return;
    hasPlayedReveal.current = true;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(
        [
          ...headlineLinesRef.current.filter(Boolean),
          ...revealItemsRef.current.filter(Boolean),
          clipRef.current,
        ],
        { clearProps: "all", opacity: 1 }
      );
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      if (clipRef.current) {
        tl.fromTo(
          clipRef.current,
          { clipPath: "inset(100% 0% 0% 0%)", opacity: 0.5 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.35,
            ease: "power4.out",
          },
          0
        );
      }

      tl.fromTo(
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
        0.15
      ).fromTo(
        revealItemsRef.current.filter(Boolean),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.09,
          ease: "power3.out",
        },
        0.35
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [revealed]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-obsidian pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Subtle Crimson Stage Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-[520px] w-[520px] rounded-full bg-crimson/[0.12] blur-[150px]"
      />

      {/* Subtle Red & Off-White Particles */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6">
            <div
              ref={(el) => {
                revealItemsRef.current[0] = el;
              }}
              className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-muted opacity-0"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
              <span>{ANNIVERSARY_INFO.institute} &bull; {ANNIVERSARY_INFO.label}</span>
            </div>

            {/* Monumental 18 YEARS + Main Headline */}
            <div className="space-y-2">
              <div
                ref={(el) => {
                  revealItemsRef.current[1] = el;
                }}
                className="flex items-baseline gap-4 opacity-0"
              >
                <span className="font-display text-5xl sm:text-7xl font-extrabold tracking-tight text-offwhite">
                  18
                </span>
                <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.34em] text-crimson">
                  YEARS OF PRELUDE
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold uppercase leading-[1.02] tracking-tight text-offwhite">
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
                    18 YEARS OF MUSIC.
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
                    className="block font-serif italic font-normal normal-case text-offwhite/90 opacity-0"
                  >
                    One beautiful journey.
                  </span>
                </span>
              </h1>
            </div>

            <p
              ref={(el) => {
                revealItemsRef.current[2] = el;
              }}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-muted opacity-0"
            >
              {ANNIVERSARY_INFO.supportingText}
            </p>

            {/* Event Date (Left) & Venue Information (Right) */}
            <div
              ref={(el) => {
                revealItemsRef.current[3] = el;
              }}
              className="flex flex-col md:flex-row md:items-start gap-4 md:gap-7 border-y border-white/10 py-5 opacity-0"
            >
              <div className="shrink-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted mb-1.5">
                  Date
                </p>
                <span className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-offwhite">
                  <Calendar className="h-4 w-4 text-crimson shrink-0" />
                  <span>{ANNIVERSARY_INFO.eventDateDisplay}</span>
                </span>
              </div>

              <div aria-hidden="true" className="hidden md:block w-px self-stretch bg-white/10" />

              <div className="flex-1 min-w-0">
                <p className="inline-flex items-center gap-2 font-display text-base sm:text-lg font-bold uppercase tracking-wide text-offwhite">
                  <MapPin className="h-4 w-4 text-crimson shrink-0" />
                  <span>{ANNIVERSARY_INFO.venueShort}</span>
                </p>
                <p className="mt-1.5 pl-6 text-xs sm:text-sm leading-relaxed text-muted">
                  Officers Quarters, ABS/14, Kolkata - Howra Ferry,
                  <br className="hidden sm:inline" /> Bata Nagar Officers Quarters, Pal para,
                  <br className="hidden sm:inline" /> Batanagar, Maheshtala, West Bengal 700140
                </p>
              </div>
            </div>

            {/* Live Countdown to 2 January 2027, 00:00:00 IST */}
            <div
              ref={(el) => {
                revealItemsRef.current[4] = el;
              }}
              className="opacity-0"
            >
              <AnniversaryCountdown />
            </div>

            <div
              ref={(el) => {
                revealItemsRef.current[5] = el;
              }}
              className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4 opacity-0"
            >
              <MagneticButton
                href="#celebration-details"
                className="group rounded-full bg-offwhite hover:bg-crimson px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-obsidian hover:text-offwhite transition-all duration-300"
              >
                <span>CELEBRATE WITH US</span>
                <ArrowDownRight className="ml-2.5 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                onClick={onOpenCard}
                ariaLabel="Open 18th Anniversary Special Invitation Card"
                className="group relative rounded-full border border-crimson/85 bg-[#080808] px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-offwhite shadow-[0_0_26px_rgba(181,18,42,0.3)] hover:bg-crimson hover:border-crimson hover:shadow-[0_0_38px_rgba(181,18,42,0.55)] transition-all duration-300"
              >
                <MailOpen className="mr-2.5 h-4 w-4 text-crimson group-hover:text-offwhite transition-colors" />
                <span>OPEN ANNIVERSARY CARD</span>
                <ArrowUpRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>

              {/* Animated Soundwave Accent */}
              <div
                aria-hidden="true"
                className="hidden sm:flex items-center gap-1 h-6 pl-2"
              >
                {[0.4, 0.85, 0.5, 0.95, 0.65, 0.9, 0.45, 0.75, 0.55].map((h, i) => (
                  <span
                    key={i}
                    ref={(el) => {
                      waveBarsRef.current[i] = el;
                    }}
                    style={{ height: `${h * 100}%` }}
                    className={`w-[1.5px] origin-center rounded-full ${
                      i === 3 ? "bg-crimson" : "bg-offwhite/45"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Asymmetric Stage Visual + Floating Vinyl Disc */}
          <div ref={visualColRef} className="lg:col-span-5 relative">
            <div ref={frame3DRef} className="relative aspect-[4/5] w-full will-change-transform">
              <div
                ref={clipRef}
                className="relative h-full w-full overflow-hidden rounded-2xl border border-white/15 bg-charcoal shadow-[0_28px_80px_rgba(0,0,0,0.8)] opacity-0"
              >
                <div ref={scrollLayerRef} className="relative h-full w-full will-change-transform">
                  <div
                    ref={depthLayerRef}
                    className="relative h-full w-full scale-[1.06] will-change-transform"
                  >
                    <Image
                      src={ANNIVERSARY_INFO.heroImage}
                      alt={ANNIVERSARY_INFO.heroAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover monochrome-photo"
                    />
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />

                <div className="pointer-events-none absolute bottom-6 left-6 right-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-offwhite/85">
                  <span>18th Year</span>
                  <span className="text-muted">02 Jan 2027</span>
                </div>
              </div>
            </div>

            {/* Overlapping Rotating Vinyl Record Detail */}
            <div
              aria-hidden="true"
              className="hidden sm:flex items-center gap-4 absolute -bottom-7 -left-6 rounded-2xl border border-white/15 bg-obsidian p-3 pr-5 shadow-2xl"
            >
              <div
                ref={vinylDiscRef}
                className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-white/15"
                style={{
                  background:
                    "conic-gradient(from 40deg, #0b0b0b 0deg, #1d1d22 50deg, #0b0b0b 120deg, #1a1a1f 200deg, #0b0b0b 360deg)",
                }}
              >
                <div className="h-6 w-6 rounded-full bg-crimson flex items-center justify-center">
                  <div className="h-1.5 w-1.5 rounded-full bg-obsidian" />
                </div>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  PRELUDE
                </p>
                <p className="font-display text-sm font-bold text-offwhite">
                  18th Anniversary
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
