import Markdoc from "@markdoc/markdoc";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { StoryArtwork } from "@/components/story-artwork";
import { StoryInsights } from "@/components/story-insights";
import { reader } from "@/lib/reader";

type StoryPageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const stories = await reader.collections.stories.all();
  return stories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = await reader.collections.stories.read(slug);

  if (!story) return { title: "Story not found | Byline/Byte" };
  return {
    title: `${story.title} | Byline/Byte`,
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
    console.error(`Invalid Markdoc in story “${slug}”`, errors);
    throw new Error("This story contains invalid Markdoc content.");
  }

  // Keystatic and the app can resolve compatible Markdoc types from separate
  // package copies; the runtime node shape is already validated above.
  const content = Markdoc.transform(node as never);

  return (
    <div className="site-shell story-page">
      <a className="skip-link" href="#main-content">Skip to content</a>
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
        <Link className="header-cta" href="/#stories">All five stories <span>↖</span></Link>
      </header>

      <main className="story-main" id="main-content">
        <div className="story-header-grid">
          <div className="story-heading">
            <h1>{story.title}</h1>
            <p className="story-standfirst">{story.standfirst}</p>
          </div>
          <StoryArtwork variant={story.artwork} hero />
        </div>
        <div className={`story-body-grid${story.sourceUrl ? "" : " story-body-grid--original"}`}>
          {story.sourceUrl ? (
            <aside className="story-source">
              {story.sourceName ? <p>{story.sourceName}</p> : null}
              <a href={story.sourceUrl} target="_blank" rel="noreferrer">
                Read the original source <span>↗</span>
              </a>
            </aside>
          ) : null}
          <article className="prose">
            {Markdoc.renderers.react(content as never, React as never)}
          </article>
        </div>
        <StoryInsights slug={slug} />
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
        <span className="copyright">© 2026 BYLINE/BYTE</span>
      </footer>
    </div>
  );
}
