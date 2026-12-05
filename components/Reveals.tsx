"use client";

import { useEffect } from "react";
import { prefersReduced } from "@/lib/motion";

/**
 * The site's only motion: anything marked [data-reveal] fades in softly as it scrolls into view.
 * The hidden starting state is set in CSS from first paint (html.js), so nothing flashes.
 * If this script never runs, the layout's fallback shows everything after a moment (html.rv-off).
 */
export default function Reveals() {
  useEffect(() => {
    const root = document.documentElement;
    if (prefersReduced()) {
      root.classList.add("rv-off");
      return;
    }
    root.classList.add("rv-ready");
    let io: IntersectionObserver | null = null;
    const start = () => {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            e.target.classList.add("rv-in");
            io?.unobserve(e.target);
          });
        },
        { rootMargin: "0px 0px -6% 0px" }
      );
      document.querySelectorAll("[data-reveal]:not(.rv-in)").forEach((el) => io?.observe(el));
    };
    // Wait for the preloader to lift, so the first screen fades in as the curtain goes up.
    const waiting = root.classList.contains("loading") && !root.classList.contains("lifted");
    if (waiting) window.addEventListener("preloader:lifted", start, { once: true });
    else start();
    return () => {
      window.removeEventListener("preloader:lifted", start);
      io?.disconnect();
    };
  }, []);

  return null;
}
