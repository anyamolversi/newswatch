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
    url: "https://apnews.com/article/ca91acf667c87c6c70a7838347d6d4fb",
    facts: "AP withdrew a palace-issued family photo in 2024 after finding it had been digitally altered. AP did not say the scene was fabricated.",
    lesson: "Words such as ‘altered’ and ‘withdrawn’ direct attention to different parts of a verification decision.",
    headlines: [
      { title: "AP withdraws royal family photo over editing concerns", highlight: "withdraws", insight: "You saw the newsroom’s decision first. AP withdrew the image because the edits fell outside its standards." },
      { title: "Digital edits put royal family photo under scrutiny", highlight: "Digital edits", insight: "You saw the reason for scrutiny first. AP withdrew the photo, without claiming the scene was fabricated." }
    ]
  }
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
  ctx.fillText("Your headline choices", 115, 225);
  ctx.fillStyle = "#f26a3d";
  ctx.fillRect(115, 255, 970, 8);
  picks.forEach((pick, i) => {
    const y = 325 + i * 295;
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
    setRound(previous => Math.min(previous + 1, rounds.length - 1));
    setRevealed(false);
    requestAnimationFrame(() => document.getElementById("lab-round")?.focus());
  }
  function reset() {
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
        <p className="lab-explainer">Three quick rounds. See how each headline changes the focus.</p>
        <div className="lab-stage">
          <div className="lab-stage__top"><strong id="lab-round" tabIndex={-1}>{current.topic}</strong><span>Round {round + 1} of {rounds.length}</span></div>
          <div className="quick-headlines" aria-label="Headline choices">
            {current.headlines.map((headline, index) => {
              const pick = index as Pick;
              return <article className={"quick-headline" + (revealed && picks[round] === pick ? " quick-headline--chosen" : "")} key={headline.title}>
                <span className="quick-headline__letter">{pick === 0 ? "A" : "B"}</span>
                <h3>{revealed ? <Highlight headline={headline} /> : headline.title}</h3>
                {revealed ? <p>{picks[round] === pick ? "Your pick" : "Other headline"}</p> : <button type="button" onClick={() => choose(pick)}>Pick {pick === 0 ? "A" : "B"} <span aria-hidden="true">↗</span></button>}
              </article>;
            })}
          </div>
          {revealed && <div className="lab-evidence" id="lab-evidence" tabIndex={-1}>
            <h3>What changed?</h3>
            <p>{current.headlines[picks[round] ?? 0].insight}</p>
            <p><strong>The full picture</strong> · {current.facts}</p>
            <a href={current.url} target="_blank" rel="noreferrer">Read the source ↗</a>
            {round < rounds.length - 1 && <button type="button" onClick={next}>Next round <span aria-hidden="true">→</span></button>}
          </div>}
        </div>
        {complete && <div className="lab-result">
          <h3>What your choices put first</h3>
          <p>Each headline put a different detail first. Here’s what yours emphasised.</p>
          <div className="receipt-lines">
            {picks.map((pick, i) => <div key={rounds[i].topic}>
              <span>{rounds[i].topic}</span>
              <strong>{rounds[i].headlines[pick].title}</strong>
              <p>{rounds[i].headlines[pick].insight}</p>
              <a href={rounds[i].url} target="_blank" rel="noreferrer">Source ↗</a>
            </div>)}
          </div>
          <p>Headlines guide attention. Before sharing, check the full source for context.</p>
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
