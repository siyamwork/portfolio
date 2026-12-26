"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { builds } from "@/lib/projects";

/** Project list with a preview that trails the pointer. */
export function Builds() {
  const [active, setActive] = useState(-1);
  const floater = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (active < 0) return;
    const el = floater.current;
    if (!el) return;
    const instant = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const pos = {
      x: Number(el.dataset.x ?? target.current.x),
      y: Number(el.dataset.y ?? target.current.y),
    };
    const tick = () => {
      const k = instant ? 1 : 0.13;
      const dx = target.current.x - pos.x;
      const dy = target.current.y - pos.y;
      pos.x += dx * k;
      pos.y += dy * k;
      el.dataset.x = String(pos.x);
      el.dataset.y = String(pos.y);
      const tilt = instant ? 0 : Math.max(-9, Math.min(9, dx * 0.05));
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) rotate(${tilt}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  return (
    <div
      className="builds"
      onPointerMove={(e) => {
        target.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerLeave={() => setActive(-1)}
    >
      <ul>
        {builds.map((b, i) => (
          <li key={b.name} onPointerEnter={() => setActive(i)}>
            <Link href={b.href}>
              <span className="b-name">{b.name}</span>
              <span className="b-what">{b.what}</span>
              <span className="b-year">{b.year}</span>
              <span className="b-link">{b.linkText}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="floater" ref={floater} data-on={(active >= 0 && !!builds[active].preview) || undefined} aria-hidden="true">
        {builds.map(
          (b, i) =>
            b.preview && (
              <Image
                key={b.name}
                src={b.preview}
                alt=""
                width={900}
                height={563}
                sizes="380px"
                data-on={i === active || undefined}
              />
            ),
        )}
      </div>
    </div>
  );
}
