"use client";

import { useEffect } from "react";
import gsap from "gsap";

const SKIP_TAGS = new Set([
  "SCRIPT",
  "STYLE",
  "NOSCRIPT",
  "SVG",
  "PATH",
  "INPUT",
  "TEXTAREA",
  "SELECT",
  "OPTION",
  "CODE",
  "PRE",
  "IFRAME",
  "CANVAS",
  "IMG",
]);

const DISPLAY_TAGS = new Set(["H1", "H2"]);

/**
 * Global interactive proximity-based magnifying typography controller.
 * Safely splits eligible text nodes across the entire application into word
 * and character spans without React state re-renders, animating characters
 * lazily on desktop pointer proximity with GSAP quickTo.
 */
export default function GlobalTypographyEffect() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktopFinePointer = window.matchMedia(
      "(pointer: fine) and (min-width: 1024px)"
    ).matches;

    if (prefersReducedMotion || !isDesktopFinePointer) return;

    const blocks = new Set();
    const blockData = new WeakMap();
    const activeBlocks = new Set();

    const shouldSkipNode = (node) => {
      let el = node.parentElement;
      while (el && el !== document.body) {
        if (
          SKIP_TAGS.has(el.tagName) ||
          el.isContentEditable ||
          el.hasAttribute("data-no-magnify") ||
          el.hasAttribute("data-magnify-processed") ||
          el.classList.contains("sr-only") ||
          el.getAttribute("aria-hidden") === "true"
        ) {
          return true;
        }
        el = el.parentElement;
      }
      return false;
    };

    const getBlockContainer = (el) => {
      let curr = el;
      while (curr && curr !== document.body) {
        const tag = curr.tagName;
        if (
          tag === "H1" ||
          tag === "H2" ||
          tag === "H3" ||
          tag === "H4" ||
          tag === "P" ||
          tag === "A" ||
          tag === "BUTTON" ||
          tag === "LI" ||
          tag === "FIGCAPTION"
        ) {
          return curr;
        }
        curr = curr.parentElement;
      }
      return el;
    };

    const splitTextNode = (textNode) => {
      const raw = textNode.nodeValue;
      if (!raw || !raw.trim()) return;
      if (shouldSkipNode(textNode)) return;

      const parent = textNode.parentElement;
      if (!parent) return;

      const block = getBlockContainer(parent);
      const isDisplay = DISPLAY_TAGS.has(block.tagName);

      // Preserve exact leading/trailing whitespace outside visual word spans
      const leadingMatch = raw.match(/^\s+/);
      const trailingMatch = raw.match(/\s+$/);
      const leadingSpace = leadingMatch ? leadingMatch[0] : "";
      const trailingSpace = trailingMatch ? trailingMatch[0] : "";
      const trimmed = raw.trim();
      if (!trimmed) return;

      const wrapper = document.createElement("span");
      wrapper.setAttribute("data-magnify-processed", "true");
      wrapper.style.position = "relative";

      const srSpan = document.createElement("span");
      srSpan.className = "sr-only";
      srSpan.textContent = raw;
      wrapper.appendChild(srSpan);

      const visualSpan = document.createElement("span");
      visualSpan.setAttribute("aria-hidden", "true");

      if (leadingSpace) {
        visualSpan.appendChild(document.createTextNode(leadingSpace));
      }

      const chars = [];
      const words = trimmed.split(/\s+/);

      words.forEach((word, wIdx) => {
        const wordSpan = document.createElement("span");
        wordSpan.style.display = "inline-block";
        wordSpan.style.whiteSpace = "nowrap";

        for (const ch of Array.from(word)) {
          const charSpan = document.createElement("span");
          charSpan.style.display = "inline-block";
          charSpan.style.willChange = "transform";
          charSpan.style.transformOrigin = "50% 65%";
          charSpan.textContent = ch;
          wordSpan.appendChild(charSpan);
          chars.push(charSpan);
        }

        visualSpan.appendChild(wordSpan);
        if (wIdx < words.length - 1) {
          visualSpan.appendChild(document.createTextNode(" "));
        }
      });

      if (trailingSpace) {
        visualSpan.appendChild(document.createTextNode(trailingSpace));
      }

      wrapper.appendChild(visualSpan);
      parent.replaceChild(wrapper, textNode);

      let data = blockData.get(block);
      if (!data) {
        data = {
          el: block,
          chars: [],
          centers: null,
          lastScales: null,
          quickTos: null,
          maxScale: isDisplay ? 1.35 : 1.32,
          radius: isDisplay ? 130 : 112,
          spread: isDisplay ? 6.5 : 4.5,
        };
        blockData.set(block, data);
        blocks.add(block);
      }
      data.chars.push(...chars);
      data.centers = null;
      data.lastScales = null;
      data.quickTos = null;
    };

    const scanSubtree = (root) => {
      if (!root) return;
      const walker = document.createTreeWalker(
        root,
        NodeFilter.SHOW_TEXT,
        null
      );
      const nodes = [];
      let current;
      while ((current = walker.nextNode())) {
        nodes.push(current);
      }
      nodes.forEach(splitTextNode);
    };

    // Initial scan after fonts settle for accurate glyph geometry
    let destroyed = false;
    const initScan = () => {
      if (destroyed) return;
      scanSubtree(document.body);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(initScan);
    } else {
      initScan();
    }

    // Watch dynamically mounted elements (e.g. Gallery filter changes, lightbox)
    const mutationObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (node.nodeType === Node.ELEMENT_NODE) {
            const el = node;
            if (!el.hasAttribute("data-magnify-processed")) {
              scanSubtree(el);
            }
          } else if (node.nodeType === Node.TEXT_NODE) {
            splitTextNode(node);
          }
        }
      }
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    const ensureBlockInitialized = (data, blockRect) => {
      const len = data.chars.length;
      if (!data.centers || data.centers.length !== len) {
        data.centers = data.chars.map((el) => {
          const r = el.getBoundingClientRect();
          return {
            x: r.left - blockRect.left + r.width / 2,
            y: r.top - blockRect.top + r.height / 2,
          };
        });
      }
      if (!data.lastScales || data.lastScales.length !== len) {
        data.lastScales = new Float32Array(len).fill(1);
      }
      if (!data.quickTos || data.quickTos.length !== len) {
        data.quickTos = data.chars.map((el) => ({
          scale: gsap.quickTo(el, "scale", {
            duration: 0.36,
            ease: "power3.out",
          }),
          x: gsap.quickTo(el, "x", {
            duration: 0.36,
            ease: "power3.out",
          }),
          y: gsap.quickTo(el, "y", {
            duration: 0.36,
            ease: "power3.out",
          }),
        }));
      }
    };

    const resetBlock = (data) => {
      if (!data.lastScales || !data.quickTos) return;
      for (let i = 0; i < data.chars.length; i++) {
        if (data.lastScales[i] !== 1) {
          data.lastScales[i] = 1;
          data.quickTos[i].scale(1);
          data.quickTos[i].x(0);
          data.quickTos[i].y(0);
        }
      }
      activeBlocks.delete(data);
    };

    let rafId = null;
    let lastClientX = 0;
    let lastClientY = 0;

    const processPointer = () => {
      rafId = null;

      for (const block of blocks) {
        if (!block.isConnected) {
          blocks.delete(block);
          continue;
        }
        const data = blockData.get(block);
        if (!data || data.chars.length === 0) continue;

        const rect = block.getBoundingClientRect();
        const r = data.radius;

        const isNearBlock =
          lastClientX >= rect.left - r &&
          lastClientX <= rect.right + r &&
          lastClientY >= rect.top - r &&
          lastClientY <= rect.bottom + r;

        if (!isNearBlock) {
          if (activeBlocks.has(data)) {
            resetBlock(data);
          }
          continue;
        }

        ensureBlockInitialized(data, rect);
        activeBlocks.add(data);

        const localX = lastClientX - rect.left;
        const localY = lastClientY - rect.top;
        const maxDelta = data.maxScale - 1;

        for (let i = 0; i < data.chars.length; i++) {
          const center = data.centers[i];
          const dx = center.x - localX;
          const dy = center.y - localY;
          const dist = Math.hypot(dx, dy);

          let targetScale = 1;
          let targetX = 0;
          let targetY = 0;

          if (dist < r) {
            const proximity = 1 - dist / r;
            const eased = Math.pow(proximity, 1.35);
            targetScale = 1 + maxDelta * eased;

            // Gentle optical lens dispersion keeps magnified letters legible without overlap
            const normX = dx / r;
            targetX = normX * data.spread * eased;
            targetY = -2.2 * eased;
          }

          if (targetScale > 1.004 || Math.abs(targetScale - data.lastScales[i]) > 0.002) {
            data.lastScales[i] = targetScale;
            data.quickTos[i].scale(targetScale);
            data.quickTos[i].x(targetX);
            data.quickTos[i].y(targetY);
          }
        }
      }
    };

    const handlePointerMove = (e) => {
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      if (rafId === null) {
        rafId = requestAnimationFrame(processPointer);
      }
    };

    const handlePointerLeaveWindow = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      for (const data of Array.from(activeBlocks)) {
        resetBlock(data);
      }
    };

    const handleResize = () => {
      for (const data of Array.from(activeBlocks)) {
        resetBlock(data);
      }
      for (const block of blocks) {
        const data = blockData.get(block);
        if (data) data.centers = null;
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeaveWindow);
    window.addEventListener("blur", handlePointerLeaveWindow);
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      destroyed = true;
      mutationObserver.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeaveWindow);
      window.removeEventListener("blur", handlePointerLeaveWindow);
      window.removeEventListener("resize", handleResize);

      for (const data of Array.from(activeBlocks)) {
        resetBlock(data);
      }
      for (const block of blocks) {
        const data = blockData.get(block);
        if (data?.chars) {
          gsap.killTweensOf(data.chars);
        }
      }
    };
  }, []);

  return null;
}
