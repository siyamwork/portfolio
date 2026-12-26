"use client";

import { useEffect, useRef, type CSSProperties } from "react";

const REST = { wdth: 104, wght: 780 };
const PEAK = { wdth: 125, wght: 900 };

/** Headline whose letters widen as the pointer passes, using the font's width axis. */
export function Stretch({
  lines,
  as: Tag = "h2",
  className = "",
}: {
  lines: string[];
  as?: "h1" | "h2";
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!matchMedia("(prefers-reduced-motion: no-preference) and (hover: hover)").matches)
      return;
    const letters = [...el.querySelectorAll<HTMLElement>(".letter")];
    const now = letters.map(() => 0);
    let goal = letters.map(() => 0);
    let centers: { x: number; y: number }[] = [];
    let radius = 200;
    let raf = 0;
    let ready = false;

    const measure = () => {
      letters.forEach((l) => (l.style.fontVariationSettings = ""));
      const box = el.getBoundingClientRect();
      centers = letters.map((l) => {
        const r = l.getBoundingClientRect();
        return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top };
      });
      radius = parseFloat(getComputedStyle(el).fontSize) * 1.5;
    };
    const timer = setTimeout(() => {
      el.classList.add("ready");
      measure();
      ready = true;
    }, 1700);

    const tick = () => {
      raf = 0;
      let moving = false;
      letters.forEach((l, i) => {
        const d = goal[i] - now[i];
        if (Math.abs(d) < 0.002) return;
        moving = true;
        now[i] += d * 0.14;
        const n = now[i];
        l.style.fontVariationSettings = `"wdth" ${(REST.wdth + (PEAK.wdth - REST.wdth) * n).toFixed(1)}, "wght" ${(REST.wght + (PEAK.wght - REST.wght) * n).toFixed(0)}`;
      });
      if (moving) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      if (!ready) return;
      const box = el.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      goal = centers.map((c) => {
        const d = Math.hypot(c.x - x, c.y - y) / radius;
        return d < 1 ? (1 - d * d) ** 2 : 0;
      });
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onResize = () => {
      if (!ready) return;
      now.fill(0);
      measure();
    };
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("resize", onResize);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
      removeEventListener("resize", onResize);
    };
  }, []);

  const offsets = lines.map((_, l) => lines.slice(0, l).join("").length);
  return (
    <Tag ref={ref} className={`stretch ${className}`}>
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line, l) => (
        <span className="line" aria-hidden="true" key={line}>
          {[...line].map((ch, c) =>
            ch === " " ? (
              " "
            ) : (
              <span
                className="letter"
                key={c}
                style={{ "--i": offsets[l] + c } as CSSProperties}
              >
                {ch}
              </span>
            ),
          )}
        </span>
      ))}
    </Tag>
  );
}
