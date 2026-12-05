"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Lenis smooth scroll, driven by GSAP's ticker. The site scrolls inside its rounded frame
 * (the grey page around it stays still), so Lenis is pointed at the frame, and set up again
 * on every route because each page renders its own frame.
 */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frame = document.querySelector<HTMLElement>(".frame");

    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      anchors: true,
      ...(frame ? { wrapper: frame, content: frame, eventsTarget: frame } : {}),
    });
    window.__lenis = lenis;
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Hold the page still while the signature preloader plays.
    const root = document.documentElement;
    const release = () => lenis.start();
    if (root.classList.contains("loading") && !root.classList.contains("lifted")) {
      lenis.stop();
      window.addEventListener("preloader:lifted", release, { once: true });
    }

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("preloader:lifted", release);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, [pathname]);

  return null;
}
