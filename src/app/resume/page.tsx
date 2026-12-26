import type { Metadata } from "next";
import Link from "next/link";
import { Contact } from "@/components/Contact";
import { projects } from "@/lib/projects";
import { education, jobs, skills, solved, solvedTotal } from "@/lib/resume";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of ${site.name}, ${site.role.toLowerCase()} in ${site.location}.`,
  alternates: { canonical: site.resume },
};

const newestFirst = [...projects].sort((a, b) => Number(b.year) - Number(a.year));
const bare = (url: string) => url.replace(/^https?:\/\/|\/$/g, "");

export default function ResumePage() {
  return (
    <>
      <main id="main" className="wrap resume">
        <header className="resume-head">
          <h1>{site.name}</h1>
          <p className="lede">
            {site.role}, {site.location}
          </p>
          <p className="resume-links">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.url}>{bare(site.url)}</a>
            <a href={site.github}>{bare(site.github)}</a>
          </p>
          <p className="actions">
            <a className="button" href={site.resumePdf} download>
              Download PDF
            </a>
          </p>
        </header>

        <section className="resume-part">
          <h2>Summary</h2>
          <p>
            Full-stack software engineer working with Java and Spring Boot on the server, and
            TypeScript, React and Next.js in the browser. Builds complete products, from the
            API and its data to the screens people use.
          </p>
        </section>

        <section className="resume-part">
          <h2>Experience</h2>
          <div>
            {jobs.map((j) => (
              <article key={j.company}>
                <h3 className="resume-row">
                  <span>
                    {[j.title, j.company, j.place].filter(Boolean).join(", ")}
                  </span>
                  {j.when && <span className="muted">{j.when}</span>}
                </h3>
                {j.points && (
                  <ul>
                    {j.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="resume-part">
          <h2>Projects</h2>
          <div>
            {newestFirst.map((p) => (
              <article key={p.slug}>
                <h3 className="resume-row">
                  <Link href={`/work/${p.slug}`}>{p.name}</Link>
                  <span className="muted">{p.year}</span>
                </h3>
                <p>{p.summary}</p>
                {p.highlights && (
                  <ul>
                    {p.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
                <p className="muted">{p.stack.join(", ")}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="resume-part">
          <h2>Skills</h2>
          <ul>
            {skills.map((s) => (
              <li key={s.area}>
                <strong>{s.area}:</strong> {s.items}
              </li>
            ))}
          </ul>
        </section>

        <section className="resume-part">
          <h2>Problem solving</h2>
          <p>
            {solvedTotal} problems solved in C++:{" "}
            {solved.map((s) => `${s.count} on ${s.judge}`).join(", ")}.
          </p>
        </section>

        {education.length > 0 && (
          <section className="resume-part">
            <h2>Education</h2>
            <div>
              {education.map((e) => (
                <h3 className="resume-row" key={e.title}>
                  <span>
                    {e.title}, {e.school}
                  </span>
                  <span className="muted">{e.when}</span>
                </h3>
              ))}
            </div>
          </section>
        )}
      </main>
      <Contact />
    </>
  );
}
