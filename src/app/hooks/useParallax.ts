"use client";
import { useEffect, useRef } from "react";

/**
 * Scroll parallax. Put `data-parallax="<speed>"` on any element inside the ref'd container.
 * The element moves by (distance of its parent from the viewport centre) * speed.
 * Positive speed = drifts slower than the page (feels farther away); negative = faster (closer).
 * Disabled for users who prefer reduced motion.
 */
export function useParallax<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0");
        const parent = (el.parentElement ?? root).getBoundingClientRect();
        if (parent.bottom < -300 || parent.top > vh + 300) return;
        const offset = Math.max(-900, Math.min(900, parent.top + parent.height / 2 - vh / 2));
        el.style.transform = `translate3d(0, ${(offset * speed).toFixed(1)}px, 0)`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return ref;
}
