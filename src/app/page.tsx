import Image from "next/image";
import Link from "next/link";
import { Fragment, ViewTransition, type CSSProperties } from "react";
import { Builds } from "@/components/Builds";
import { Contact } from "@/components/Contact";
import { IdMaker } from "@/components/IdMaker";
import { Ribbon } from "@/components/Ribbon";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Sorter } from "@/components/Sorter";
import { Stretch } from "@/components/Stretch";
import { healthcare, universityApi } from "@/lib/projects";
import { site } from "@/lib/site";

const path = [
  { when: "2020", what: "First websites, in HTML and CSS." },
  { when: "2021", what: "JavaScript, then React, Firebase, Express and MongoDB." },
  { when: "2022", what: "Healthcare interfaces, with C++ problems on the side." },
  { when: "2023", what: "TypeScript on both ends, Redux Toolkit and Next.js." },
  { when: "Now", what: `${site.role} at ${site.company}.` },
];

export default function Home() {
  return (
    <main id="main">
      <ScrollProgress />

      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <Stretch as="h1" lines={["I just like", "to build", "things."]} />
            <p className="lede">
              I&rsquo;m {site.name}, a software engineer at {site.company} in Dhaka. My
              projects include insurance forms, clinic dashboards and doctor booking, and
              I write back ends in TypeScript and in Java with Spring Boot.
            </p>
            <p className="actions">
              <a className="button" href="#work">
                See the work
              </a>
              <a className="textlink" href={site.github}>
                GitHub profile
              </a>
            </p>
          </div>
          <Image
            id="portrait"
            className="portrait"
            src="/siyam.jpg"
            alt={`${site.name}, wearing a navy suit and a blue striped tie`}
            width={472}
            height={591}
            preload
            fetchPriority="high"
            sizes="(max-width: 800px) 66vw, 400px"
          />
        </div>
        <Ribbon anchorId="portrait" />
      </section>

      <section className="api" id="work" data-progress="enter">
        <div className="wrap">
          <div className="api-head">
            <h2>Every account gets an ID you can read out loud</h2>
            <div>
              <p>
                My university management API numbers students, faculty and admins like
                this. The same logic is running here in your browser, so create a few.
              </p>
              <p className="actions">
                <Link className="textlink" href={`/work/${universityApi.slug}`}>
                  Read about the API
                </Link>
              </p>
            </div>
          </div>
          <IdMaker />
        </div>
      </section>

      <section className="care wrap">
        <h2>Software for the paperwork side of healthcare</h2>
        <div className="stage">
          {healthcare.map((p, i) => (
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
                <p className="stack">{p.stack.join(", ")}</p>
                <p className="actions">
                  <Link className="button" href={`/work/${p.slug}`}>
                    Read more<span className="sr-only"> about {p.name}</span>
                  </Link>
                  {p.live && (
                    <a className="textlink" href={p.live}>
                      Open it<span className="sr-only">: {p.name}</span>
                    </a>
                  )}
                </p>
              </article>
            </Fragment>
          ))}
        </div>
      </section>

      <section className="wrap more">
        <h2>Smaller builds</h2>
        <Builds />
      </section>

      <section className="practice">
        <div className="wrap practice-grid">
          <div>
            <h2>122 solutions in C++</h2>
            <p>
              I practise on Codeforces, Dimik OJ and LightOJ, and keep every solution on
              GitHub. The sorts here are the three from my notes. Pick one and watch how
              differently they get to the same place.
            </p>
            <ul className="judges">
              <li>
                <a href={`${site.github}/codeforces-contest-solution`}>Codeforces</a>
                <span>93</span>
              </li>
              <li>
                <a href={`${site.github}/dimikoj-solution`}>Dimik OJ</a>
                <span>22</span>
              </li>
              <li>
                <a href={`${site.github}/lightOJ_solution`}>LightOJ</a>
                <span>7</span>
              </li>
            </ul>
          </div>
          <Sorter />
        </div>
      </section>

      <section className="wrap about" id="about">
        <h2>How I got here</h2>
        <p className="lede">
          I&rsquo;ve also worked on <strong>SureDeal4u</strong> and <strong>Vabgari</strong>.
          My back-end tools are Java and Spring Boot, plus Node.js and Express.
        </p>
        <ol className="path">
          {path.map((step) => (
            <li key={step.when} data-progress="focus">
              <span className="when">{step.when}</span>
              <span className="what">{step.what}</span>
            </li>
          ))}
        </ol>
      </section>

      <Contact />
    </main>
  );
}
