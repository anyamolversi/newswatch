import Link from "next/link";
import cache from "@/content/editorial/newsroom.json";

export const metadata = { title: "On the Editor’s Desk | Byline/Byte" };
const date = (value: string) => new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(value));

export default function Newsroom() {
  return <main className="desk-page">
    <Link className="desk-back" href="/">← Byline/Byte</Link>
    <p className="desk-kicker">Editorial monitoring</p>
    <h1>On the <em>Editor’s Desk.</em></h1>
    <p className="desk-intro">A source-linked watch on AI and journalism. The desk flags leads for an editor to investigate.</p>
    <div className="desk-status"><strong>{cache.mode === "ai-briefing" ? "AI-assisted briefings · human review required" : "Source preview · AI briefing pending"}</strong><span>Last refresh {date(cache.refreshed)} (UTC)</span></div>
    <div className="desk-stories">
      {cache.stories.map((story, i) => <article key={story.url}>
        <p className="desk-kicker">{story.source} · {date(story.published)}</p>
        <h2><a href={story.url} target="_blank" rel="noreferrer">{story.title} ↗</a></h2>
        {"summary" in story && <p>{String(story.summary)}</p>}
        {"why" in story && <p><strong>Why it matters</strong> {String(story.why)}</p>}
        {"topic" in story && "priority" in story && <p className="desk-kicker">{String(story.topic)} · Priority {String(story.priority)}/5</p>}
        <span className="desk-index" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
      </article>)}
    </div>
    <p className="desk-note">Headlines belong to their original publishers. Briefings, when available, are machine-generated and require editorial review. The cached desk refreshes through GitHub Actions.</p>
    <Link className="desk-back" href="/editors-desk">Visit the verification desk →</Link>
  </main>;
}
