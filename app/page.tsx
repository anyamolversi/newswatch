import Link from "next/link";
import Image from "next/image";
import { FramingLab } from "@/components/framing-lab";
import { StoryArtwork } from "@/components/story-artwork";
import { reader } from "@/lib/reader";

type Story = Awaited<ReturnType<typeof reader.collections.stories.all>>[number];

const displayTitles: Record<string, string> = {
  "the-environmental-cost-of-asking-ai-a-question": "Your AI Has a Carbon Footprint",
  "the-university-assignment-is-no-longer-what-it-used-to-be": "The Death of the University Essay?",
  "seeing-is-no-longer-believing-the-crisis-of-visual-evidence": "Seeing Isn’t Believing Anymore",
  "the-entry-level-journalist-is-becoming-an-endangered-species": "Who’s Going to Hire the Junior Journalist?",
  "lost-in-translation-can-ai-save-the-worlds-smaller-languages": "What Happens When AI Doesn’t Speak Your Language?",
};

function StoryCard({ story, featured = false }: { story: Story; featured?: boolean }) {
  const { entry, slug } = story;
  return (
    <article className={`story-card editorial-card${featured ? " editorial-card--featured" : ""}`}>
      <Link className="editorial-card__link" href={`/stories/${slug}`}>
        <div className="editorial-card__image"><StoryArtwork slug={slug} /><span className="editorial-card__arrow" aria-hidden="true">↗</span></div>
        <div className="editorial-card__copy">
          <p className="editorial-card__category">{entry.category}</p>
          <h3>{displayTitles[slug] ?? entry.title}</h3>
          {featured && <p className="editorial-card__deck">{entry.standfirst}</p>}
        </div>
      </Link>
    </article>
  );
}

export default async function HomePage() {
  const stories = await reader.collections.stories.all();
  const orderedStories = [...stories].sort((a, b) =>
    (b.entry.publishedAt ?? "").localeCompare(a.entry.publishedAt ?? ""),
  );

  const featureSlug = "seeing-is-no-longer-believing-the-crisis-of-visual-evidence";
  const feature = orderedStories.find(story => story.slug === featureSlug);
  const remaining = orderedStories.filter(story => story.slug !== featureSlug);

  return (
    <div className="site-shell">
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
        <Link className="header-cta" href="#stories">The stories <span>↘</span></Link>
      </header>

      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-dot" /> AI AND JOURNALISM</p>
              <h1 id="hero-title">WHO GETS<br />TO EDIT<br /><em>THE AI?</em></h1>
              <p className="hero-deck">AI is changing the newsroom. The question is who gets heard, hired and trusted.</p>
              <div className="hero-actions">
                <Link className="hero-link" href="#stories">Explore the stories <span aria-hidden="true">↘</span></Link>
                <Link className="hero-source-link" href="#framing">Try the experiment <span aria-hidden="true">→</span></Link>
              </div>
            </div>
            <figure className="hero-art-wrap hero-collage">
              <Image src="/editorial-eye.jpg" alt="A halftone human eye layered with tracing paper and an orange editorial pencil mark" fill priority sizes="(max-width: 720px) 100vw, 52vw" />
              <figcaption>AI-generated editorial collage</figcaption>
            </figure>
          </div>
        </section>

        <section className="latest-section" id="stories" aria-labelledby="stories-title">
          <div className="section-heading">
            <h2 id="stories-title">The<br /><em>stories.</em></h2>
            <p className="section-intro">Five stories on what happens when the machine joins the conversation.</p>
          </div>
          {orderedStories.length > 0 ? (
            <div className="editorial-stories">
              {feature && <StoryCard story={feature} featured />}
              <div className="editorial-stories__rest">
                {remaining.map(story => <StoryCard key={story.slug} story={story} />)}
              </div>
            </div>
          ) : (
            <p className="empty-stories">Stories are on their way.</p>
          )}
        </section>

        <FramingLab />

        <section className="closing-note" aria-labelledby="closing-title">
          <div className="closing-note__inner">
            <div className="closing-note__copy">
              <h2 id="closing-title">Don’t take <em>our word for it.</em></h2>
              <p>Question the headline. Check the source. Keep a human on the byline.</p>
              <Link className="closing-note__signoff" href="#framing">Revisit the experiment <span>↗</span></Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <Link className="brand-lockup brand-lockup--footer" href="/" aria-label="Byline/Byte home">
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
