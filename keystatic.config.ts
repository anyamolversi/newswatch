import { collection, config, fields } from "@keystatic/core";

const storage =
  process.env.NODE_ENV === "production"
    ? {
        kind: "github" as const,
        repo: { owner: "anyamolversi", name: "newswatch" },
      }
    : { kind: "local" as const };

export default config({
  storage,
  collections: {
    stories: collection({
      label: "Stories",
      slugField: "title",
      path: "content/stories/*",
      format: { contentField: "content" },
      schema: {
        title: fields.slug({
          name: { label: "Headline" },
          slug: { label: "URL slug" },
        }),
        standfirst: fields.text({ label: "Standfirst", multiline: true }),
        category: fields.select({
          label: "Section",
          options: [
            { label: "Media & Technology", value: "Media & Technology" },
            { label: "Technology & Environment", value: "Technology & Environment" },
            { label: "Language, Culture & Technology", value: "Language, Culture & Technology" },
            { label: "Education & Society", value: "Education & Society" },
            { label: "Verification & Disinformation", value: "Verification & Disinformation" },
            { label: "People & trust", value: "People & trust" },
            { label: "Newsroom practice", value: "Newsroom practice" },
            { label: "Platforms & discovery", value: "Platforms & discovery" },
            { label: "Accountability", value: "Accountability" },
          ],
          defaultValue: "Newsroom practice",
        }),
        publishedAt: fields.date({ label: "Publication date" }),
        readingTime: fields.text({ label: "Reading time (for example 5 min)" }),
        sourceName: fields.text({ label: "Original source name" }),
        sourceUrl: fields.url({ label: "Original source URL" }),
        artwork: fields.select({
          label: "Cover graphic",
          options: [
            { label: "Research report", value: "research" },
            { label: "Newsroom policy", value: "policy" },
            { label: "AI and discovery", value: "discovery" },
            { label: "Byline and verification", value: "byline" },
          ],
          defaultValue: "research",
        }),
        featured: fields.checkbox({
          label: "Feature this story on the homepage",
          defaultValue: false,
        }),
        content: fields.markdoc({ label: "Story" }),
      },
    }),
  },
});
