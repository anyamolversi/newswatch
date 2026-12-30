import Link from "next/link";
import { StoryArtwork } from "@/components/story-artwork";
import { reader } from "@/lib/reader";

type Story = Awaited<ReturnType<typeof reader.collections.stories.all>>[number];

function StoryCard({ story }: { story: Story }) {
  const { entry, slug } = story;

  return (
    <article className="story-card">
      <Link className="story-card__art-link" href={`/stories/${slug}`} aria-label={`Read: ${entry.title}`}>
        <StoryArtwork slug={slug} />
        <span className="card-arrow" aria-hidden="true">↗</span>
      </Link>
      <div className="story-card__copy">
        <h3><Link href={`/stories/${slug}`}>{entry.title}</Link></h3>
        <p>{entry.standfirst}</p>
        <Link className="text-link" href={`/stories/${slug}`}>Read the story <span>↗</span></Link>
      </div>
    </article>
  );
}

export default async function HomePage() {
  const stories = await reader.collections.stories.all();
  const orderedStories = [...stories].sort((a, b) =>
    (b.entry.publishedAt ?? "").localeCompare(a.entry.publishedAt ?? ""),
  );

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
        <Link className="header-cta" href="#stories">The five stories <span>↘</span></Link>
      </header>

      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-dot" /> AI AND JOURNALISM</p>
              <h1 id="hero-title">WHO GETS<br />TO EDIT<br /><em>THE AI?</em></h1>
              <p className="hero-deck">AI is changing the newsroom. The question is who gets heard, hired and trusted.</p>
              <Link className="hero-link" href="#stories">Explore the stories <span aria-hidden="true">↘</span></Link>
            </div>
            <div className="hero-art-wrap"><StoryArtwork hero /></div>
          </div>
        </section>

        <section className="latest-section" id="stories" aria-labelledby="stories-title">
          <div className="section-heading">
            <h2 id="stories-title">The<br /><em>stories.</em></h2>
            <p className="section-intro">The story reaches beyond newsrooms, into classrooms, data centres and languages.</p>
          </div>
          {orderedStories.length > 0 ? (
            <div className="stories-grid">
              {orderedStories.map((story) => <StoryCard key={story.slug} story={story} />)}
            </div>
          ) : (
            <p className="empty-stories">Stories are on their way.</p>
          )}
        </section>

        <section className="closing-note" aria-labelledby="closing-title">
          <div className="closing-note__inner">
            <p className="closing-note__label"><span aria-hidden="true">✳</span> A note from the desk</p>
            <div className="closing-note__copy">
              <h2 id="closing-title">And yes, <em>we asked AI.</em></h2>
              <p>Making a website about AI for an AI class was always going to be a slightly awkward interview.</p>
              <p>We used AI to explore the brand, shape the copy, create illustrations and help build the site. We chose the stories and the direction, and we’re responsible for what you read here.</p>
              <p className="closing-note__signoff">Anna &amp; Vilte <span>·</span> Byline/Byte</p>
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
