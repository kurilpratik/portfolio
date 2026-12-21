import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { formatDate, getPosts, loadPost } from "@/lib/writing";

const backLinks = [{ href: "/#writing", label: "All writing" }];

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

async function findPost(params: Props["params"]) {
  const { slug } = await params;
  return (await getPosts()).find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, description } = await findPost(params);
  return { title, description };
}

export default async function Article({ params }: Props) {
  const post = await findPost(params);
  const { Body } = await loadPost(post.slug);
  const others = (await getPosts()).filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <Navbar links={backLinks} />
      <main className="page">
        <article className="col">
          <div className="page-title">
            <h1>{post.title}</h1>
            {post.description && <p className="lead">{post.description}</p>}
            <time className="note" dateTime={post.date}>
              {formatDate(post.date)}
            </time>
          </div>
          <div className="prose">
            <Body />
          </div>
        </article>

        {others.length > 0 && (
          <nav className="col section" aria-labelledby="more">
            <h2 id="more">More writing</h2>
            <ul className="rows">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link className="row post" href={`/writing/${p.slug}`}>
                    <b>{p.title}</b>
                    <time dateTime={p.date}>{formatDate(p.date)}</time>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </main>
      <Footer />
    </>
  );
}
