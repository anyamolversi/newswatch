# Byline/Byte

An initial vertical news website about artificial intelligence and journalism. The public site is built with Next.js; story drafts are managed through Keystatic and stored as Markdown files in `content/stories/`.

## Run locally

Install Node.js 20.9 or newer, then from the project root run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000` for the site and `http://localhost:3000/keystatic` to edit stories. In local development, Keystatic writes changes to the project files.

## GitHub, Keystatic and Vercel

The production Keystatic config targets `anyamolversi/newswatch` in GitHub mode. After deploying to Vercel, visit `/keystatic` and follow Keystatic’s GitHub App setup. Add the generated `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, and `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` values to Vercel’s environment variables. Never commit the real values; `.env.example` only lists their names.

Vercel can detect the Next.js app from `package.json`. The existing Python newsletter files and GitHub Actions workflow are still in the repository.

## Editorial approach

The starter stories are short source-based briefs. Each page links to its original research or newsroom policy. Expand them with original reporting before presenting them as a finished publication.

See [`PROCESS.md`](./PROCESS.md) for the design brief, prompts, key files and current limitations.
