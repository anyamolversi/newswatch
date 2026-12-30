"use client";

import { useEffect, useMemo, useState } from "react";

type Headline = { title: string; highlight: string; insight: string };
type Round = { topic: string; url: string; facts: string; lesson: string; headlines: [Headline, Headline] };

const rounds: Round[] = [
  {
    topic: "Students and AI",
    url: "https://www.hepi.ac.uk/reports/student-generative-ai-survey-2026/",
    facts: "Of 1,054 full-time UK undergraduates surveyed, 94% used AI for assessed work and 12% included generated text directly.",
    lesson: "A headline can make a broad trend or a smaller behaviour feel like the main story.",
    headlines: [
      { title: "94% used AI to help with assessed work", highlight: "94%", insight: "You saw the scale of AI use first. The figure for direct inclusion was 12%." },
      { title: "12% included AI-generated text in assessed work", highlight: "12%", insight: "You saw direct inclusion first. The broader figure for AI assistance was 94%." }
    ]
  },
  {
    topic: "The energy behind AI",
    url: "https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary",
    facts: "The IEA projects global data-centre electricity use will rise from 485 TWh in 2025 to 950 TWh in 2030. This includes non-AI facilities.",
    lesson: "Growth and scale tell different parts of a forecast. The scope matters too.",
    headlines: [
      { title: "Data centres could nearly double electricity use by 2030", highlight: "nearly double", insight: "You saw the projected growth first. The forecast covers all data centres, including non-AI ones." },
      { title: "IEA projects 950 TWh for data centres in 2030", highlight: "950 TWh", insight: "You saw the projected total first. The 2025 baseline was 485 TWh across all data centres." }
    ]
  },
  {
    topic: "A photo in the news",
    url: "https://apnews.com/article/482fda64281b4a63ccf30364d96b2622",
    facts: "AP withdrew a palace-issued family photo in 2024 after finding it had been digitally altered. AP did not say the scene was fabricated.",
    lesson: "Words such as ‘altered’ and ‘withdrawn’ direct attention to different parts of a verification decision.",
    headlines: [
      { title: "AP withdraws royal family photo over editing concerns", highlight: "withdraws", insight: "You saw the newsroom’s decision first. AP withdrew the image because the edits fell outside its standards." },
      { title: "Digital edits put royal family photo under scrutiny", highlight: "Digital edits", insight: "You saw the reason for scrutiny first. AP withdrew the photo, without claiming the scene was fabricated." }
    ]
  }
];

const annotations = [
  [
    ["Broad use", "94% describes assistance, not direct copying.", "The figure comes from a UK undergraduate survey."],
    ["Direct inclusion", "12% directly included generated text. The wider assistance figure was 94%.", "The headline describes respondents, not all students."]
  ],
  [
    ["Growth", "Nearly double describes a projection for all data centres.", "The outcome depends on the IEA’s assumptions."],
    ["Scale", "950 TWh is the projected 2030 total, including non-AI facilities.", "The word ‘projects’ makes uncertainty visible."]
  ],
  [
    ["Editorial decision", "‘Withdraws’ foregrounds the newsroom’s action.", "The source reports concerns about editing, not a fabricated scene."],
    ["Scrutiny", "‘Digital edits’ foregrounds the reason for concern.", "The source also records the withdrawal."]
  ]
];

type Pick = 0 | 1;
function readResult(hash: string): Pick[] {
  const match = /^#framing-result=v2-([01]),([01]),([01])$/.exec(hash);
  return match ? match.slice(1).map(Number) as Pick[] : [];
}
function Highlight({ headline }: { headline: Headline }) {
  const i = headline.title.indexOf(headline.highlight);
  if (i < 0) return <>{headline.title}</>;
  return <>{headline.title.slice(0, i)}<mark>{headline.highlight}</mark>{headline.title.slice(i + headline.highlight.length)}</>;
}
function makeReceipt(picks: Pick[]): string {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 1400;
  const ctx = canvas.getContext("2d");
  if (!ctx || picks.length !== rounds.length) return "";
  ctx.fillStyle = "#2939d8";
  ctx.fillRect(0, 0, 1200, 1400);
  ctx.fillStyle = "#f4f0e6";
  ctx.fillRect(65, 65, 1070, 1270);
  ctx.fillStyle = "#171717";
  ctx.font = "bold 30px sans-serif";
  ctx.fillText("BYLINE/BYTE", 115, 135);
  ctx.font = "bold 64px sans-serif";
  ctx.fillText("YOUR ALGORITHM", 115, 205);
  ctx.fillText("HAS RECEIPTS.", 115, 265);
  ctx.fillStyle = "#f26a3d";
  ctx.fillRect(115, 285, 970, 8);
  picks.forEach((pick, i) => {
    const y = 350 + i * 295;
    ctx.fillStyle = "#2939d8";
    ctx.font = "bold 30px sans-serif";
    ctx.fillText(rounds[i].topic.toUpperCase(), 115, y);
    ctx.fillStyle = "#171717";
    ctx.font = "bold 40px sans-serif";
    let line = "", lineY = y + 60;
    for (const word of rounds[i].headlines[pick].title.split(" ")) {
      if (line && ctx.measureText(line + word).width > 960) {
        ctx.fillText(line, 115, lineY);
        line = "";
        lineY += 48;
      }
      line += word + " ";
    }
    ctx.fillText(line, 115, lineY);
  });
  ctx.font = "italic 30px serif";
  ctx.fillText("Every headline puts something first.", 115, 1260);
  return canvas.toDataURL("image/png");
}

export function FramingLab() {
  const [picks, setPicks] = useState<Pick[]>([]);
  const [round, setRound] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [notice, setNotice] = useState("");
  const [reversed, setReversed] = useState<boolean[]>([false, false, false]);
  const [liveAvailable, setLiveAvailable] = useState(false);
  const [live, setLive] = useState<{ headlines: string[]; source: string } | null>(null);
  const [liveBusy, setLiveBusy] = useState(false);
  const [liveError, setLiveError] = useState("");
  function shuffle() {
    setReversed(rounds.map(() => {
      const coin = new Uint32Array(1);
      crypto.getRandomValues(coin);
      return coin[0] % 2 === 1;
    }));
  }
  useEffect(() => {
    shuffle();
    fetch("/api/angles").then(r => r.json()).then(data => setLiveAvailable(data.available === true)).catch(() => {});
  }, []);
  async function generateAngles() {
    setLiveBusy(true);
    setLiveError("");
    try {
      const response = await fetch("/api/angles", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ round }) });
      if (!response.ok) throw new Error();
      const data = await response.json();
      setLive(data);
    } catch {
      setLiveError("Live AI is unavailable. The prepared headlines still work.");
    } finally { setLiveBusy(false); }
  }
  useEffect(() => {
    const restore = () => {
      const saved = readResult(window.location.hash);
      if (saved.length) {
        setPicks(saved);
        setRound(rounds.length - 1);
        setRevealed(true);
      }
    };
    restore();
    window.addEventListener("hashchange", restore);
    return () => window.removeEventListener("hashchange", restore);
  }, []);
  const complete = picks.length === rounds.length && revealed;
  const receipt = useMemo(() => complete && typeof document !== "undefined" ? makeReceipt(picks) : "", [complete, picks]);
  function choose(pick: Pick) {
    setPicks(previous => [...previous.slice(0, round), pick]);
    setRevealed(true);
    setNotice("");
    requestAnimationFrame(() => document.getElementById("lab-evidence")?.focus());
  }
  function next() {
    setLive(null);
    setLiveError("");
    setRound(previous => Math.min(previous + 1, rounds.length - 1));
    setRevealed(false);
    requestAnimationFrame(() => document.getElementById("lab-round")?.focus());
  }
  function reset() {
    shuffle();
    setLive(null);
    setLiveError("");
    setPicks([]);
    setRound(0);
    setRevealed(false);
    setNotice("");
    if (window.location.hash.startsWith("#framing-result=")) window.history.replaceState(null, "", window.location.pathname + window.location.search + "#framing");
    requestAnimationFrame(() => document.getElementById("lab-round")?.focus());
  }
  const resultUrl = complete && typeof window !== "undefined" ? `${window.location.origin}/#framing-result=v2-${picks.join(",")}` : "";
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(resultUrl);
      setNotice("Link copied.");
    } catch {
      setNotice("Copy the link below.");
    }
  }
  const current = rounds[round];
  return (
    <section className="framing-lab" id="framing" aria-labelledby="framing-title">
      <div className="framing-lab__inner">
        <p className="lab-kicker">The editorial experiment</p>
        <h2 id="framing-title">Same facts.<br /><em>Different story.</em></h2>
        <p className="lab-intro">Pick one of two headlines.</p>
        <p className="lab-explainer">Three quick rounds. Which would you click? Then see what the headline leaves out.</p>
        <div className="lab-stage">
          <div className="lab-stage__top"><strong id="lab-round" tabIndex={-1}>{current.topic}</strong><span>Round {round + 1} of {rounds.length}</span></div>
          <div className="quick-headlines" aria-label="Headline choices">
            {(reversed[round] ? [1, 0] : [0, 1]).map((index, position) => {
              const pick = index as Pick;
              const headline = current.headlines[pick];
              const letter = position === 0 ? "A" : "B";
              return <article className={"quick-headline" + (revealed && picks[round] === pick ? " quick-headline--chosen" : "")} key={headline.title}>
                <span className="quick-headline__letter">{letter}</span>
                <span className="quick-headline__label">Experimental headline</span>
                <h3>{revealed ? <Highlight headline={headline} /> : headline.title}</h3>
                {revealed ? <p>{picks[round] === pick ? "Your pick" : "Other headline"}</p> : <button type="button" onClick={() => choose(pick)}>Pick {letter} <span aria-hidden="true">↗</span></button>}
              </article>;
            })}
          </div>
          {revealed && <div className="lab-evidence" id="lab-evidence" tabIndex={-1}>
            <h3>What changed?</h3>
            <div className="lab-tags"><span>Focus · {annotations[round][picks[round] ?? 0][0]}</span></div>
            <p>{annotations[round][picks[round] ?? 0][1]}</p>
            <p><strong>Context</strong> · {annotations[round][picks[round] ?? 0][2]}</p>
            <p>{current.headlines[picks[round] ?? 0].insight}</p>
            <p><strong>The full picture</strong> · {current.facts}</p>
            <a href={current.url} target="_blank" rel="noreferrer">Read the source ↗</a>
            {round < rounds.length - 1 && <button type="button" onClick={next}>Next round <span aria-hidden="true">→</span></button>}
          </div>}
          {liveAvailable && !live && <button className="live-angle-button" type="button" disabled={liveBusy} onClick={generateAngles}>{liveBusy ? "Generating…" : "Try live AI angles"}</button>}
          {liveError && <p role="status">{liveError}</p>}
          {live && <div className="live-angles" role="status"><h3>Live AI selection</h3><p>Gemini selected from source-checked wording.</p><ul>{live.headlines.map(h => <li key={h}>{h}</li>)}</ul><a href={live.source} target="_blank" rel="noreferrer">Read the source ↗</a></div>}
        </div>
        {complete && <div className="lab-result">
          <h3>YOUR ALGORITHM HAS RECEIPTS.</h3>
          <p>Each headline put a different detail first. Here’s what yours emphasised.</p>
          <div className="receipt-lines">
            {picks.map((pick, i) => <div key={rounds[i].topic}>
              <span>{rounds[i].topic}</span>
              <strong>{rounds[i].headlines[pick].title}</strong>
              <p>{rounds[i].headlines[pick].insight}</p>
              <a href={rounds[i].url} target="_blank" rel="noreferrer">Source ↗</a>
            </div>)}
          </div>
          <p>Headlines guide attention. A/B tests compare responses across audiences, often using click-through rates. This exercise records your choices locally and does not measure real clicks or publish participation data. Responsible optimisation keeps the source and uncertainty in view.</p>
          <div className="lab-result__actions">
            {receipt && <a className="receipt-download" href={receipt} download="byline-byte-headline-choices.png">Download receipt ↓</a>}
            <button type="button" onClick={copyLink}>Copy link</button>
            <button type="button" onClick={reset}>Start again</button>
          </div>
          {receipt && <details className="receipt-preview"><summary>Preview your receipt</summary><img src={receipt} alt="Your personalised Byline/Byte headline choices" /></details>}
          {notice && <p role="status">{notice}</p>}
          {notice.startsWith("Copy the link") && <input aria-label="Result link" readOnly value={resultUrl} onFocus={e => e.currentTarget.select()} />}
        </div>}
      </div>
    </section>
  );
}
