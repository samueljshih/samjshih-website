"use client";

import { useEffect, useRef, useState } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Share of each step spent playing its animation; the rest holds the finished frame. */
const PLAY = 0.75;

/**
 * Drives a pinned, scroll-scrubbed story of `steps` parts inside a tall container.
 * Sets --p (whole story, 0 to 1) and --local (current step, 0 to 1) on the container
 * every frame, and only re-renders when the step changes.
 * With reduced motion, `pinned` is false and the caller renders a static layout.
 */
export function useScrollStory<T extends HTMLElement = HTMLDivElement>(steps: number) {
  const ref = useRef<T>(null);
  const [step, setStep] = useState(0);
  const [pinned, setPinned] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPinned(!reduced.matches);
    sync();
    reduced.addEventListener("change", sync);
    return () => reduced.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !pinned) return;
    let frame = 0;
    let current = -1;

    const update = () => {
      frame = 0;
      const travel = el.offsetHeight - window.innerHeight;
      const p = travel > 0 ? clamp(-el.getBoundingClientRect().top / travel) : 0;
      const scaled = p * steps;
      const index = Math.min(steps - 1, Math.floor(scaled));
      el.style.setProperty("--p", p.toFixed(4));
      el.style.setProperty("--local", clamp((scaled - index) / PLAY).toFixed(4));
      if (index !== current) {
        current = index;
        setStep(index);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pinned, steps]);

  return { ref, step, pinned };
}
