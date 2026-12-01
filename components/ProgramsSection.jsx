"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { COURSES, INSTITUTE_INFO } from "@/lib/preludeData";

gsap.registerPlugin(ScrollTrigger);

export default function ProgramsSection() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef([]);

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
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
          },
        }
      );

      gsap.fromTo(
        cardsRef.current.filter(Boolean),
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current[0],
            start: "top 82%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const featuredCourses = COURSES.slice(0, 2);
  const coreCourses = COURSES.slice(2);

  return (
    <section
      id="programs"
      ref={sectionRef}
      className="relative bg-obsidian py-28 sm:py-36"
    >
      <div aria-hidden="true" className="monochrome-hairline h-px w-full absolute top-0 left-0" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div
          ref={headingRef}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-18"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-muted">
              <span className="h-px w-8 bg-crimson" />
              <span>Guitar Learning Programs</span>
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-offwhite">
              Five Paths to Your{" "}
              <span className="font-serif italic font-normal normal-case text-offwhite/85">
                signature sound.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-muted">
            Whether you are holding a guitar for the very first time or refining
            stage-ready technique, explore a track shaped around real playing.
          </p>
        </div>

        {/* Row 1: Two Split Editorial Feature Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {featuredCourses.map((course, idx) => (
            <article
              key={course.id}
              ref={(el) => {
                cardsRef.current[idx] = el;
              }}
              className="group relative grid grid-cols-1 sm:grid-cols-12 overflow-hidden rounded-xl border border-white/10 bg-charcoal transition-colors duration-500 hover:border-white/30"
            >
              <div className="relative sm:col-span-5 aspect-[4/3] sm:aspect-auto min-h-[250px] overflow-hidden bg-obsidian">
                <Image
                  src={course.image}
                  alt={course.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-cover monochrome-photo transition-transform duration-700 ease-out group-hover:scale-106"
                />
                <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-charcoal/80 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 font-mono text-[11px] tracking-[0.24em] text-offwhite/90 bg-obsidian/85 border border-white/10 px-3 py-1 rounded-full">
                  {course.index}
                </span>
              </div>

              <div className="sm:col-span-7 flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-serif italic text-base text-muted">
                      {course.subtitle}
                    </p>
                    <a
                      href={INSTITUTE_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Inquire about ${course.title}`}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-obsidian text-offwhite transition-all duration-300 group-hover:border-crimson group-hover:bg-crimson group-hover:rotate-12"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-offwhite">
                    {course.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {course.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 border-t border-white/10 pt-4 text-[11px] font-mono text-offwhite/70">
                  {course.focus.map((tag, tagIdx) => (
                    <span key={tag} className="inline-flex items-center gap-2">
                      {tagIdx > 0 && <span className="text-muted">/</span>}
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Row 2: Three Editorial Track Panels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {coreCourses.map((course, idx) => (
            <article
              key={course.id}
              ref={(el) => {
                cardsRef.current[idx + 2] = el;
              }}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-charcoal transition-all duration-500 hover:-translate-y-1 hover:border-white/30"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian">
                <Image
                  src={course.image}
                  alt={course.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover monochrome-photo transition-transform duration-700 ease-out group-hover:scale-106"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="rounded-full border border-white/10 bg-obsidian/85 px-3 py-1 font-mono text-[11px] tracking-[0.2em] text-offwhite/90">
                    {course.index}
                  </span>
                  <a
                    href={INSTITUTE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Inquire about ${course.title}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-obsidian/85 text-offwhite transition-all duration-300 group-hover:border-crimson group-hover:bg-crimson group-hover:rotate-12"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="font-serif italic text-base text-muted">
                    {course.subtitle}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-offwhite">
                    {course.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {course.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-white/10 pt-4 text-[11px] font-mono text-offwhite/70">
                  {course.focus.map((tag, tagIdx) => (
                    <span key={tag} className="inline-flex items-center gap-2">
                      {tagIdx > 0 && <span className="text-muted">/</span>}
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
