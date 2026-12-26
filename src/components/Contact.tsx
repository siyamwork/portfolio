import { Stretch } from "@/components/Stretch";
import { site } from "@/lib/site";

export function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="wrap">
        <Stretch lines={["Tell me what", "you’re building."]} />
        <ul>
          {site.email && (
            <li>
              <a href={`mailto:${site.email}`}>Email me</a>
            </li>
          )}
          <li>
            <a href={site.x}>Message me on X</a>
          </li>
          <li>
            <a href={site.github}>Find me on GitHub</a>
          </li>
          {site.resume && (
            <li>
              <a href={site.resume}>Download my résumé</a>
            </li>
          )}
        </ul>
        <p>
          {site.name}, {site.location}
        </p>
      </div>
    </footer>
  );
}
