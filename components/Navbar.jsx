"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import gsap from "gsap";
import BrandLogo from "./BrandLogo";
import MagneticButton from "./MagneticButton";
import { INSTITUTE_INFO, NAV_LINKS } from "@/lib/preludeData";

export default function Navbar({ visible = true }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("#hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef(null);
  const linksRef = useRef([]);

  useEffect(() => {
    const sectionIds = ["hero", "about", "programs", "why-prelude", "gallery", "contact"];
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      if (pathname !== "/") return;

      const scrollPos = window.scrollY + 140;
      let current = "#hero";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = `#${id}`;
        }
      }
      setActiveHash(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      if (drawerRef.current) {
        const prefersReducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        if (!prefersReducedMotion) {
          gsap.fromTo(
            drawerRef.current,
            { clipPath: "inset(0% 0% 100% 0%)", opacity: 1 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 0.42,
              ease: "power3.out",
            }
          );
          gsap.fromTo(
            linksRef.current.filter(Boolean),
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.35,
              stagger: 0.045,
              ease: "power3.out",
              delay: 0.08,
            }
          );
        }
      }
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const checkIsActive = (href) => {
    const cleanPath = pathname?.replace(/\/$/, "") || "/";
    if (href === "/about") return cleanPath === "/about";
    if (href === "/anniversary") return cleanPath === "/anniversary";
    if (cleanPath === "/" && href.startsWith("/#")) {
      return activeHash === href.slice(1);
    }
    return false;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[90] transition-all duration-700 ${visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 -translate-y-3 pointer-events-none"
          } ${mobileOpen
            ? "bg-[#080808] border-b border-white/10 py-4"
            : scrolled
              ? "bg-obsidian/92 backdrop-blur-md border-b border-white/10 py-3"
              : "bg-gradient-to-b from-obsidian/90 via-obsidian/45 to-transparent py-5"
          }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <Link href="/" aria-label="PRELUDE Home" className="shrink-0 focus:outline-none">
            <BrandLogo showSubtitle />
          </Link>

          {/* Minimalist Monochrome Desktop Nav with restrained Crimson active cue */}
          <nav
            aria-label="Primary navigation"
            className="hidden min-[1160px]:flex items-center gap-7 xl:gap-8 shrink-0"
          >
            {NAV_LINKS.map((item) => {
              const isActive = checkIsActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-sans text-xs uppercase tracking-[0.16em] font-medium transition-colors duration-300 ${isActive
                    ? "text-offwhite"
                    : "text-muted hover:text-offwhite"
                    } after:content-[''] after:absolute after:left-0 after:-bottom-1.5 after:h-px after:bg-crimson after:transition-all after:duration-300 ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
                    }`}
                >
                  {item.isHighlight && (
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-crimson shrink-0" />
                  )}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Minimal Desktop Actions */}
          <div className="hidden min-[1160px]:flex items-center gap-5 shrink-0">
            <a
              href={INSTITUTE_INFO.phoneHref}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-mono tracking-wider text-muted hover:text-offwhite transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-offwhite/70" />
              <span>{INSTITUTE_INFO.phoneDisplay}</span>
            </a>

            <MagneticButton
              href={INSTITUTE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 whitespace-nowrap rounded-full border border-white/25 bg-charcoal hover:border-crimson hover:bg-crimson px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-offwhite transition-all duration-300"
            >
              <MessageCircle className="mr-2 h-3.5 w-3.5" />
              Join Prelude
            </MagneticButton>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex min-[1160px]:hidden shrink-0 h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-charcoal text-offwhite hover:border-white/40 transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Solid Full-Screen Mobile Drawer (mounted outside header containing block) */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          ref={drawerRef}
          style={{ backgroundColor: "#080808", opacity: 1 }}
          className="fixed inset-0 z-[80] flex flex-col justify-between overflow-y-auto bg-[#080808] pt-24 pb-8 px-6 min-[1160px]:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((item, idx) => {
              const isActive = checkIsActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  ref={(el) => {
                    linksRef.current[idx] = el;
                  }}
                  onClick={handleNavClick}
                  className={`flex items-center justify-between border-b pb-3.5 font-display text-2xl font-bold tracking-wide transition-colors ${isActive
                    ? "border-crimson/60 text-offwhite"
                    : "border-white/10 text-muted hover:text-offwhite"
                    }`}
                >
                  <span className="flex items-center gap-3">
                    {(isActive || item.isHighlight) && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-crimson shrink-0"
                      />
                    )}
                    <span>{item.label}</span>
                  </span>
                  <span
                    className={`font-mono text-xs ${isActive ? "text-crimson" : "text-muted"
                      }`}
                  >
                    0{idx + 1}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="space-y-4 pt-6">
            <p className="text-xs leading-relaxed text-muted">
              {INSTITUTE_INFO.address}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={INSTITUTE_INFO.phoneHref}
                onClick={handleNavClick}
                className="flex items-center justify-center gap-2 rounded-full border border-white/20 bg-charcoal px-5 py-3.5 text-sm font-semibold text-offwhite"
              >
                <Phone className="h-4 w-4 text-offwhite/80" />
                Call {INSTITUTE_INFO.phoneDisplay}
              </a>
              <a
                href={INSTITUTE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleNavClick}
                className="flex items-center justify-center gap-2 rounded-full bg-offwhite hover:bg-crimson hover:text-offwhite px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-obsidian transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Join PRELUDE
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
