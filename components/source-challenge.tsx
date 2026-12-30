"use client";

import { useState } from "react";
import challenges from "@/content/editorial/source-challenges.json";
import sourceRegistry from "@/content/editorial/check-sources.json";

const sources: Record<string, { name: string; url: string }> = sourceRegistry;
type Decision = "Publish" | "Investigate" | "Reject";
type Analysis = { verdict: string; explanation: string; evidence: string; missing: string; source: string };

function Marked({ text, mark }: { text: string; mark: string }) {
  const index = text.indexOf(mark);
  if (index < 0) return <>{text}</>;
  return <>{text.slice(0, index)}<mark>{mark}</mark>{text.slice(index + mark.length)}</>;
}

export function SourceChallenge() {
  const [index, setIndex] = useState(0);
  const [decision, setDecision] = useState<Decision | null>(null);
  const [available, setAvailable] = useState(false);
  const [checked, setChecked] = useState(false);
  const [claim, setClaim] = useState("");
  const [source, setSource] = useState("hepi");
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [own, setOwn] = useState(false);
  const item = challenges[index];
  const ref = sources[item.sourceId];

  async function checkAvailability() {
    if (checked) return;
    try {
      const response = await fetch("/api/source-check");
      const data = await response.json();
      setAvailable(data.available === true);
    } catch { setAvailable(false); }
    setChecked(true);
  }
  async function investigate(event: React.FormEvent) {
    event.preventDefault();
    if (!claim.trim()) return;
    setBusy(true); setError(""); setAnalysis(null);
    try {
      const response = await fetch("/api/source-check", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ claim: claim.trim(), source })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "The source could not be checked.");
      setAnalysis(result);
    } catch (e) { setError(e instanceof Error ? e.message : "The source could not be checked."); }
    finally { setBusy(false); }
  }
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
    <section className="source-own">
      <details onToggle={e => { if (e.currentTarget.open) { setOwn(true); void checkAvailability(); } }}>
        <summary>Investigate your own claim <span aria-hidden="true">＋</span></summary>
        {own && !checked && <p>Checking availability…</p>}
        {checked && !available && <p>Live source analysis is currently unavailable. The prepared challenges above remain open.</p>}
        {available && <form onSubmit={investigate}>
          <p>Choose a published source and enter a public factual claim about it. Your claim and relevant source passages are sent to Gemini for analysis.</p>
          <label htmlFor="public-claim">Public factual claim</label>
          <textarea id="public-claim" required maxLength={350} value={claim} onChange={e => setClaim(e.target.value)} />
          <label htmlFor="claim-source">Source to check</label>
          <select id="claim-source" value={source} onChange={e => setSource(e.target.value)}>
            {Object.entries(sources).map(([id, s]) => <option value={id} key={id}>{s.name}</option>)}
          </select>
          <button disabled={busy || !claim.trim()}>{busy ? "Checking source…" : "Check the evidence →"}</button>
          {error && <p role="alert">{error}</p>}
          {analysis && <div className="source-evidence" role="status">
            <strong>{analysis.verdict}</strong><p>{analysis.explanation}</p>
            {analysis.evidence && <blockquote>{analysis.evidence}</blockquote>}
            {analysis.missing && <p><strong>Evidence missing</strong> {analysis.missing}</p>}
            <a href={analysis.source} target="_blank" rel="noreferrer">Open source ↗</a>
          </div>}
        </form>}
      </details>
    </section>
    <p className="source-method">These AI-drafted claims are deliberately inaccurate. Source excerpts are short quotations. The accompanying summaries are paraphrases.</p>
  </main>;
}
