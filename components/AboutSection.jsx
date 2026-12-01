"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT_MEDIA } from "@/lib/preludeData";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef(null);
  const visualColRef = useRef(null);

  // Main image layered refs (isolated per transform axis/concern)
  const main3DFrameRef = useRef(null);
  const mainClipRef = useRef(null);
  const mainRevealScaleRef = useRef(null);
  const mainScrollLayerRef = useRef(null);
  const mainHoverLayerRef = useRef(null);
  const mainDepthContentRef = useRef(null);

  // Floating secondary card layered refs
  const insetEntranceRef = useRef(null);
  const insetScrollRef = useRef(null);
  const insetFloatRef = useRef(null);
  const insetTiltRef = useRef(null);

  // Editorial copy refs
  const copyItemsRef = useRef([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const isDesktopFinePointer = window.matchMedia(
      "(pointer: fine) and (min-width: 1024px)"
    ).matches;
    const isMobileViewport = window.matchMedia("(max-width: 767px)").matches;

    let cleanupPointerListeners = null;

    const ctx = gsap.context(() => {
      // 1. Editorial copy stagger reveal
      gsap.fromTo(
        copyItemsRef.current.filter(Boolean),
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      // 2. Main image initial bottom-to-top clip-path reveal + 1.15 -> 1 scale (~1.5s)
      if (mainClipRef.current && mainRevealScaleRef.current) {
        const revealTl = gsap.timeline({
          scrollTrigger: {
            trigger: mainClipRef.current,
            start: "top 80%",
            once: true,
          },
        });

        revealTl
          .fromTo(
            mainClipRef.current,
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.5,
              ease: "power4.out",
            },
            0
          )
          .fromTo(
            mainRevealScaleRef.current,
            { scale: 1.15 },
            {
              scale: 1,
              duration: 1.5,
              ease: "power4.out",
            },
            0
          );
      }

      // 3. Main image scroll parallax & subtle scroll scale
      if (mainScrollLayerRef.current) {
        gsap.fromTo(
          mainScrollLayerRef.current,
          {
            yPercent: isMobileViewport ? -3 : -6,
            scale: isMobileViewport ? 1.03 : 1.06,
          },
          {
            yPercent: isMobileViewport ? 3 : 6,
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

      // 4. Floating secondary card: entrance + independent scroll parallax + subtle float
      if (insetEntranceRef.current) {
        gsap.fromTo(
          insetEntranceRef.current,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            delay: 0.25,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 74%",
              once: true,
            },
          }
        );
      }

      if (insetScrollRef.current && !isMobileViewport) {
        gsap.fromTo(
          insetScrollRef.current,
          { y: 18 },
          {
            y: -34,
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

      if (insetFloatRef.current && isDesktopFinePointer) {
        gsap.to(insetFloatRef.current, {
          y: -6,
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // 5. Desktop-only interactive 3D mouse movement + hover zoom via quickTo
      const visualEl = visualColRef.current;
      const frameEl = main3DFrameRef.current;
      const depthEl = mainDepthContentRef.current;
      const hoverEl = mainHoverLayerRef.current;
      const insetTiltEl = insetTiltRef.current;

      if (isDesktopFinePointer && visualEl && frameEl && depthEl) {
        gsap.set(frameEl, { transformPerspective: 1100, transformStyle: "preserve-3d" });
        if (insetTiltEl) {
          gsap.set(insetTiltEl, { transformPerspective: 900, transformStyle: "preserve-3d" });
        }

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

        const insetRotXTo = insetTiltEl
          ? gsap.quickTo(insetTiltEl, "rotationX", { duration: 0.8, ease: "power3.out" })
          : null;
        const insetRotYTo = insetTiltEl
          ? gsap.quickTo(insetTiltEl, "rotationY", { duration: 0.8, ease: "power3.out" })
          : null;

        const handleMouseMove = (e) => {
          const rect = frameEl.getBoundingClientRect();
          const relX = (e.clientX - rect.left) / rect.width - 0.5;
          const relY = (e.clientY - rect.top) / rect.height - 0.5;

          const clampedX = Math.max(-0.5, Math.min(0.5, relX));
          const clampedY = Math.max(-0.5, Math.min(0.5, relY));

          // Gentle 3D tilt on frame
          rotXTo(-clampedY * 8);
          rotYTo(clampedX * 9);

          // Subtle opposite-direction movement on inner image for depth
          depthXTo(-clampedX * 22);
          depthYTo(-clampedY * 22);

          // Complementary subtle tilt on floating secondary card
          insetRotXTo?.(-clampedY * 6);
          insetRotYTo?.(clampedX * 7);
        };

        const handleMouseEnter = () => {
          if (hoverEl) {
            gsap.to(hoverEl, {
              scale: 1.045,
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
          insetRotXTo?.(0);
          insetRotYTo?.(0);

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

        cleanupPointerListeners = () => {
          visualEl.removeEventListener("mousemove", handleMouseMove);
          visualEl.removeEventListener("mouseenter", handleMouseEnter);
          visualEl.removeEventListener("mouseleave", handleMouseLeave);
        };
      }
    }, sectionRef);

    return () => {
      cleanupPointerListeners?.();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden subtle-grey-surface py-28 sm:py-36"
    >
      <div aria-hidden="true" className="monochrome-hairline h-px w-full absolute top-0 left-0" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-center">
          {/* Asymmetrical Monochrome Photography Column */}
          <div ref={visualColRef} className="lg:col-span-6 relative">
            <div
              ref={main3DFrameRef}
              className="relative aspect-[4/5] w-full max-w-lg mx-auto lg:mx-0 will-change-transform"
            >
              <div
                ref={mainClipRef}
                className="relative h-full w-full overflow-hidden rounded-xl border border-white/10 bg-obsidian shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
              >
                <div
                  ref={mainRevealScaleRef}
                  className="relative h-full w-full will-change-transform"
                >
                  <div
                    ref={mainScrollLayerRef}
                    className="relative h-full w-full will-change-transform"
                  >
                    <div
                      ref={mainHoverLayerRef}
                      className="relative h-full w-full will-change-transform"
                    >
                      <div
                        ref={mainDepthContentRef}
                        className="relative h-full w-full scale-[1.06] will-change-transform"
                      >
                        <Image
                          src={ABOUT_MEDIA.mainImage}
                          alt={ABOUT_MEDIA.mainAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 45vw"
                          className="object-cover grayscale contrast-[1.16] brightness-[0.95]"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Subtle dark gradient near the bottom */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/15 to-transparent" />

                <div className="pointer-events-none absolute bottom-6 left-6 right-6 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-offwhite/85">
                  <span>Acoustic Craft</span>
                  <span className="text-muted">Maheshtala</span>
                </div>
              </div>
            </div>

            {/* Overlapping Floating Secondary Image Card */}
            <div
              ref={insetEntranceRef}
              className="hidden sm:block absolute -bottom-8 right-2 lg:-right-8 w-52 md:w-60 will-change-transform"
            >
              <div ref={insetScrollRef} className="will-change-transform">
                <div ref={insetFloatRef} className="will-change-transform">
                  <div
                    ref={insetTiltRef}
                    className="overflow-hidden rounded-xl border border-white/15 bg-obsidian p-2 shadow-[0_22px_50px_rgba(0,0,0,0.85)] will-change-transform"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                      <Image
                        src={ABOUT_MEDIA.accentImage}
                        alt={ABOUT_MEDIA.accentAlt}
                        fill
                        sizes="260px"
                        className="object-cover grayscale contrast-[1.14] brightness-[0.95]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/45 via-transparent to-transparent" />
                    </div>
                    <div className="px-2 pt-2.5 pb-1 flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                        Precision &amp; Tone
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 space-y-7">
            <div
              ref={(el) => {
                copyItemsRef.current[0] = el;
              }}
              className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-muted"
            >
              <span className="h-px w-8 bg-crimson" />
              <span>About PRELUDE</span>
            </div>

            <h2
              ref={(el) => {
                copyItemsRef.current[1] = el;
              }}
              className="font-display text-3xl sm:text-5xl font-extrabold uppercase leading-[1.06] tracking-tight text-offwhite"
            >
              MORE THAN JUST{" "}
              <span className="font-serif italic font-normal normal-case text-offwhite/85">
                guitar lessons.
              </span>
            </h2>

            <p
              ref={(el) => {
                copyItemsRef.current[2] = el;
              }}
              className="text-base sm:text-lg leading-relaxed text-offwhite/90"
            >
              PRELUDE is a dedicated space where absolute beginners and passionate
              music lovers can pick up the guitar, practice with purpose, and
              shape a sound that truly feels like their own.
            </p>

            <p
              ref={(el) => {
                copyItemsRef.current[3] = el;
              }}
              className="text-base leading-relaxed text-muted"
            >
              Instead of rushing through memorized sheets, we focus on real
              musicality—clean technique, rhythmic feel, ear awareness, and steady
              personal guidance in an inspiring studio atmosphere right in
              Batanagar, Maheshtala.
            </p>

            <div
              ref={(el) => {
                copyItemsRef.current[4] = el;
              }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/10"
            >
              <div className="border-l border-crimson pl-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-offwhite">
                  FOR FIRST-TIME PLAYERS
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Clear chord foundations, comfortable posture, and encouraging
                  guidance from day one.
                </p>
              </div>
              <div className="border-l border-white/20 pl-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-offwhite">
                  FOR GROWING GUITARISTS
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Expressive phrasing, dynamic control, and practical practice
                  routines built around music you love.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
