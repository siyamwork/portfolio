"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { id: "work", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

/** Section links; the one for the section on screen is underlined. */
export function Nav() {
  const [current, setCurrent] = useState("");

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = innerHeight * 0.4;
      let found = "";
      for (const { id } of links) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) found = id;
      }
      const end = document.documentElement.scrollHeight - innerHeight - scrollY < 4;
      setCurrent(end && scrollY > 0 ? "contact" : found);
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    queue();
    addEventListener("scroll", queue, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", queue);
    };
  }, []);

  return (
    <nav aria-label="Main">
      {links.map((l) => (
        <Link key={l.id} href={`/#${l.id}`} aria-current={current === l.id ? "true" : undefined}>
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
