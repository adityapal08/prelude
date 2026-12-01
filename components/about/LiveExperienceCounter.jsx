"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { INSTRUCTOR_START_DATE } from "@/lib/preludeData";

gsap.registerPlugin(ScrollTrigger);

/**
 * Adds whole calendar years and months while clamping day-of-month
 * safely for shorter months (e.g. Feb 28/29, 30-day months).
 */
function addCalendarMonths(baseDate, totalMonthsToAdd) {
  const targetYear = baseDate.getFullYear() + Math.floor((baseDate.getMonth() + totalMonthsToAdd) / 12);
  const targetMonth = (((baseDate.getMonth() + totalMonthsToAdd) % 12) + 12) % 12;
  const maxDayInMonth = new Date(targetYear, targetMonth + 1, 0).getDate();
  const clampedDay = Math.min(baseDate.getDate(), maxDayInMonth);

  return new Date(
    targetYear,
    targetMonth,
    clampedDay,
    baseDate.getHours(),
    baseDate.getMinutes(),
    baseDate.getSeconds(),
    baseDate.getMilliseconds()
  );
}

/**
 * Calculates calendar-accurate elapsed Years, Months, Days, Hours, Minutes,
 * and Seconds since START_DATE.
 */
function calculateElapsedExperience(startIso, nowDate) {
  const startDate = new Date(startIso);
  if (Number.isNaN(startDate.getTime()) || nowDate <= startDate) {
    return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  let totalMonths =
    (nowDate.getFullYear() - startDate.getFullYear()) * 12 +
    (nowDate.getMonth() - startDate.getMonth());

  if (addCalendarMonths(startDate, totalMonths) > nowDate) {
    totalMonths = Math.max(0, totalMonths - 1);
  }

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const anchor = addCalendarMonths(startDate, totalMonths);

  const remainingMs = Math.max(0, nowDate.getTime() - anchor.getTime());
  const days = Math.floor(remainingMs / 86400000);
  const hours = Math.floor((remainingMs % 86400000) / 3600000);
  const minutes = Math.floor((remainingMs % 3600000) / 60000);
  const seconds = Math.floor((remainingMs % 60000) / 1000);

  return { years, months, days, hours, minutes, seconds };
}

function padTwo(val) {
  return String(val).padStart(2, "0");
}

export default function LiveExperienceCounter() {
  const sectionRef = useRef(null);
  const panelRef = useRef(null);
  const rowsRef = useRef([]);

  // Initialized as null on SSR to avoid server/client hydration mismatch
  const [elapsed, setElapsed] = useState(null);

  useEffect(() => {
    const updateClock = () => {
      setElapsed(calculateElapsedExperience(INSTRUCTOR_START_DATE, new Date()));
    };

    const initialFrame = requestAnimationFrame(updateClock);
    const intervalId = setInterval(updateClock, 1000);

    return () => {
      cancelAnimationFrame(initialFrame);
      clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        panelRef.current,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        rowsRef.current.filter(Boolean),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: panelRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const primaryUnits = [
    { value: elapsed ? padTwo(elapsed.years) : "--", label: "YEARS" },
    { value: elapsed ? padTwo(elapsed.months) : "--", label: "MONTHS" },
    { value: elapsed ? padTwo(elapsed.days) : "--", label: "DAYS" },
  ];

  const timeUnits = [
    { value: elapsed ? padTwo(elapsed.hours) : "--", label: "HOURS" },
    { value: elapsed ? padTwo(elapsed.minutes) : "--", label: "MINUTES" },
    { value: elapsed ? padTwo(elapsed.seconds) : "--", label: "SECONDS" },
  ];

  return (
    <section
      id="experience-counter"
      ref={sectionRef}
      className="relative overflow-hidden subtle-grey-surface py-24 sm:py-32"
    >
      <div aria-hidden="true" className="monochrome-hairline h-px w-full absolute top-0 left-0" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          ref={panelRef}
          className="rounded-2xl border border-white/10 bg-obsidian px-6 py-12 sm:px-14 sm:py-16"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-8">
            <div>
              <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.26em] text-muted">
                <span className="h-2 w-2 rounded-full bg-crimson animate-pulse" />
                <span>Live Teaching Experience</span>
              </div>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-offwhite">
                Every Second Behind the Strings
              </h2>
            </div>

            <span className="font-mono text-xs uppercase tracking-[0.22em] text-muted">
              SHYAMAL MANNA • PRELUDE
            </span>
          </div>

          {/* Row 1: YEARS | MONTHS | DAYS */}
          <div
            ref={(el) => {
              rowsRef.current[0] = el;
            }}
            className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10 border-b border-white/10"
          >
            {primaryUnits.map((unit) => (
              <div
                key={unit.label}
                className="flex items-baseline justify-center gap-3 py-8 sm:py-10 px-4"
              >
                <span
                  data-no-magnify="true"
                  className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tabular-nums tracking-tight text-offwhite"
                >
                  {unit.value}
                </span>
                <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.24em] text-muted">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          {/* Row 2: HOURS | MINUTES | SECONDS */}
          <div
            ref={(el) => {
              rowsRef.current[1] = el;
            }}
            className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10"
          >
            {timeUnits.map((unit, idx) => (
              <div
                key={unit.label}
                className="flex items-baseline justify-center gap-3 py-7 sm:py-9 px-4"
              >
                <span
                  data-no-magnify="true"
                  className={`font-mono text-3xl sm:text-4xl lg:text-5xl font-semibold tabular-nums tracking-tight ${
                    idx === 2 ? "text-crimson" : "text-offwhite/90"
                  }`}
                >
                  {unit.value}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.24em] text-muted">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center font-mono text-[11px] tracking-wider text-muted/80">
            Continuously calculated in real time from configurable start date (
            <span data-no-magnify="true">{INSTRUCTOR_START_DATE.split("T")[0]}</span>
            ).
          </p>
        </div>
      </div>
    </section>
  );
}
