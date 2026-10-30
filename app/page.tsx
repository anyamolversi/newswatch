import Link from "next/link";
import { StoryArtwork } from "@/components/story-artwork";
import { reader } from "@/lib/reader";

function formatDate(value: string | null) {
  if (!value) return "DATE NOT SET";
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T12:00:00Z`));
}

type Story = Awaited<ReturnType<typeof reader.collections.stories.all>>[number];

function StoryCard({ story, index }: { story: Story; index: number }) {
  const { entry, slug } = story;

  return (
    <article className={`story-card story-card--${index + 1}`}>
      <a
        className="story-card__art-link"
        href={entry.sourceUrl || `/stories/${slug}`}
        target={entry.sourceUrl ? "_blank" : undefined}
        rel={entry.sourceUrl ? "noreferrer" : undefined}
        aria-label={entry.sourceUrl ? `Read original source: ${entry.sourceName}` : `Read: ${entry.title}`}
      >
        <StoryArtwork variant={entry.artwork} />
        <span className="card-arrow" aria-hidden="true">↗</span>
      </a>
      <div className="story-card__meta">
        <span>{entry.category}</span>
        <span>{formatDate(entry.publishedAt)}</span>
      </div>
      <h3><Link href={`/stories/${slug}`}>{entry.title}</Link></h3>
      <p>{entry.standfirst}</p>
      <div className="story-card__links">
        <Link className="text-link" href={`/stories/${slug}`}>Read the story <span>↗</span></Link>
        {entry.sourceUrl ? (
          <a className="source-link" href={entry.sourceUrl} target="_blank" rel="noreferrer" aria-label={`Read original source: ${entry.sourceName}`}>
            Original source <span>↗</span>
          </a>
        ) : null}
      </div>
    </article>
  );
}

export default async function HomePage() {
  const stories = await reader.collections.stories.all();
  const featured = stories.find(({ entry }) => entry.featured) ?? stories[0];
  const latest = stories
    .filter((story) => story.slug !== featured?.slug)
    .sort((a, b) => (b.entry.publishedAt ?? "").localeCompare(a.entry.publishedAt ?? ""));

  return (
    <div className="site-shell">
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
          <a href="#latest">The latest</a>
          <a href="#about">Our beat</a>
          <Link href="/keystatic">The editor</Link>
        </nav>
        <a className="header-cta" href="#latest">Explore the issue <span>↘</span></a>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-topline">
            <span>INDEPENDENT EDITORIAL PROJECT / EUROPE</span>
            <span>VOL. 01&nbsp;&nbsp;—&nbsp;&nbsp;THE AI ISSUE</span>
            <span>30 OCT 2026</span>
          </div>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-dot" /> THE NEWSROOM, IN FLUX</p>
              <h1 id="hero-title">WHO GETS<br />TO EDIT<br /><em>THE AI?</em></h1>
              <p className="hero-deck">
                {featured?.entry.standfirst ?? "A closer look at the people, policies and power shaping journalism’s next chapter."}
              </p>
              <div className="hero-actions">
                {featured ? (
                  <Link className="hero-link" href={`/stories/${featured.slug}`}>
                    Read the lead story <span aria-hidden="true">↗</span>
                  </Link>
                ) : (
                  <Link className="hero-link" href="/keystatic">Add the first story <span aria-hidden="true">↗</span></Link>
                )}
                {featured?.entry.sourceUrl ? (
                  <a className="hero-source-link" href={featured.entry.sourceUrl} target="_blank" rel="noreferrer" aria-label={`Read original source: ${featured.entry.sourceName}`}>
                    Original source <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
              </div>
            </div>
            <div className="hero-art-wrap">
              {featured ? (
                <StoryArtwork variant={featured.entry.artwork} hero />
              ) : (
                <StoryArtwork hero />
              )}
              <span className="hero-art-caption">FIG. 01&nbsp;&nbsp; EDITORIAL JUDGEMENT</span>
            </div>
          </div>
          <div className="hero-bottomline">
            <span>HOW AI IS CHANGING JOURNALISM</span>
            <span>SCROLL TO EXPLORE <b>↓</b></span>
          </div>
        </section>

        <div className="ticker" aria-label="Our coverage">
          <div className="ticker-track">
            <span>PEOPLE</span><i>✳</i><span>POWER</span><i>✳</i><span>PROOF</span><i>✳</i>
            <span>PEOPLE</span><i>✳</i><span>POWER</span><i>✳</i><span>PROOF</span><i>✳</i>
          </div>
        </div>

        <section className="about-strip" id="about">
          <div className="section-index">01 / OUR BEAT</div>
          <p>
            We follow the choices behind AI in journalism — who makes them, who benefits,
            and what readers deserve to know.
          </p>
          <div className="about-stamp">HUMAN<br />BYLINE<br /><span>ALWAYS</span></div>
        </section>

        <section className="latest-section" id="latest">
          <div className="section-heading">
            <div>
              <p className="eyebrow eyebrow--dark"><span className="eyebrow-dot" /> THE READING ROOM</p>
              <h2>Latest<br /><em>dispatches.</em></h2>
            </div>
            <p className="section-intro">Ideas, evidence and reporting from the edge of journalism and technology.</p>
          </div>
          {latest.length > 0 ? (
            <div className="stories-grid">
              {latest.map((story, index) => <StoryCard key={story.slug} story={story} index={index} />)}
            </div>
          ) : (
            <div className="empty-stories">
              <p>More reporting is on the way.</p>
              <Link className="text-link" href="/keystatic">Add a story in Keystatic <span>↗</span></Link>
            </div>
          )}
        </section>

        <section className="source-note">
          <span className="section-index">02 / OUR STANDARD</span>
          <p>We link to the original reporting and research behind every story. The source stays one click away.</p>
          <span className="source-note-mark">↗</span>
        </section>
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
        <div className="footer-links"><Link href="/keystatic">Edit the stories</Link><a href="#about">About the project</a></div>
        <span className="copyright">© 2026 BYLINE/BYTE</span>
      </footer>
    </div>
  );
}
