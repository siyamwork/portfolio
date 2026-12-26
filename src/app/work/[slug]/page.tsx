import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Contact } from "@/components/Contact";
import { IdMaker } from "@/components/IdMaker";
import { projects, universityApiSlug } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

// Only the projects listed in lib/projects.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { title: project.name, description: project.summary, url: `/work/${slug}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const project = projects[i];
  const next = projects[(i + 1) % projects.length];
  const [cover, ...rest] = project.shots;

  return (
    <>
      <main id="main" className="case">
        <div className="wrap case-head">
          <h1>{project.name}</h1>
          <div>
            <p className="lede">{project.summary}</p>
            <p className="actions">
              {project.live && (
                <a className="button" href={project.live}>
                  Open the live site
                </a>
              )}
              {project.code && (
                <a className={project.live ? "textlink" : "button"} href={project.code}>
                  View the source
                </a>
              )}
            </p>
          </div>
        </div>

        {cover ? (
          <figure className="wrap cover">
            <ViewTransition name={`shot-${project.slug}`} share="morph" default="none">
              <Image
                src={cover.src}
                alt={cover.alt}
                width={2160}
                height={1350}
                preload
                sizes="(max-width: 1320px) 92vw, 1240px"
              />
            </ViewTransition>
          </figure>
        ) : (
          project.slug === universityApiSlug && (
            <div className="api">
              <div className="wrap">
                <IdMaker />
              </div>
            </div>
          )
        )}

        <div className="wrap case-body">
          <dl>
            <div>
              <dt>Year</dt>
              <dd>{project.year}</dd>
            </div>
            {project.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
            <div>
              <dt>Built with</dt>
              <dd>{project.stack.join(", ")}</dd>
            </div>
          </dl>
          <div className="prose">
            {project.sections.map((s) => (
              <section key={s.heading}>
                <h2>{s.heading}</h2>
                <p>{s.body}</p>
              </section>
            ))}
          </div>
        </div>

        {project.flow && (
          <section className="wrap flow">
            <h2>{project.flow.heading}</h2>
            <ol>
              {project.flow.steps.map((s) => (
                <li key={s.name}>
                  <h3>{s.name}</h3>
                  <p>{s.detail}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {project.excerpt && (
          <section className="wrap excerpt">
            <div>
              <h2>{project.excerpt.heading}</h2>
              <p>{project.excerpt.note}</p>
              <a className="textlink" href={project.excerpt.href}>
                Read {project.excerpt.file}
              </a>
            </div>
            <pre tabIndex={0} role="region" aria-label={`Code from ${project.excerpt.file}`}>
              <code>{project.excerpt.code}</code>
            </pre>
          </section>
        )}

        {project.improve && (
          <section className="wrap improve">
            <h2>What I&rsquo;d improve</h2>
            <p>{project.improve}</p>
          </section>
        )}

        {rest.map((shot) => (
          <figure className="wrap cover" key={shot.src}>
            <Image
              src={shot.src}
              alt={shot.alt}
              width={2160}
              height={1350}
              sizes="(max-width: 1320px) 92vw, 1240px"
            />
          </figure>
        ))}

        <Link className="next-project" href={`/work/${next.slug}`}>
          <span className="wrap">
            <span>Next project</span>
            <strong>{next.name}</strong>
          </span>
        </Link>
      </main>
      <Contact />
    </>
  );
}
