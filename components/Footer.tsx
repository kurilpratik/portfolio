import { site } from "@/content/site";
import { BigShapes } from "./BigShapes";

export function Footer() {
  return (
    <footer className="end">
      <div className="col hello" id="hello">
        <p>Have something that needs a few hats?</p>
        <div>
          <a className="email" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <span className="socials">
            {site.socials.map((s) => (
              <a key={s.label} href={s.url}>
                {s.label}
              </a>
            ))}
          </span>
        </div>
      </div>
      <BigShapes />
    </footer>
  );
}
