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

        <section className="desk-feature" aria-labelledby="desk-feature-title">
          <div><p className="desk-kicker">Behind the headlines</p><h2 id="desk-feature-title">On the <em>Editor’s Desk.</em></h2></div>
          <div>
            <div className="desk-feature__links">
              <Link className="source-feature-link" href="/editors-desk">
                <span className="source-feature-link__label"><span>SOURCE:</span> <em>Trust me, bro.</em></span>
                <span className="source-feature-link__arrow" aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>

        <EditorialEpilogue />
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

function EditorialEpilogue() {
  return (
    <section className="epilogue" aria-labelledby="epilogue-title">
      <div className="epilogue__inner">
        <div className="epilogue__opening">
          <div>
            <p className="epilogue__kicker">An editorial epilogue</p>
            <h2 id="epilogue-title">The elephant in <em>the algorithm.</em></h2>
          </div>
          <svg className="epilogue__elephant" viewBox="0 0 240 200" aria-hidden="true" focusable="false">
            <path d="M25 111C18 62 47 28 100 27c49-1 88 25 99 65l15 16c8 9 9 22 5 38l-8 29c-3 10-13 15-24 13l-13-3 3-14 12 2c5 1 9-2 10-7l5-25-20-10-14 10-4 38h-28l-4-35-43 1-7 34H57l-3-41-20-9-9-8Z" />
            <path d="M151 62c-25-14-49 2-49 26 0 25 19 43 42 46 12-17 19-43 7-72ZM25 108 13 123l-3 14" />
            <circle cx="179" cy="96" r="5" />
          </svg>
        </div>
        <p className="epilogue__lead">We set out to explore what AI means for journalism.</p>
        <details className="epilogue__details">
          <summary>How this was made <span aria-hidden="true" /></summary>
          <div className="epilogue__body">
            <div>
              <h3>The human brief</h3>
              <p>We chose the stories, colours and layout. We wanted bold type, clear graphics and enough space for the words to breathe.</p>
            </div>
            <div>
              <h3>Building with Codex</h3>
              <p>We used Codex to build and refine the site. Keystatic manages our content and Vercel hosts it.</p>
            </div>
            <div>
              <h3>Words and pictures</h3>
              <p>We used AI to help draft and edit articles and create the labelled illustrations. The images are conceptual.</p>
            </div>
            <div>
              <h3>What changed along the way</h3>
              <p>We asked for sharper graphics and a useful, dryly funny experiment. After a few revisions, we settled on two headline rounds and a receipt. We also fixed text that wandered behind images.</p>
            </div>
            <div>
              <h3>Checking the evidence</h3>
              <p>We fact-checked the articles. The experiment draws on the <a href="https://www.hepi.ac.uk/reports/student-generative-ai-survey-2026/">HEPI survey</a> and <a href="https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary">IEA forecast</a>. AI can sound very sure of itself. We checked anyway.</p>
            </div>
          </div>
        </details>
        <p className="epilogue__lead">Then we used AI to help build the site. We appreciate the irony.</p>
        <p className="epilogue__signoff">Made with AI. <em>Questioned by a human.</em></p>
      </div>
    </section>
  );
}
