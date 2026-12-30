"use client";

import { useState } from "react";
import challenges from "@/content/editorial/source-challenges.json";
import sourceRegistry from "@/content/editorial/check-sources.json";

const sources: Record<string, { name: string; url: string }> = sourceRegistry;
type Decision = "Publish" | "Investigate" | "Reject";

function Marked({ text, mark }: { text: string; mark: string }) {
  const index = text.indexOf(mark);
  if (index < 0) return <>{text}</>;
  return <>{text.slice(0, index)}<mark>{mark}</mark>{text.slice(index + mark.length)}</>;
}

export function SourceChallenge() {
  const [index, setIndex] = useState(0);
  const [decision, setDecision] = useState<Decision | null>(null);
  const item = challenges[index];
  const ref = sources[item.sourceId];

  function next() {
    setIndex(i => (i + 1) % challenges.length);
    setDecision(null);
    requestAnimationFrame(() => document.getElementById("challenge-claim")?.focus());
  }
  return <main className="source-feature">
    <a className="source-back" href="/">← Byline/Byte</a>
    <div className="source-heading">
      <p className="source-kicker">The editorial challenge</p>
      <h1>SOURCE: <em>Trust me, bro.</em></h1>
      <p>It sounds convincing. Would you put it in print?</p>
    </div>
    <section className="source-stage" aria-label="Editorial decision">
      <div className="source-stage__bar"><span>AI-drafted example · deliberately inaccurate</span><span>{String(index + 1).padStart(2, "0")} / {String(challenges.length).padStart(2, "0")}</span></div>
      <h2 id="challenge-claim" tabIndex={-1}>{decision ? <Marked text={item.claim} mark={item.claimMark} /> : item.claim}</h2>
      {!decision ? <>
        <p className="source-question">You’re the editor. What’s your call?</p>
        <div className="source-actions">
          {(["Publish", "Investigate", "Reject"] as Decision[]).map(d => <button key={d} onClick={() => setDecision(d)}>{d === "Investigate" ? "Investigate further" : d} <span aria-hidden="true">↗</span></button>)}
        </div>
      </> : <div className="source-reveal" role="status">
        <p className="source-kicker">Evidence revealed · {item.issue}</p>
        <p className="source-decision">{decision === "Publish" ? "You chose to publish. The source gives us reason to hold the headline." : decision === "Reject" ? "You rejected the claim. The source shows what needs correcting." : "You held the claim for a check. Here is what the source supports."}</p>
        <div className="source-evidence">
          <p className="source-excerpt-label">From the original source</p>
          <blockquote>“{item.excerpt}”</blockquote>
          <p><Marked text={item.evidence} mark={item.evidenceMark} /></p>
          <a href={ref.url} target="_blank" rel="noreferrer">Read {ref.name} ↗</a>
        </div>
        <p>{item.difference}</p>
        <div className="source-correction"><span>Corrected headline</span><strong>{item.corrected}</strong></div>
        <button className="source-next" onClick={next}>Next scenario →</button>
      </div>}
    </section>
    <p className="source-method">These AI-drafted claims are deliberately inaccurate. Source excerpts are short quotations. The accompanying summaries are paraphrases.</p>
  </main>;
}
