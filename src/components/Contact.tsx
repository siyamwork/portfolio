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
              <a href={site.resume}>Résumé</a>
            </li>
          )}
        </ul>
        <p className="sign">
          {site.name}, {site.location}
        </p>
      </div>
    </footer>
  );
}
