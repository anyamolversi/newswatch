import Link from "next/link";
import report from "@/content/editorial/audit.json";
import { reader } from "@/lib/reader";

export const metadata = { title: "Editor’s Desk | Byline/Byte" };
export default async function EditorsDesk() {
  const stories = await reader.collections.stories.all();
  const sources: Record<string, { name: string; url: string; evidence: string }> = report.sources;
  return <main className="desk-page">
    <Link className="desk-back" href="/">← Byline/Byte</Link>
    <p className="desk-kicker">Verification workspace</p>
    <h1>Editor’s <em>Desk.</em></h1>
    <p className="desk-intro">A transparent look at the claims behind the stories. Open a file to compare its sentences with possible sources.</p>
    <div className="desk-status"><strong>{report.mode}</strong><span>Generated {new Date(report.generated).toISOString().slice(0, 10)} · Review required</span></div>
    <p className="desk-note">A source suggestion is not proof. This first-pass audit includes interpretation and questions alongside factual statements. Check the original context before publication.</p>
    {stories.map(({ slug, entry }) => <details className="audit-story" key={slug}>
      <summary>{entry.title} <span>↘</span></summary>
      <Link href={`/stories/${slug}`}>Read the story ↗</Link>
      {report.claims.filter(c => c.story === slug).map(c => <div className="audit-claim" key={c.id}>
        <p>{c.claim}</p>
        <p className="desk-kicker">{c.status.replaceAll("-", " ")}</p>
        <div className="audit-sources">{c.candidateSources.map(id => sources[id] && <a key={id} href={sources[id].url} target="_blank" rel="noreferrer" title={sources[id].evidence}>{sources[id].name} ↗</a>)}</div>
      </div>)}
    </details>)}
    <p className="desk-note">The scheduled audit can use Gemini to suggest matches. All decisions remain provisional. Sources and claim records are maintained in the repository.</p>
    <Link className="desk-back" href="/newsroom">Visit the monitoring desk →</Link>
  </main>;
}
