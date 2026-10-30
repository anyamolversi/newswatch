# Byline/Byte — process notes

## Project brief

Build the first version of a vertical editorial website about how AI is changing journalism and newsrooms. The agreed publication name is **Byline/Byte**; the tagline is **How AI is changing journalism.** The shared brand board sets the visual direction: bold editorial typography, ultramarine, warm ivory, orange accents and graphic collage elements.

## What went right

- We moved from a broad subject to a clear beat: AI in newsrooms, newsroom practice, public trust and accountability.
- The site has a distinctive masthead and a clear tagline, so the name can be expressive while the subject stays easy to understand.
- The homepage, story pages and Keystatic collection use one shared visual system.
- Starter stories link directly to Reuters Institute research or AP newsroom standards instead of using invented example reporting.
- Keystatic content is stored as editable `.mdoc` files in the repository, so each story has its own headline, summary, section, date, source and body.

## What went wrong / what is still incomplete

- My first name suggestions used the wordplay “Byline/Byte” without explaining it. That was confusing. We clarified the project with “AI in the Newsroom,” then adopted **Byline/Byte** as the brand name from the shared board and kept the subject clear in the tagline.
- Node.js and npm are not installed in this workspace. I could create the project files, but I could not start the site or confirm its rendered appearance here. Install Node.js 20.9 or newer, then run `npm install` and `npm run dev` to preview it; run `npm run build` before presenting or deploying.
- This workspace folder is not a Git repository, so the new files are currently local only. They have not been committed to GitHub or deployed to Vercel yet.
- The Keystatic admin is configured for local editing during development and GitHub editing in production. Production editing still needs a Keystatic GitHub App and its generated environment variables in Vercel.
- This is a first version, not a fully reported publication. The starter articles are source-based briefs; add original reporting, a fuller About page and more stories as the project develops.

## Prompts / briefs used

### Brand-board brief from the design process

> Create a polished, stylish brand board as one landscape image for an independent journalism project about how AI is changing newsrooms. Use https://kajus.framer.website/ as inspiration for oversized typography, vivid blue, cropped imagery, orange accents and confident editorial composition, but make an original identity. Use warm ivory, ultramarine, orange and pale mint; combine Space Grotesk, DM Sans and Newsreader; keep the result human, editorial and readable. Avoid robots, glowing brains, circuit-board clichés and existing app branding.

The early working title in that prompt was “AI in the Newsroom.” The final brand name became **Byline/Byte** after we reviewed the shared board.

### Website brief

> Build the initial responsive website for Byline/Byte, a vertical news publication about AI and journalism. Use the approved brand board as visual direction: bold editorial type, ultramarine, warm ivory, orange details and layered graphic artwork. Keep the design original, readable and mobile-friendly. Create a striking homepage, individual story pages with links to original sources, and a Keystatic editor for stories. Use credible source-based starter content. Preserve the existing Python newsletter files. Record the process, key files, what worked, what went wrong and the prompts used.

## Key files

- `app/page.tsx` — the homepage and latest story cards.
- `app/stories/[slug]/page.tsx` — source-linked story pages.
- `app/globals.css` — visual system and responsive layouts.
- `components/story-artwork.tsx` — original CSS collage graphics.
- `keystatic.config.ts` and `app/keystatic/` — Keystatic configuration and admin routes.
- `content/stories/*.mdoc` — editable, source-linked starter stories.
- `package.json` — Next.js, React and Keystatic dependencies.
- `README.md` — local setup and deployment notes.
