# Editorial tools

## What runs

The homepage links to the headline experiment, source monitoring desk and verification desk. The five stories remain available at their existing URLs. Pull quotes are copied from the story text. The experimental headlines are prepared examples, with their order randomised in the browser. The receipt and share link encode the three selections only. No audience analytics are collected.

The optional live angle button uses Gemini to select two different headlines from a small set of source-backed approved formulations. It cannot invent new wording. It appears only when the server has a key. The endpoint accepts a scenario number only and validates the returned indices. The experiment is a preference exercise, not a measured click-through A/B test.

## Setup

Set GEMINI_API_KEY as a server environment variable in Vercel to enable live angles. Set the same named GitHub Actions secret to enable the scheduled editorial workflow. Keep the key out of client code and Git. Optionally set GEMINI_MODEL to an available Gemini model name in the relevant environment. The default is gemini-2.5-flash. API usage may incur charges. Configure provider quotas and deployment-level rate limits before opening the live endpoint to a large audience.

The workflow runs daily at 06:35 UTC or on manual dispatch. It needs permission to push content changes to the default branch. Branch protection may require a different approved publishing process. It refreshes RSS leads, asks Gemini for briefings, compares article sentences with the source register and commits the caches. A failed model or feed refresh leaves the previous cache in place. The source-only preview currently in the repository was fetched from real feeds without Gemini. It is not AI reporting. The audit currently contains rule-based sentence extraction, with all entries marked for review. The workflow can replace it with provisional AI-assisted comparisons.

## Review and limitations

The source register contains short evidence notes and links. Source notes are not a complete record of the sources or proof of every sentence. The audit includes opinion and questions as well as factual claims. An editor should open the linked source, check its scope and date, resolve unsupported statements and update the register when articles change. The two AP references provide context for the journalism and verification stories, not evidence for every claim. Model matches never establish verification. No interviews or original reporting are generated.

The newsroom reads public RSS titles and short excerpts, filters for editorial relevance, removes duplicate URLs and similar titles, then requests structured model output. Numeric checks reject newly introduced numbers, but cannot detect every unsupported claim. Treat summaries and priority scores as provisional. The model receives untrusted source data as data. The site links to publishers and does not republish their articles. If an AI refresh fails, the workflow reports failure and retains the previous deployed cache.

## Source checks performed for this update

- HEPI and Kortext: 95%, 94%, and the 3%, 8%, 12% direct inclusion series are reported in the 2026 survey. Check the survey methodology before generalising beyond its sample.
- IEA: 485 TWh in 2025 and 950 TWh in 2030 are global data centre projections, including non-AI facilities. The AI-focused projection is separate. The water figure refers to identified capacity in water-stressed areas, not water consumption.
- The translation review selected 63 studies. The European Commission describes MOSAIC’s eight languages and retained ownership. Check wider claims about digital representation against the review.
- AP describes the royal photo withdrawal and its own verification guidance. Its newsroom standards provide an example of AI use, not proof of employment trends.

Remaining review includes causal claims about junior hiring, claims about comparative language performance, the changing capabilities of image detectors and any predictions about future resource demand. No employment trend or per-query carbon footprint is established by the sources in the register. The editor should add direct evidence where needed or qualify the wording.

## Local checks

Run npm install and npm run build. Run python3 scripts/editor_audit.py for a local triage. Run python3 scripts/editorial_agent.py --preview for source-only headlines. With a configured key, run python3 scripts/editorial_agent.py and python3 scripts/editor_audit.py --ai. These calls use the Gemini API. Inspect changes before publishing.
