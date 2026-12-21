import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { projects, type Shot } from "@/content/projects";

const backLinks = [{ href: "/#projects", label: "All projects" }];

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function findIndex(params: Props["params"]) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  return index === -1 ? notFound() : index;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name, lead } = projects[await findIndex(params)];
  return { title: name, description: lead };
}

function WideShot({ shot, first }: { shot: Shot; first?: boolean }) {
  return (
    <figure className="wide shot">
      <Image
        src={shot.src}
        alt={shot.alt}
        sizes="(max-width: 1216px) 100vw, 1120px"
        loading={first ? "eager" : "lazy"}
        fetchPriority={first ? "high" : undefined}
      />
      {shot.caption && <figcaption className="note">{shot.caption}</figcaption>}
    </figure>
  );
}

export default async function ProjectPage({ params }: Props) {
  const index = await findIndex(params);
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <Navbar links={backLinks} />
      <main className="page">
        <div className="col page-title">
          <h1>{project.name}</h1>
          <p className="lead">{project.lead}</p>
        </div>

        {project.cover && <WideShot shot={project.cover} first />}

        <dl className="col rows facts">
          <div className="row">
            <dt>Year</dt>
            <dd>{project.year}</dd>
          </div>
          <div className="row">
            <dt>Built with</dt>
            <dd>{project.builtWith}</dd>
          </div>
          {project.url && (
            <div className="row">
              <dt>See it</dt>
              <dd>
                <a href={project.url}>{project.url.replace(/^https:\/\/|\/$/g, "")}</a>
              </dd>
            </div>
          )}
        </dl>

        {project.sections?.map(({ title, text, phone, image }) => (
          <section className="part" key={title}>
            <div className={phone ? "col beside" : "col"}>
              <div>
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
              {phone && (
                <Image className="phone" src={phone.src} alt={phone.alt} sizes="280px" />
              )}
            </div>
            {image && <WideShot shot={image} />}
          </section>
        ))}

        <nav className="col section" aria-labelledby="next">
          <h2 id="next">Next project</h2>
          <div className="rows">
            <Link className="row" href={`/projects/${next.slug}`}>
              <b>{next.name}</b>
              <span className="about">{next.about}</span>
              <span>{next.year}</span>
            </Link>
          </div>
        </nav>
      </main>
      <Footer />
    </>
  );
}
