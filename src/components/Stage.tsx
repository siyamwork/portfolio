import Image from "next/image";
import Link from "next/link";
import { Fragment, ViewTransition, type CSSProperties } from "react";
import type { Project } from "@/lib/projects";

/** One sticky frame; each project's screenshot arrives in stripes as its text scrolls in. */
export function Stage({ projects, light = false }: { projects: Project[]; light?: boolean }) {
  return (
    <div className="stage" style={{ "--rows": projects.length } as CSSProperties}>
      {projects.map((p, i) => (
        <Fragment key={p.slug}>
          <figure
            className="shot"
            data-progress={i ? "enter" : undefined}
            data-progress-for={i ? p.slug : undefined}
            style={{ "--z": i } as CSSProperties}
          >
            <ViewTransition name={`shot-${p.slug}`} share="morph" default="none">
              <Image
                src={p.shots[0].src}
                alt={p.shots[0].alt}
                width={2160}
                height={1350}
                sizes="(max-width: 900px) 92vw, 60vw"
              />
            </ViewTransition>
          </figure>
          <article id={p.slug} style={{ "--row": i + 1 } as CSSProperties}>
            <h3>{p.name}</h3>
            <p>{p.summary}</p>
            {p.highlights && (
              <ul className="points">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}
            <p className="stack">Built with {p.stack.join(", ")}</p>
            <p className="actions">
              <Link className={light ? "button light" : "button"} href={`/work/${p.slug}`}>
                See details<span className="sr-only"> of {p.name}</span>
              </Link>
              {p.live && (
                <a className="textlink" href={p.live}>
                  Visit the site<span className="sr-only">: {p.name}</span>
                </a>
              )}
            </p>
          </article>
        </Fragment>
      ))}
    </div>
  );
}
