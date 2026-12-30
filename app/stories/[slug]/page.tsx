import Markdoc from "@markdoc/markdoc";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { ReadingProgress } from "@/components/reading-progress";
import { StoryArtwork } from "@/components/story-artwork";
import { StoryInsights } from "@/components/story-insights";
import { reader } from "@/lib/reader";

async function RelatedStories({ slug }: { slug: string }) {
  const stories = await reader.collections.stories.all();
  const connections: Record<string, string[]> = {
    "the-university-assignment-is-no-longer-what-it-used-to-be": ["the-entry-level-journalist-is-becoming-an-endangered-species", "seeing-is-no-longer-believing-the-crisis-of-visual-evidence"],
    "the-entry-level-journalist-is-becoming-an-endangered-species": ["the-university-assignment-is-no-longer-what-it-used-to-be", "seeing-is-no-longer-believing-the-crisis-of-visual-evidence"],
    "seeing-is-no-longer-believing-the-crisis-of-visual-evidence": ["the-entry-level-journalist-is-becoming-an-endangered-species", "lost-in-translation-can-ai-save-the-worlds-smaller-languages"],
    "lost-in-translation-can-ai-save-the-worlds-smaller-languages": ["the-entry-level-journalist-is-becoming-an-endangered-species", "seeing-is-no-longer-believing-the-crisis-of-visual-evidence"],
    "the-environmental-cost-of-asking-ai-a-question": ["the-university-assignment-is-no-longer-what-it-used-to-be", "lost-in-translation-can-ai-save-the-worlds-smaller-languages"],
  };
  const order = connections[slug] ?? [];
  const related = stories.filter(story => story.slug !== slug && order.includes(story.slug))
    .sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug)).slice(0, 2);
  if (!related.length) return null;
  return (
    <section className="related-stories" aria-labelledby="related-title">
      <h2 id="related-title">Keep reading.</h2>
      <div className="related-stories__grid">
        {related.map(({ slug: key, entry }) => (
          <Link href={`/stories/${key}`} key={key}>
            <span>{entry.category}</span>
            <strong>{entry.title}</strong>
            <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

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
    openGraph: { title: story.title, description: story.standfirst, type: "article", url: `/stories/${slug}`, images: [`/stories/${slug}/opengraph-image`] },
    twitter: { card: "summary_large_image", title: story.title, description: story.standfirst },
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
      <ReadingProgress />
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
        <Link className="header-cta" href="/#stories">All stories <span>↖</span></Link>
      </header>

      <main className="story-main" id="main-content">
        <div className="story-header-grid">
          <div className="story-heading">
            <h1>{story.title}</h1>
            <p className="story-standfirst">{story.standfirst}</p>
          </div>
          <StoryArtwork slug={slug} hero />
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
        <RelatedStories slug={slug} />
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
