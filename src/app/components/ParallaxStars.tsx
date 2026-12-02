import React from "react";
import styles from "./stars.module.css";

/* Deterministic pseudo-random so server and client render identical markup. */
const rand = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

/**
 * Decorative floating dots at different depths. Wrap inside a container that uses useParallax();
 * every dot carries its own data-parallax speed (positive = far/slow, negative = near/fast).
 */
export default function ParallaxStars({ count = 18, seed = 1 }: { count?: number; seed?: number }) {
  const dots = Array.from({ length: count }, (_, i) => {
    const r1 = rand(seed * 100 + i), r2 = rand(seed * 200 + i), r3 = rand(seed * 300 + i), r4 = rand(seed * 400 + i);
    const near = r3 > 0.6;
    return {
      key: i,
      left: `${(r1 * 100).toFixed(1)}%`,
      top: `${(r2 * 100).toFixed(1)}%`,
      size: near ? 4 + Math.round(r4 * 5) : 2 + Math.round(r4 * 2),
      speed: near ? -(0.25 + r4 * 0.35) : 0.15 + r4 * 0.4,
      delay: `${(r1 * 6).toFixed(1)}s`,
      hue: r2 > 0.66 ? "a" : r2 > 0.33 ? "b" : "c",
    };
  });

  return (
    <div className={styles.stars} aria-hidden="true">
      {dots.map((d) => (
        <div key={d.key} className={styles.slot} style={{ left: d.left, top: d.top }} data-parallax={d.speed.toFixed(2)}>
          <span
            className={`${styles.dot} ${styles[d.hue]}`}
            style={{ width: d.size, height: d.size, animationDelay: d.delay }}
          />
        </div>
      ))}
    </div>
  );
}
