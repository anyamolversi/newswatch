type StoryInsightsProps = { slug: string };

export function StoryInsights({ slug }: StoryInsightsProps) {
  if (slug === "the-entry-level-journalist-is-becoming-an-endangered-species") {
    return (
      <section className="story-insight" aria-labelledby="insight-heading">
        <p className="insight-kicker">BYLINE/BYTE · EDITORIAL COMPARISON</p>
        <h2 id="insight-heading">What can be automated, and what still has to be learned?</h2>
        <div className="insight-comparison">
          <article>
            <span className="insight-number">01 / ROUTINE TASKS</span>
            <h3>AI can speed up</h3>
            <p>Transcription, translation, first-pass summaries and basic rewrites.</p>
          </article>
          <article>
            <span className="insight-number">02 / REPORTING JUDGEMENT</span>
            <h3>Journalists learn by doing</h3>
            <p>Choosing what matters, questioning sources, checking claims and understanding a community.</p>
          </article>
        </div>
        <p className="insight-caption">The first group can save time. The second is how a reporter learns what deserves that time.</p>
      </section>
    );
  }

  if (slug === "seeing-is-no-longer-believing-the-crisis-of-visual-evidence") {
    return (
      <section className="story-insight" aria-labelledby="insight-heading">
        <p className="insight-kicker">BYLINE/BYTE · VERIFICATION GUIDE</p>
        <h2 id="insight-heading">Three checks, three different questions</h2>
        <div className="verification-grid">
          <article>
            <span className="insight-number">01 / REVERSE SEARCH</span>
            <h3>Has this appeared before?</h3>
            <p>Can reveal an older upload or a different context. It cannot confirm that a new caption is accurate.</p>
          </article>
          <article>
            <span className="insight-number">02 / GEOLOCATION</span>
            <h3>Does the place match?</h3>
            <p>Landmarks and surroundings can support a location claim. They do not prove when the image was made.</p>
          </article>
          <article>
            <span className="insight-number">03 / AI DETECTOR</span>
            <h3>Is there a technical signal?</h3>
            <p>A detector can flag clues for follow-up. Its result alone is not proof that media is real or synthetic.</p>
          </article>
        </div>
        <p className="insight-caption">Treat each result as one clue. Context and independent corroboration still matter.</p>
      </section>
    );
  }

  if (slug === "the-environmental-cost-of-asking-ai-a-question") {
    return (
      <section className="story-insight" aria-labelledby="insight-heading">
        <p className="insight-kicker">BYLINE/BYTE · DATA VISUALISATION</p>
        <h2 id="insight-heading">The infrastructure is growing fast</h2>
        <p className="insight-intro">The International Energy Agency reports rapid growth in data-centre electricity use and projects further expansion through 2030.</p>
        <div className="energy-chart" role="img" aria-label="IEA projections: data-centre electricity use is expected to double by 2030, and electricity use at AI-focused data centres is expected to triple, each measured against its own 2025 level.">
          <div className="energy-chart__axis"><span>2025 baseline</span><span>2030 outlook</span></div>
          <div className="energy-row">
            <div className="energy-row__label"><span>All data centres</span><strong>2×</strong></div>
            <div className="energy-track"><span className="energy-fill energy-fill--two" /></div>
          </div>
          <div className="energy-row">
            <div className="energy-row__label"><span>AI-focused centres</span><strong>3×</strong></div>
            <div className="energy-track"><span className="energy-fill energy-fill--three" /></div>
          </div>
          <p className="energy-note">Projected electricity use by 2030, relative to each category’s 2025 level.</p>
        </div>
        <div className="insight-stat-strip">
          <p><strong>+17%</strong><span>data-centre electricity use in 2025</span></p>
          <p><strong>~40%</strong><span>of identified AI-centre capacity is in areas with high or extremely high water stress</span></p>
        </div>
        <p className="insight-caption">Sources: <a href="https://www.iea.org/news/data-centre-electricity-use-surged-in-2025-even-with-tightening-bottlenecks-driving-a-scramble-for-solutions" target="_blank" rel="noreferrer">IEA, 2025 electricity update</a> and <a href="https://www.iea.org/reports/powering-artificial-intelligence/executive-summary" target="_blank" rel="noreferrer">IEA, Powering Artificial Intelligence</a>. These figures describe infrastructure, not the footprint of one AI question.</p>
      </section>
    );
  }

  if (slug === "lost-in-translation-can-ai-save-the-worlds-smaller-languages") {
    return (
      <section className="story-insight" aria-labelledby="insight-heading">
        <p className="insight-kicker">BYLINE/BYTE · REAL-WORLD CASE STUDY</p>
        <h2 id="insight-heading">MOSAIC: sharing journalism across languages</h2>
        <div className="mosaic-case">
          <div className="mosaic-case__mark" aria-hidden="true">8<span>languages</span></div>
          <div>
            <p className="insight-number">EU-FUNDED PILOT · 2026</p>
            <h3>Translation with editorial ownership retained</h3>
            <p>The MOSAIC pilot developed AI-supported transcription, translation and subtitling across eight languages, including Catalan, Slovenian and Estonian. Participating media organisations retain ownership and control of their content.</p>
            <a className="insight-source-link" href="https://digital-strategy.ec.europa.eu/en/news/mosaic-paves-way-european-multilingual-information-space" target="_blank" rel="noreferrer">Read the European Commission’s project report <span>↗</span></a>
          </div>
        </div>
        <p className="insight-caption">A practical example of access expanding across language markets while the newsroom keeps control of its reporting.</p>
      </section>
    );
  }

  if (slug === "the-university-assignment-is-no-longer-what-it-used-to-be") {
    return (
      <section className="story-insight" aria-labelledby="insight-heading">
        <p className="insight-kicker">BYLINE/BYTE · DATA VISUALISATION</p>
        <h2 id="insight-heading">AI use is now part of assessed work</h2>
        <p className="insight-intro">HEPI and Kortext’s 2026 survey of 1,054 full-time UK undergraduates found near-universal AI use in study.</p>
        <div className="student-stat-grid">
          <p><strong>95%</strong><span>used AI in at least one way</span></p>
          <p><strong>94%</strong><span>used generative AI to help with assessed work</span></p>
          <p><strong>65%</strong><span>said assessment had changed significantly in response to AI</span></p>
        </div>
        <div className="assignment-chart" role="img" aria-label="Share of surveyed students who said they had included AI-generated text directly in assessed work: 3 percent in 2024, 8 percent in 2025, and 12 percent in 2026.">
          <p className="assignment-chart__title">Students who included AI-generated text directly in assessed work</p>
          <div className="assignment-bars">
            <div className="assignment-bar"><span className="assignment-bar__value">3%</span><span className="assignment-bar__fill" style={{ height: "25%" }} /><span className="assignment-bar__year">2024</span></div>
            <div className="assignment-bar"><span className="assignment-bar__value">8%</span><span className="assignment-bar__fill" style={{ height: "67%" }} /><span className="assignment-bar__year">2025</span></div>
            <div className="assignment-bar"><span className="assignment-bar__value">12%</span><span className="assignment-bar__fill" style={{ height: "100%" }} /><span className="assignment-bar__year">2026</span></div>
          </div>
          <p className="assignment-chart__note">Survey respondents reporting direct inclusion of AI-generated text.</p>
        </div>
        <p className="insight-caption">Source: <a href="https://www.hepi.ac.uk/reports/student-generative-ai-survey-2026/" target="_blank" rel="noreferrer">HEPI and Kortext, Student Generative AI Survey 2026</a>. The figures describe this survey’s UK undergraduate sample.</p>
      </section>
    );
  }

  return null;
}
