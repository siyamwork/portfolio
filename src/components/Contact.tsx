import Link from "next/link";
import { CopyEmail } from "@/components/CopyEmail";
import { Stretch } from "@/components/Stretch";
import { site } from "@/lib/site";

export function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="wrap">
        <Stretch lines={["Let’s work", "together."]} />
        <p className="lede">Hiring, or have a product to build? Email is the quickest way to reach me.</p>
        <ul>
          {site.email && (
            <li className="email">
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <CopyEmail email={site.email} />
            </li>
          )}
          <li>
            <a href={site.x}>X</a>
          </li>
          <li>
            <a href={site.github}>GitHub</a>
          </li>
          {site.resume && (
            <li>
              <Link href={site.resume}>Résumé</Link>
            </li>
          )}
        </ul>
        <p className="sign">
          <span>
            {site.name}, {site.location}
          </span>
          <a href={site.source}>Source code for this site</a>
        </p>
      </div>
    </footer>
  );
}
