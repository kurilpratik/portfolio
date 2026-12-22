import { stat } from "node:fs/promises";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { Contributions } from "@/components/Contributions";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Picture } from "@/components/Picture";
import { RolePicker } from "@/components/RolePicker";
import { pictures } from "@/content/pictures";
import { projects } from "@/content/projects";
import { jobs, roles } from "@/content/site";
import { getContributions } from "@/lib/github";
import { formatDate, getPosts } from "@/lib/writing";

async function fileSizeKb(src: string) {
  const { size } = await stat(path.join(process.cwd(), "public", src));
  return Math.round(size / 1000);
}

export default async function Home() {
  const [posts, contributions] = await Promise.all([getPosts(), getContributions()]);
  const [firstPicture, ...morePictures] = await Promise.all(
    pictures.map(async (p) => ({ ...p, kb: await fileSizeKb(p.src) })),
  );

  const [featured, ...moreProjects] = projects;

  const links = [
    { href: "#work", label: "Work" },
    { href: "#projects", label: "Projects" },
    { href: "#pictures", label: "Pictures" },
    ...(posts.length > 0 ? [{ href: "#writing", label: "Writing" }] : []),
  ];

  return (
    <>
      <Navbar links={links} />
      <Hero />

      <main>
        <section className="wide roles">
          <RolePicker />
        </section>

        <section className="col intro">
          <p className="say">
            <span>One person. Many hats.</span>{" "}
            {roles.map((r) => (
              <span key={r.kind} data-h={r.kind}>
                {r.line}
              </span>
            ))}{" "}
            <span className="muted">
              I work at Jaide Ecotech, Urimpact and HerHaq, make my own things on weekends, and take
              a lot of pictures.
            </span>
          </p>
        </section>

        <section className="col work" id="work">
          <h2>Work</h2>
          {jobs.map((job) => (
            <article className="job" key={job.name}>
              <div className="job-head">
                <a className="company" href={job.url} target="_blank" rel="noopener">
                  <span className="logo">
                    <img className="glow" src={job.logo} alt="" />
                    <img src={job.logo} alt="" width={28} height={28} />
                  </span>
                  <h3>{job.name}</h3>
                </a>
                <div className="position">
                  <p>{job.title}</p>
                  <p className="period">{job.period}</p>
                </div>
              </div>
              <p>{job.about}</p>
              <ul>
                {job.lines.map((line) => (
                  <li className="line" key={line}>
                    {line}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="col section" id="projects">
          <div className="split">
            <h2>Projects</h2>
            <span className="note">Made for clients, or on weekends</span>
          </div>
          <Link className="featured" href={`/projects/${featured.slug}`}>
            {featured.cover && (
              <Image
                src={featured.cover.src}
                alt={featured.cover.alt}
                sizes="(max-width: 800px) 100vw, 420px"
              />
            )}
            <span className="featured-text">
              <b>{featured.name}</b>
              <span className="featured-lead">{featured.lead}</span>
              <span>{featured.year}</span>
            </span>
          </Link>
          <ul className="rows">
            {moreProjects.map((p) => (
              <li key={p.slug}>
                <Link className="row" href={`/projects/${p.slug}`}>
                  <b>{p.name}</b>
                  <span className="about">{p.about}</span>
                  <span>{p.year}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="wide pictures" id="pictures">
          <div className="col">
            <h2>Pictures</h2>
            <p>Images are the heaviest part of most pages, so here they load only when you ask.</p>
          </div>
          <div className="grid">
            <div className="picture" style={{ backgroundColor: firstPicture.color }}>
              <img src={firstPicture.src} alt={firstPicture.alt} loading="lazy" />
            </div>
            {morePictures.map((p) => (
              <Picture key={p.src} {...p} />
            ))}
          </div>
        </section>

        {posts.length > 0 && (
          <section className="col section" id="writing">
            <h2>Writing</h2>
            <ul className="rows">
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link className="row post" href={`/writing/${post.slug}`}>
                    <b>{post.title}</b>
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {contributions && <Contributions {...contributions} />}
      </main>

      <Footer />
    </>
  );
}
