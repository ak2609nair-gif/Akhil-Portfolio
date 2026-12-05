"use client";

import { useEffect, useRef } from "react";
import { signature, SIGNATURE_DRAW_END } from "./signature";

/**
 * Counts 0 to 100% in step with the pen, unlocks scrolling when the curtain has lifted,
 * and clears the loading state once the hero has entered. It follows the CSS animations'
 * own events, so it stays in sync however long the page takes to paint.
 */
export default function PreloaderCount() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const pre = ref.current?.parentElement;
    if (!pre || !root.classList.contains("loading")) return;

    const firstDelay = signature[0].delay;
    const total = (SIGNATURE_DRAW_END - firstDelay) * 1000;
    let raf = 0;
    let started = false;
    const timers: number[] = [];

    const count = () => {
      if (started) return;
      started = true;
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / total);
        const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        if (ref.current) ref.current.textContent = `${Math.round(eased * 100)}%`;
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    let lifted = false;
    const lift = () => {
      if (lifted) return;
      lifted = true;
      root.classList.add("lifted");
      window.dispatchEvent(new Event("preloader:lifted"));
      // The hero rises as the curtain lifts; clear the delays once it has finished.
      timers.push(window.setTimeout(() => root.classList.remove("loading"), 1700));
    };

    const onStart = (e: AnimationEvent) => {
      if (e.animationName === "pen") count();
    };
    const onEnd = (e: AnimationEvent) => {
      if (e.animationName === "preloader-out") lift();
    };
    pre.addEventListener("animationstart", onStart);
    pre.addEventListener("animationend", onEnd);
    // Safety net if the animation events never arrive.
    timers.push(window.setTimeout(count, 1500), window.setTimeout(lift, 7000));

    return () => {
      pre.removeEventListener("animationstart", onStart);
      pre.removeEventListener("animationend", onEnd);
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <span className="preloader-count tnum" ref={ref}>
      0%
    </span>
  );
}
