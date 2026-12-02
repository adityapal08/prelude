"use client";

import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { X } from "lucide-react";
import { ANNIVERSARY_INFO } from "@/lib/preludeData";

export default function AnniversaryCardModal({ isOpen, onClose }) {
  const backdropRef = useRef(null);
  const ambientGlowRef = useRef(null);
  const canvasRef = useRef(null);
  const cardStageRef = useRef(null);
  const cardTiltRef = useRef(null);
  const sheenRef = useRef(null);
  const closeBtnRef = useRef(null);
  const isClosingRef = useRef(false);

  const triggerClose = useCallback(() => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !backdropRef.current || !cardStageRef.current) {
      isClosingRef.current = false;
      onClose?.();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        isClosingRef.current = false;
        onClose?.();
      },
    });

    tl.to(
      cardStageRef.current,
      {
        scale: 0.86,
        rotationY: 18,
        rotationX: -10,
        y: 22,
        opacity: 0,
        duration: 0.34,
        ease: "power3.in",
      },
      0
    ).to(
      backdropRef.current,
      {
        opacity: 0,
        duration: 0.36,
        ease: "power2.inOut",
      },
      0.06
    );
  }, [onClose]);

  // Lock background scroll & Escape key handling
  useEffect(() => {
    if (!isOpen) return;
    isClosingRef.current = false;

    const prevDocOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        triggerClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = prevDocOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [isOpen, triggerClose]);

  // Subtle crimson ambient particles inside modal (desktop)
  useEffect(() => {
    if (!isOpen) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    if (prefersReducedMotion || !isDesktop) return;

    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: 22 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.9 + Math.random() * 1.5,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.15 - Math.random() * 0.25,
      crimson: i % 2 === 0,
      alpha: 0.22 + Math.random() * 0.38,
    }));

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize, { passive: true });

    let frameId;
    const render = () => {
      ctx2d.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -12) p.y = h + 12;
        if (p.x < -12) p.x = w + 12;
        if (p.x > w + 12) p.x = -12;

        ctx2d.beginPath();
        ctx2d.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx2d.fillStyle = p.crimson
          ? `rgba(181, 18, 42, ${p.alpha})`
          : `rgba(243, 241, 239, ${p.alpha * 0.5})`;
        ctx2d.fill();
      }
      frameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
    };
  }, [isOpen]);

  // GSAP 3D invitation-card entrance & subtle desktop hover tilt
  useEffect(() => {
    if (!isOpen) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktopFinePointer = window.matchMedia(
      "(pointer: fine) and (min-width: 1024px)"
    ).matches;

    let cleanupTilt = null;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(
          [backdropRef.current, cardStageRef.current, closeBtnRef.current].filter(Boolean),
          { opacity: 1, scale: 1, rotationX: 0, rotationY: 0, y: 0 }
        );
        return;
      }

      gsap.set(cardStageRef.current, {
        transformPerspective: 1400,
        transformStyle: "preserve-3d",
      });

      const tl = gsap.timeline();

      tl.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.45, ease: "power2.out" },
        0
      )
        .fromTo(
          ambientGlowRef.current,
          { scale: 0.75, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.9, ease: "power3.out" },
          0.08
        )
        .fromTo(
          cardStageRef.current,
          {
            scale: 0.72,
            rotationY: -26,
            rotationX: 12,
            y: 36,
            opacity: 0,
          },
          {
            scale: 1,
            rotationY: 0,
            rotationX: 0,
            y: 0,
            opacity: 1,
            duration: 0.95,
            ease: "power4.out",
          },
          0.1
        )
        .fromTo(
          sheenRef.current,
          { xPercent: -130, opacity: 0 },
          { xPercent: 140, opacity: 0.75, duration: 0.95, ease: "power2.inOut" },
          0.42
        )
        .fromTo(
          closeBtnRef.current,
          { scale: 0.85, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.4, ease: "power3.out" },
          0.35
        );

      // Gentle desktop 3D tilt on the invitation card
      const tiltEl = cardTiltRef.current;
      if (isDesktopFinePointer && tiltEl) {
        gsap.set(tiltEl, {
          transformPerspective: 1200,
          transformStyle: "preserve-3d",
        });
        const rxTo = gsap.quickTo(tiltEl, "rotationX", {
          duration: 0.6,
          ease: "power3.out",
        });
        const ryTo = gsap.quickTo(tiltEl, "rotationY", {
          duration: 0.6,
          ease: "power3.out",
        });

        const handleMove = (e) => {
          const rect = tiltEl.getBoundingClientRect();
          const rx = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
          const ry = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
          rxTo(-ry * 7);
          ryTo(rx * 8);
        };

        const handleLeave = () => {
          rxTo(0);
          ryTo(0);
        };

        tiltEl.addEventListener("mousemove", handleMove);
        tiltEl.addEventListener("mouseleave", handleLeave);

        cleanupTilt = () => {
          tiltEl.removeEventListener("mousemove", handleMove);
          tiltEl.removeEventListener("mouseleave", handleLeave);
        };
      }
    }, backdropRef);

    return () => {
      cleanupTilt?.();
      ctx.revert();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-label="PRELUDE 18th Anniversary Special Invitation Card"
      data-no-magnify="true"
      onClick={triggerClose}
      className="fixed inset-0 z-[110] flex items-center justify-center bg-[#080808]/94 p-4 sm:p-8 backdrop-blur-md"
    >
      {/* Subtle Crimson Ambient Lighting */}
      <div
        ref={ambientGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute h-[420px] w-[420px] sm:h-[620px] sm:w-[620px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(181,18,42,0.22) 0%, rgba(181,18,42,0.06) 48%, transparent 74%)",
        }}
      />

      {/* Subtle Ambient Particles */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full"
      />

      {/* Top-Right Close Button */}
      <button
        ref={closeBtnRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          triggerClose();
        }}
        aria-label="Close anniversary invitation card"
        className="fixed top-4 right-4 sm:top-7 sm:right-7 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#080808]/90 text-offwhite hover:border-crimson hover:bg-crimson transition-all duration-300 shadow-xl"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Centered 3D Card Stage */}
      <div
        ref={cardStageRef}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 flex flex-col items-center will-change-transform"
      >
        <div
          ref={cardTiltRef}
          className="relative overflow-hidden rounded-2xl border border-crimson/45 bg-[#080808] p-1.5 sm:p-2 shadow-[0_32px_90px_rgba(0,0,0,0.95),0_0_48px_rgba(181,18,42,0.2)] will-change-transform"
        >
          {/* Native img preserves exact original portrait aspect ratio without cropping */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ANNIVERSARY_INFO.invitationCardImage}
            alt={ANNIVERSARY_INFO.invitationCardAlt}
            className="block max-h-[80dvh] sm:max-h-[84dvh] w-auto max-w-[88vw] sm:max-w-[76vw] md:max-w-[560px] rounded-xl object-contain"
          />

          {/* Subtle Crimson Light Sheen on Reveal */}
          <div
            ref={sheenRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-32 -skew-x-12 opacity-0"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(181,18,42,0.28) 50%, transparent 100%)",
            }}
          />
        </div>

        <p className="mt-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-muted text-center">
          PRELUDE &bull; 18th Anniversary Special Invitation
        </p>
      </div>
    </div>
  );
}
