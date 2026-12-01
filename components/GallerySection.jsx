"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { GALLERY_ITEMS } from "@/lib/preludeData";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = ["All", "Acoustic", "Electric", "Practice", "Studio", "Strings"];

export default function GallerySection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const cardsRef = useRef([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current.filter(Boolean),
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeCategory]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const scrollTrack = (direction) => {
    if (!trackRef.current) return;
    const step = Math.min(trackRef.current.clientWidth * 0.75, 460);
    trackRef.current.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative overflow-hidden bg-obsidian py-28 sm:py-36"
    >
      <div aria-hidden="true" className="monochrome-hairline h-px w-full absolute top-0 left-0" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header & Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-muted">
              <span className="h-px w-8 bg-crimson" />
              <span>Studio Gallery</span>
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-offwhite">
              Shadow, Steel &amp;{" "}
              <span className="font-serif italic font-normal normal-case text-offwhite/85">
                atmosphere.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
              {CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full px-4 py-2 text-xs font-mono uppercase tracking-wider transition-all ${
                      active
                        ? "bg-offwhite text-obsidian font-bold"
                        : "border border-white/15 bg-charcoal text-muted hover:border-white/40 hover:text-offwhite"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollTrack("prev")}
                aria-label="Scroll gallery left"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-charcoal text-offwhite hover:border-white/45 transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack("next")}
                aria-label="Scroll gallery right"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-charcoal text-offwhite hover:border-white/45 transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Editorial Strip */}
        <div
          ref={trackRef}
          className="no-scrollbar flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4"
        >
          {filteredItems.map((item, idx) => (
            <figure
              key={item.id}
              ref={(el) => {
                cardsRef.current[idx] = el;
              }}
              onClick={() => setSelectedItem(item)}
              className="group relative w-[84vw] sm:w-[360px] lg:w-[400px] shrink-0 snap-start cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-charcoal transition-colors hover:border-white/30"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 84vw, 400px"
                  className="object-cover monochrome-photo transition-transform duration-700 ease-out group-hover:scale-106"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="rounded-full border border-white/10 bg-obsidian/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-offwhite/90">
                    {item.category}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-obsidian/80 text-offwhite opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>

                <figcaption className="absolute bottom-0 inset-x-0 p-6">
                  <h3 className="font-display text-xl font-bold text-offwhite">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-muted">
                    {item.caption}
                  </p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/94 p-4 sm:p-8 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-xl border border-white/15 bg-charcoal shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close image preview"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-obsidian/85 text-offwhite hover:border-white/50 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-obsidian">
              <Image
                src={selectedItem.image}
                alt={selectedItem.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover monochrome-photo"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-6">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                  {selectedItem.category}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-offwhite">
                  {selectedItem.title}
                </h3>
              </div>
              <p className="text-sm text-muted max-w-md">{selectedItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
