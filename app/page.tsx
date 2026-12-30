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
        <p className="epilogue__lead">We made a publication about the uneasy relationship between journalism and AI. AI helped us make it. The elephant has, admittedly, been in the room all along.</p>
        <details className="epilogue__details">
          <summary>How this was made <span aria-hidden="true" /></summary>
          <div className="epilogue__body">
            <div>
              <h3>The human brief</h3>
              <p>Vilte and Anna shaped Byline/Byte around a question they wanted readers to sit with. What happens to journalism when AI becomes part of the newsroom? Their brief paired bold editorial typography with ultramarine and warm ivory. Orange draws the eye to key moments, while mint highlights information worth pausing over. The layouts give headlines room to land and let illustrations support the story. Throughout the revisions, they pushed for clearer copy, more useful graphics and an experiment with a little dry humour.</p>
            </div>
            <div>
              <h3>Building with Codex</h3>
              <p>Codex helped turn the direction into a Next.js site through conversational development, often called vibe coding. We used it to revise the article layouts, headline experiment and receipt. Keystatic supports the content and Vercel hosts the site.</p>
            </div>
            <div>
              <h3>Words and pictures</h3>
              <p>Generative AI helped with article drafting and editing, and created the editorial illustrations. The illustrations are labelled and should not be read as documentary photographs. The extent of AI drafting varies by article and needs author confirmation.</p>
            </div>
            <div>
              <h3>What changed along the way</h3>
              <p>One prompt was “make infografics more stylish”. Another asked for an interactive section that was useful, engaging and dryly funny. The experiment became two rounds of pre-written headlines with source links and a receipt. Text also ran too close to images, so the layout now gives each its own space. These are highlights from the prompts and revisions.</p>
            </div>
            <div>
              <h3>Checking the evidence</h3>
              <p>Vilte and Anna fact-checked the articles and their claims. Article pages link to original sources where supplied. The headline experiment draws on the <a href="https://www.hepi.ac.uk/reports/student-generative-ai-survey-2026/">HEPI survey</a> and the <a href="https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary">IEA forecast</a>. The figures were checked against those sources during development. AI helped shape the presentation, while the responsibility for checking the evidence stayed with the editors.</p>
            </div>
            <div>
              <h3>The awkward bit</h3>
              <p>AI can make a sentence sound assured long before it earns that confidence. Using it to explain its own risks makes disclosure, source checks and editorial responsibility especially important. A polished page is a poor substitute for evidence.</p>
            </div>
          </div>
        </details>
        <p className="epilogue__signoff">Made with AI. <em>Questioned by a human.</em></p>
      </div>
    </section>
  );
}
