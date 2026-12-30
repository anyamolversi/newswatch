const quotes: Record<string, string> = {
  "the-entry-level-journalist-is-becoming-an-endangered-species": "After all, today's inexperienced reporter is tomorrow's investigative journalist.",
  "seeing-is-no-longer-believing-the-crisis-of-visual-evidence": "A photograph used to be worth a thousand words. Now, it might be worth a thousand questions.",
  "the-environmental-cost-of-asking-ai-a-question": "However, efficiency does not automatically mean lower overall consumption.",
  "lost-in-translation-can-ai-save-the-worlds-smaller-languages": "And translation is not simply about replacing one word with another.",
  "the-university-assignment-is-no-longer-what-it-used-to-be": "The difference is not necessarily the tool itself."
};

export function StoryQuote({ slug }: { slug: string }) {
  const quote = quotes[slug];
  return quote ? <blockquote className="story-pullquote"><p>{quote}</p><cite>From the story</cite></blockquote> : null;
}
