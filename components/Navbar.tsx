"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { LiquidGlass } from "@/components/LiquidGlass";
import { site } from "@/content/site";

type NavLink = { href: string; label: string };

/** Full width at the top of the page; folds into a pill once the page scrolls. */
export function Navbar({ links }: { links: NavLink[] }) {
  const linksRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const [small, setSmall] = useState(false);
  const [current, setCurrent] = useState(-1);
  const [chip, setChip] = useState({ left: 0, width: 0 });
  const [widths, setWidths] = useState<CSSProperties>();

  useEffect(() => {
    function track() {
      setSmall(window.scrollY > 60);

      let index = -1;
      links.forEach(({ href }, i) => {
        // Links to another page ("/#projects") have no section here to follow.
        const section = href.startsWith("#") && document.getElementById(href.slice(1));
        if (section && section.getBoundingClientRect().top <= 320) index = i;
      });
      setCurrent(index);
    }

    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, [links]);

  // Link widths change with the web font and the breakpoint, so measure them.
  useEffect(() => {
    const row = linksRef.current;
    const cta = ctaRef.current;
    if (!row || !cta) return;

    const measure = () => {
      setWidths({
        "--links": `${row.offsetWidth}px`,
        "--cta": `${cta.offsetWidth}px`,
      } as CSSProperties);
      const link = row.querySelectorAll("a")[current];
      if (link) setChip({ left: link.offsetLeft, width: link.offsetWidth });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    observer.observe(cta);
    measure();
    return () => observer.disconnect();
  }, [current]);

  return (
    <nav
      className={small ? "bar small" : "bar"}
      aria-label="Main"
      style={widths}
    >
      <LiquidGlass />
      <Link className="who" href="/">
        <span className="shapes" role="img" aria-label={`${site.name}, home`}>
          <i />
          <i />
          <i />
        </span>
      </Link>
      <div className="links" ref={linksRef}>
        <i
          className={current >= 0 ? "chip on" : "chip"}
          style={{ width: chip.width, transform: `translateX(${chip.left}px)` }}
        />
        {links.map(({ href, label }, i) => (
          <Link key={href} href={href} aria-current={i === current ? "true" : undefined}>
            {label}
          </Link>
        ))}
      </div>
      <a className="cta" href="#hello" ref={ctaRef}>
        Say hello
      </a>
    </nav>
  );
}
