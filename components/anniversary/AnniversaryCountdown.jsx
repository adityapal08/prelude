"use client";

import { useEffect, useState } from "react";
import { ANNIVERSARY_INFO } from "@/lib/preludeData";

const TARGET_IST_MS = new Date(ANNIVERSARY_INFO.eventDateIso).getTime();

function getCountdownState(nowMs) {
  const diff = TARGET_IST_MS - nowMs;
  if (diff <= 0) {
    return {
      passed: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
    passed: false,
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
}

function padTwo(value) {
  return String(value).padStart(2, "0");
}

export default function AnniversaryCountdown() {
  // Initialized null on SSR to avoid hydration mismatch
  const [state, setState] = useState(null);

  useEffect(() => {
    const tick = () => {
      setState(getCountdownState(Date.now()));
    };

    const frame = requestAnimationFrame(tick);
    const interval = setInterval(tick, 1000);

    return () => {
      cancelAnimationFrame(frame);
      clearInterval(interval);
    };
  }, []);

  if (state?.passed) {
    return (
      <div className="rounded-xl border border-crimson/40 bg-charcoal px-6 py-7 text-center">
        <p className="font-display text-lg sm:text-2xl font-extrabold uppercase tracking-wider text-offwhite">
          {ANNIVERSARY_INFO.passedMessage}
        </p>
      </div>
    );
  }

  const units = [
    { value: state ? padTwo(state.days) : "--", label: "DAYS" },
    { value: state ? padTwo(state.hours) : "--", label: "HOURS" },
    { value: state ? padTwo(state.minutes) : "--", label: "MINUTES" },
    { value: state ? padTwo(state.seconds) : "--", label: "SECONDS" },
  ];

  return (
    <div className="rounded-xl border border-white/10 bg-charcoal/90 p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
        <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-crimson animate-pulse" />
          Countdown • 02 Jan 2027 (IST)
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          Asia/Kolkata
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
        {units.map((unit, idx) => (
          <div
            key={unit.label}
            className="flex flex-col items-center justify-center pt-2 sm:pt-0 sm:px-2"
          >
            <span
              data-no-magnify="true"
              className={`font-display text-3xl sm:text-4xl font-extrabold tabular-nums tracking-tight ${
                idx === 3 ? "text-crimson" : "text-offwhite"
              }`}
            >
              {unit.value}
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
