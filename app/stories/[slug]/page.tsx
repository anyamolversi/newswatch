import Markdoc from "@markdoc/markdoc";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { StoryArtwork } from "@/components/story-artwork";
import { reader } from "@/lib/reader";

type StoryPageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const stories = await reader.collections.stories.all();
  return stories.map(({ slug }) => ({ slug }));
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value + "T12:00:00Z"));
}

export async function generateMetadata({ params }: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = await reader.collections.stories.read(slug);

  if (!story) return { title: "Story not found — Byline/Byte" };
  return {
    title: story.title + " — Byline/Byte",
    description: story.standfirst,
  };
}

export default async function StoryPage({ params }: StoryPageProps) {
  const { slug } = await params;
  const story = await reader.collections.stories.read(slug);

  if (!story) notFound();

  const { node } = await story.content();
  const errors = Markdoc.validate(node as never);
  if (errors.length > 0) {
    console.error("Invalid Markdoc in story “" + slug + "”", errors);
    throw new Error("This story contains invalid Markdoc content.");
  }

  // Keystatic and the app can resolve compatible Markdoc types from separate
  // package copies; the runtime node shape is already validated above.
  const content = Markdoc.transform(node as never);

  return (
    <div className="site-shell story-page">
      <header className="site-header">
        <Link className="brand-lockup" href="/" aria-label="Byline/Byte home">
          <svg className="brand-symbol" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
            <circle cx="20" cy="20" r="19" />
            <text x="6" y="25" fontSize="13" fontWeight="700">B</text>
            <path d="M22 9 18 31" />
            <text x="23" y="25" fontSize="13" fontWeight="700">B</text>
          </svg>
          <span className="brand-name">BYLINE<span>/</span>BYTE</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/#latest">The latest</Link>
          <Link href="/#about">Our beat</Link>
          <Link href="/keystatic">The editor</Link>
        </nav>
        <Link className="header-cta" href="/">Back to home <span>↖</span></Link>
      </header>

      <main className="story-main">
        <Link className="back-link" href="/#latest">← ALL DISPATCHES</Link>
        <div className="story-header-grid">
          <div className="story-heading">
            <p className="eyebrow eyebrow--dark"><span className="eyebrow-dot" /> {story.category}</p>
            <h1>{story.title}</h1>
            <p className="story-standfirst">{story.standfirst}</p>
            <div className="story-byline">
              <span>BY BYLINE/BYTE DESK</span>
              <span>{story.publishedAt ? formatDate(story.publishedAt) : "DATE NOT SET"}</span>
              {story.readingTime ? <span>{story.readingTime.toUpperCase()} READ</span> : null}
            </div>
          </div>
          <StoryArtwork variant={story.artwork} hero />
        </div>
        <div className={"story-body-grid" + (story.sourceUrl ? "" : " story-body-grid--original")}>
          {story.sourceUrl ? (
            <aside className="story-source">
              <span className="section-index">SOURCE MATERIAL</span>
              {story.sourceName ? <p>{story.sourceName}</p> : null}
              <a href={story.sourceUrl} target="_blank" rel="noreferrer">
                Read the original source <span>↗</span>
              </a>
              <span className="source-disclosure">This brief is based on the linked source. Follow it for the full research or reporting.</span>
            </aside>
          ) : null}
          <article className="prose">
            {Markdoc.renderers.react(content as never, React as never)}
          </article>
        </div>
      </main>

      <footer className="site-footer">
        <Link className="brand-lockup brand-lockup--footer" href="/">
          <svg className="brand-symbol" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
            <circle cx="20" cy="20" r="19" />
            <text x="6" y="25" fontSize="13" fontWeight="700">B</text>
            <path d="M22 9 18 31" />
            <text x="23" y="25" fontSize="13" fontWeight="700">B</text>
          </svg>
          <span className="brand-name">BYLINE<span>/</span>BYTE</span>
        </Link>
        <p>How AI is changing journalism.</p>
        <div className="footer-links"><Link href="/keystatic">Edit the stories</Link><Link href="/#latest">More dispatches</Link></div>
        <span className="copyright">© 2026 BYLINE/BYTE</span>
      </footer>
    </div>
  );
}
