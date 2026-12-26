import Image from "next/image";
import { Builds } from "@/components/Builds";
import { Contact } from "@/components/Contact";
import { Ribbon } from "@/components/Ribbon";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Sorter } from "@/components/Sorter";
import { Stage } from "@/components/Stage";
import { Stretch } from "@/components/Stretch";
import { featured } from "@/lib/projects";
import { site } from "@/lib/site";

const experience = [
  { when: "Now", what: `Software engineer at ${site.company}.` },
  { when: "2026", what: "Built SureDeal4u and Vangari with Java, Spring Boot and Next.js." },
  { when: "2023", what: "Moved to TypeScript on both ends, with Redux Toolkit and Next.js." },
  { when: "2022", what: "A doctor booking site in React and Express, and C++ problem solving." },
  { when: "2021", what: "JavaScript, React, Firebase, Express and MongoDB." },
  { when: "2020", what: "First websites, in HTML and CSS." },
];

const skills = [
  { area: "Back end", items: "Java, Spring Boot, Node.js, Express, REST APIs" },
  { area: "Front end", items: "TypeScript, JavaScript, React, Next.js, Redux Toolkit, Tailwind CSS" },
  { area: "Data and sign-in", items: "MongoDB, Mongoose, Zod, JWT, Firebase Auth" },
  { area: "Tools", items: "Git, GitHub, Vercel, Render, Three.js" },
];

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  worksFor: { "@type": "Organization", name: site.company },
  address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
  url: site.url,
  sameAs: [site.github, site.x],
};

export default function Home() {
  return (
    <main id="main">
      <ScrollProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />

      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <Stretch as="h1" lines={["I build products", "from the API", "to the screen."]} />
            <p className="lede">
              I&rsquo;m {site.name}, a full-stack software engineer in Dhaka. I work with
              Java and Spring Boot on the server, and TypeScript and Next.js in the
              browser.
            </p>
            <p className="actions">
              <a className="button" href="#work">
                See my projects
              </a>
              <a className="textlink" href={`mailto:${site.email}`}>
                Email me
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

      <section className="products" id="work" data-progress="enter">
        <div className="wrap">
          <h2>Featured projects</h2>
          <Stage projects={featured} light />
        </div>
      </section>

      <section className="wrap more">
        <h2>More projects</h2>
        <Builds />
      </section>

      <section className="wrap skills" id="skills">
        <h2>Skills</h2>
        <dl>
          {skills.map((s) => (
            <div key={s.area}>
              <dt>{s.area}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="practice">
        <div className="wrap practice-grid">
          <div>
            <h2>Problem solving</h2>
            <p>
              I&rsquo;ve solved 122 problems in C++ on three practice sites, and every solution
              is on GitHub. Pick a sorting method to watch it work.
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

      <section className="wrap about" id="experience">
        <h2>Experience</h2>
        <ol className="path">
          {experience.map((step) => (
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
