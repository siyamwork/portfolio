"use client";

import { useEffect } from "react";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Writes a 0–1 custom property, --p, on every [data-progress] element.
 *   enter: 0 when its top reaches the bottom of the screen, 1 when it is 30% from the top
 *   focus: 1 while its middle is at the middle of the screen, falling to 0 at the edges
 * data-progress-for lets a sticky element follow another one's position. When the
 * layout stops being sticky (small screens) the element follows itself.
 */
export function ScrollProgress() {
  useEffect(() => {
    const items = [...document.querySelectorAll<HTMLElement>("[data-progress]")].map(
      (el) => ({
        el,
        mode: el.dataset.progress,
        follow: el.dataset.progressFor
          ? document.getElementById(el.dataset.progressFor)
          : null,
      }),
    );
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = innerHeight;
      const values = items.map(({ el, follow, mode }) => {
        const source = follow && getComputedStyle(el).position === "sticky" ? follow : el;
        const r = source.getBoundingClientRect();
        if (mode === "focus") {
          const d = Math.abs(r.top + r.height / 2 - vh / 2) / (vh / 2);
          return clamp(1 - d);
        }
        return clamp((vh - r.top) / (vh * 0.7));
      });
      items.forEach(({ el }, i) => {
        el.style.setProperty("--p", values[i].toFixed(4));
        el.toggleAttribute("data-done", values[i] === 1);
      });
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, []);
  return null;
}
