"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, MessageCircle, Phone } from "lucide-react";
import MagneticButton from "@/components/MagneticButton";
import { INSTITUTE_INFO, MENTOR_INFO } from "@/lib/preludeData";

gsap.registerPlugin(ScrollTrigger);

export default function PreludeJourneySection() {
  const sectionRef = useRef(null);
  const clipRef = useRef(null);
  const parallaxRef = useRef(null);
  const insetRef = useRef(null);
  const copyRef = useRef([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        copyRef.current.filter(Boolean),
        { y: 28, opacity: 0 },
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

      if (insetRef.current) {
        gsap.fromTo(
          insetRef.current,
          { y: 20 },
          {
            y: -26,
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
      id="prelude-journey"
      ref={sectionRef}
      className="relative overflow-hidden subtle-grey-surface py-28 sm:py-36"
    >
      <div aria-hidden="true" className="monochrome-hairline h-px w-full absolute top-0 left-0" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-center">
          {/* Large Studio Photograph + Real Mentor Stage Framing */}
          <div className="lg:col-span-6 relative">
            <div
              ref={clipRef}
              className="relative aspect-[4/5] w-full max-w-lg mx-auto lg:mx-0 overflow-hidden rounded-2xl border border-white/10 bg-obsidian shadow-[0_24px_70px_rgba(0,0,0,0.7)]"
            >
              <div ref={parallaxRef} className="relative h-full w-full will-change-transform">
                <Image
                  src={MENTOR_INFO.journeyImage}
                  alt={MENTOR_INFO.journeyAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover monochrome-photo"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/15 to-transparent" />
              <div className="pointer-events-none absolute bottom-6 left-6 right-6 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-offwhite/85">
                <span>Guided Practice</span>
                <span className="text-muted">PRELUDE Studio</span>
              </div>
            </div>

            {/* Secondary Mentor Portrait Accent */}
            <div
              ref={insetRef}
              className="hidden sm:block absolute -bottom-8 right-2 lg:-right-8 w-56 md:w-64 overflow-hidden rounded-xl border border-white/15 bg-obsidian p-2 shadow-2xl will-change-transform"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src={MENTOR_INFO.portraitImage}
                  alt={MENTOR_INFO.portraitAlt}
                  fill
                  sizes="260px"
                  className="object-cover object-[50%_20%] contrast-[1.05]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent" />
              </div>
              <div className="px-2 pt-2.5 pb-1 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  Shyamal Manna
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
              </div>
            </div>
          </div>

          {/* Editorial Copy & Direct CTAs */}
          <div className="lg:col-span-6 space-y-7">
            <div
              ref={(el) => {
                copyRef.current[0] = el;
              }}
              className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-muted"
            >
              <span className="h-px w-8 bg-crimson" />
              <span>The PRELUDE Journey</span>
            </div>

            <h2
              ref={(el) => {
                copyRef.current[1] = el;
              }}
              className="font-display text-3xl sm:text-5xl font-extrabold uppercase leading-[1.05] tracking-tight text-offwhite"
            >
              EVERY GREAT MUSICAL JOURNEY{" "}
              <span className="font-serif italic font-normal normal-case text-offwhite/85">
                begins with a guide.
              </span>
            </h2>

            <p
              ref={(el) => {
                copyRef.current[2] = el;
              }}
              className="text-base sm:text-lg leading-relaxed text-offwhite/90"
            >
              At <span className="font-semibold text-offwhite">PRELUDE</span>,
              learning the guitar is shaped by personal attention and steady
              mentorship from{" "}
              <span className="font-semibold text-offwhite">Shyamal Manna</span>.
            </p>

            <p
              ref={(el) => {
                copyRef.current[3] = el;
              }}
              className="text-base leading-relaxed text-muted"
            >
              From holding the instrument comfortably on day one to developing
              rhythm, clean technique, and genuine musical confidence, every
              student is guided at a thoughtful, music-focused pace—located in
              Batanagar, Maheshtala, Kolkata.
            </p>

            <div
              ref={(el) => {
                copyRef.current[4] = el;
              }}
              className="pt-4 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4 border-t border-white/10"
            >
              <MagneticButton
                href={INSTITUTE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-offwhite hover:bg-crimson px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-obsidian hover:text-offwhite transition-all duration-300"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                <span>Join PRELUDE</span>
              </MagneticButton>

              <MagneticButton
                href={INSTITUTE_INFO.phoneHref}
                className="rounded-full border border-white/20 bg-obsidian px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-offwhite hover:border-white/50 transition-colors"
              >
                <Phone className="mr-2 h-4 w-4 text-offwhite/80" />
                <span>Call {INSTITUTE_INFO.phoneDisplay}</span>
              </MagneticButton>

              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 px-3 py-3 text-xs font-mono uppercase tracking-[0.2em] text-muted hover:text-offwhite transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Home</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
