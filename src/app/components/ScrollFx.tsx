"use client";
import { useEffect } from "react";

/** Eases mouse-wheel scrolling. Touch, keyboard and the scrollbar keep their native behaviour. */
function smoothWheel() {
  if (!window.matchMedia("(pointer: fine)").matches) return () => {};
  let target = window.scrollY, current = target, expected = target, raf = 0, last = 0;

  const stop = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };
  const step = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    current += (target - current) * (1 - Math.exp(-dt * 8));
    if (Math.abs(target - current) < 0.5) current = target;
    window.scrollTo({ top: current, behavior: "instant" });
    expected = window.scrollY;
    raf = current === target ? 0 : requestAnimationFrame(step);
  };
  const onWheel = (e: WheelEvent) => {
    if (e.defaultPrevented || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (document.body.style.overflow === "hidden") return; // a dialog is open
    if ((e.target as HTMLElement).closest?.("textarea, iframe, [data-native-scroll]")) return;
    e.preventDefault();
    if (!raf) { target = current = window.scrollY; }
    const delta = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? window.innerHeight : 1);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    target = Math.max(0, Math.min(max, target + delta));
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
  };
  // a menu link, the scrollbar or a key moved the page: let that win
  const onScroll = () => {
    if (raf && Math.abs(window.scrollY - expected) > 3) stop();
  };

  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("pointerdown", stop);
  window.addEventListener("keydown", stop);
  return () => {
    stop();
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("pointerdown", stop);
    window.removeEventListener("keydown", stop);
  };
}

/**
 * One scroll engine for the whole page.
 *
 *  data-reveal="up|left|right|scale|clip"  fades the element in once it enters the screen (--d = delay).
 *  data-progress="enter|pass"              writes --p (0..1) on the element while scrolling:
 *     enter: 0 when its top reaches the bottom of the screen, 1 when the top is in the upper area
 *     pass:  0 when it appears at the bottom, 1 when it has left through the top
 */
export default function ScrollFx() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("fx");
    const stopSmooth = smoothWheel();

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute("data-in", "");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    const watch = () => document.querySelectorAll("[data-reveal]:not([data-in])").forEach((el) => io.observe(el));

    let targets: HTMLElement[] = [];
    const collect = () => (targets = [...document.querySelectorAll<HTMLElement>("[data-progress]")]);

    const clamp = (n: number) => Math.max(0, Math.min(1, n));
    const written = new WeakMap<HTMLElement, string>();
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      // read every position first, then write, so the browser lays the page out only once
      const next = targets.map((el) => {
        const r = el.getBoundingClientRect();
        if (r.top > vh * 1.2 || r.bottom < -vh * 0.2) return null;
        const p = el.dataset.progress === "pass" ? clamp((vh - r.top) / (vh + r.height)) : clamp((vh * 0.96 - r.top) / (vh * 0.62));
        return p.toFixed(3);
      });
      next.forEach((p, i) => {
        const el = targets[i];
        if (p !== null && written.get(el) !== p) {
          written.set(el, p);
          el.style.setProperty("--p", p);
        }
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    // sections that change their content (project filters, skill tabs) are picked up here
    const mo = new MutationObserver(() => {
      watch();
      collect();
      onScroll();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    watch();
    collect();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      stopSmooth();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      mo.disconnect();
      root.classList.remove("fx");
    };
  }, []);

  return null;
}
