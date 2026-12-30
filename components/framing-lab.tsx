"use client";

import { useEffect, useMemo, useState } from "react";

const rounds = [
  {
    topic: "Students and AI",
    source: "HEPI and Kortext, Student Generative AI Survey 2026",
    url: "https://www.hepi.ac.uk/reports/student-generative-ai-survey-2026/",
    evidence: "In a survey of 1,054 full-time UK undergraduates, 94% said they used generative AI to help with assessed work. 12% said they included AI-generated text directly in assessed work.",
    versions: [
      { title: "Almost all students use AI to help with assessed work", lead: "A UK undergraduate survey found that 94% used generative AI to help with assessed work.", frame: "Conventional news", emphasis: "94% used AI for assessed work", omitted: "The smaller figure for direct inclusion is absent." },
      { title: "AI helped with assessed work, most students say", lead: "Survey results: 94% used generative AI to help with assessed work and 12% included generated text directly.", frame: "AI summary", emphasis: "A compact account of both figures", omitted: "The sample size and full-time status are left out." },
      { title: "The assignment has a new study partner", lead: "For 94% of surveyed UK undergraduates, generative AI helped with assessed work. Only 12% reported putting generated text directly into it.", frame: "Social post", emphasis: "AI as a study partner", omitted: "The sample size and full-time status are left out." },
      { title: "12% put AI-generated text straight into assessed work", lead: "The HEPI survey found 12% of respondents included generated text directly in assessed work, while 94% used AI to help in some way.", frame: "Attention-led headline", emphasis: "12% directly included generated text", omitted: "The sample size and full-time status are left out." }
    ]
  },
  {
    topic: "The energy behind AI",
    source: "International Energy Agency, Key Questions on Energy and AI",
    url: "https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary",
    evidence: "The IEA projects that global data-centre electricity consumption will rise from 485 TWh in 2025 to 950 TWh in 2030. These figures cover all data centres, including those unrelated to AI.",
    versions: [
      { title: "Data centres could use nearly twice as much electricity by 2030", lead: "The IEA projects consumption will rise from 485 TWh in 2025 to 950 TWh in 2030 across all data centres.", frame: "Conventional news", emphasis: "The projected rise by 2030", omitted: "The headline omits the starting and ending figures." },
      { title: "IEA projects 950 TWh for data centres in 2030", lead: "The projection is up from 485 TWh in 2025 and covers global data-centre electricity use.", frame: "AI summary", emphasis: "The forecast and baseline together", omitted: "The summary leaves out why the forecast matters locally." },
      { title: "That cloud has a power bill", lead: "The IEA expects data centres to use 950 TWh of electricity in 2030, up from 485 TWh in 2025.", frame: "Social post", emphasis: "The metaphor of a power bill", omitted: "The lead leaves out that the figures include non-AI facilities." },
      { title: "950 TWh: the IEA’s 2030 data-centre forecast", lead: "The IEA projects 950 TWh of electricity use in 2030, nearly double the 2025 level of 485 TWh.", frame: "Attention-led headline", emphasis: "The large projected total", omitted: "The lead leaves out that the figures include non-AI facilities." }
    ]
  }
];

type Choice = { round: number; version: number };

const headlineEmphasis = [
  ["Almost all", "most students", "new study partner", "12%"],
  ["nearly twice", "950 TWh", "power bill", "950 TWh"]
];

const quickChoices = [
  { options: [0, 3], takeaway: "Same survey, different spotlight. One leads with widespread use, the other with direct inclusion. Both figures matter.", facts: "94% used AI for assessed work. 12% included generated text directly. The survey covered 1,054 full-time UK undergraduates." },
  { options: [0, 3], takeaway: "One headline leads with growth, the other with a big number. Both refer to a forecast for all data centres, including non-AI facilities.", facts: "The IEA projects 950 TWh in 2030, up from 485 TWh in 2025." }
];

function highlightHeadline(title: string, phrase: string) {
  const index = title.indexOf(phrase);
  if (index < 0) return title;
  return <>{title.slice(0, index)}<mark>{phrase}</mark>{title.slice(index + phrase.length)}</>;
}

function createReceipt(choices: Choice[]): string {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 1400;
    const ctx = canvas.getContext("2d");
    if (!ctx || choices.length !== rounds.length) return "";
    ctx.fillStyle = "#2939d8";
    ctx.fillRect(0, 0, 1200, 1400);
    ctx.fillStyle = "#f4f0e6";
    ctx.fillRect(75, 75, 1050, 1250);
    ctx.fillStyle = "#171717";
    ctx.font = "bold 30px sans-serif";
    ctx.fillText("BYLINE/BYTE", 125, 145);
    ctx.font = "bold 76px sans-serif";
    ctx.fillText("Your algorithm", 125, 250);
    ctx.fillText("has receipts.", 125, 335);
    ctx.fillStyle = "#f26a3d";
    ctx.fillRect(125, 370, 950, 8);
    choices.forEach((choice, i) => {
      const version = rounds[choice.round].versions[choice.version];
      const y = 450 + i * 365;
      ctx.fillStyle = "#2939d8";
      ctx.font = "bold 30px sans-serif";
      ctx.fillText(rounds[choice.round].topic.toUpperCase(), 125, y);
      ctx.fillStyle = "#171717";
      ctx.font = "bold 42px sans-serif";
      ctx.fillText(version.frame, 125, y + 60);
      ctx.font = "32px sans-serif";
      const words = ("Emphasis: " + version.emphasis).split(" ");
      let line = "", lineY = y + 120;
      words.forEach(word => {
        const test = line + word + " ";
        if (ctx.measureText(test).width > 940 && line) {
          ctx.fillText(line, 125, lineY);
          line = word + " ";
          lineY += 42;
        } else line = test;
      });
      ctx.fillText(line, 125, lineY);
    });
    ctx.fillStyle = "#171717";
    ctx.font = "italic 30px serif";
    ctx.fillText("A headline is a choice. So is clicking it.", 125, 1250);
    return canvas.toDataURL("image/png");
}

function parseChoices(hash: string): Choice[] {
  const match = /^#framing-result=([0-3]),([0-3])$/.exec(hash);
  return match ? [{ round: 0, version: Number(match[1]) }, { round: 1, version: Number(match[2]) }] : [];
}

export function FramingLab() {
  const [choices, setChoices] = useState<Choice[]>([]);
  const [round, setRound] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [notice, setNotice] = useState("");
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    setCanShare(typeof navigator.share === "function");
    const restore = () => {
    const saved = parseChoices(window.location.hash);
      if (saved.length) {
        setChoices(saved);
        setRound(1);
        setRevealed(true);
      }
    };
    restore();
    window.addEventListener("hashchange", restore);
    return () => window.removeEventListener("hashchange", restore);
  }, []);

  const current = rounds[round];
  const chosen = choices.find(c => c.round === round);
  const complete = choices.length === rounds.length;
  const receiptImage = useMemo(() => complete && typeof document !== "undefined" ? createReceipt(choices) : "", [choices, complete]);
  function choose(version: number) {
    setChoices(previous => [...previous.filter(c => c.round !== round), { round, version }].sort((a, b) => a.round - b.round));
    setRevealed(true);
    setNotice("");
    requestAnimationFrame(() => document.getElementById("lab-evidence")?.focus());
  }
  function next() {
    setRound(1);
    setRevealed(false);
    setNotice("");
    requestAnimationFrame(() => document.getElementById("lab-round")?.focus());
  }
  function reset() {
    setChoices([]);
    setRound(0);
    setRevealed(false);
    setNotice("");
    if (window.location.hash.startsWith("#framing-result=")) window.history.replaceState(null, "", window.location.pathname + window.location.search + "#framing");
  }
  async function share(native: boolean) {
    const url = new URL(window.location.href);
    url.hash = "framing-result=" + choices.map(c => c.version).join(",");
    try {
      if (native && navigator.share) {
        await navigator.share({ title: "My Byline/Byte framing choices", text: "Which headlines would you click?", url: url.toString() });
      } else {
        await navigator.clipboard.writeText(url.toString());
        setNotice("Link copied.");
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setNotice("Copy this link from the field below.");
    }
  }
  const pickedFrames = choices.map(c => rounds[c.round].versions[c.version].frame);
  const resultUrl = complete ? (typeof window !== "undefined" ? window.location.origin + "/#framing-result=" + choices.map(c => c.version).join(",") : "") : "";

  return (
    <section className="framing-lab" id="framing" aria-labelledby="framing-title">
      <div className="framing-lab__inner">
        <p className="lab-kicker">The editorial experiment</p>
        <h2 id="framing-title">Same facts.<br /><em>Different story.</em></h2>
        <p className="lab-intro">Which headline would you click?</p>
        <p className="lab-explainer">Pick one of two headlines. See what each leaves out. Two quick rounds, using AI-written examples.</p>
        <div className="lab-stage">
          <div className="lab-stage__top"><strong id="lab-round" tabIndex={-1}>{current.topic}</strong><span>Round {round + 1} of {rounds.length}</span></div>
          <div className="quick-headlines" aria-label="Headline choices">
            {quickChoices[round].options.map((index, position) => {
              const version = current.versions[index];
              return <article className={"quick-headline" + (revealed && chosen?.version === index ? " quick-headline--chosen" : "")} key={index}>
                <span className="quick-headline__letter">{position === 0 ? "A" : "B"}</span>
                <h3>{revealed ? highlightHeadline(version.title, headlineEmphasis[round][index]) : version.title}</h3>
                {revealed ? <p>{chosen?.version === index ? "Your pick" : "The other angle"}</p> : <button type="button" onClick={() => choose(index)}>Pick {position === 0 ? "A" : "B"} <span aria-hidden="true">↗</span></button>}
              </article>;
            })}
          </div>
          {revealed && (
            <div className="lab-evidence" id="lab-evidence" tabIndex={-1}>
              <h3>Same facts, different focus.</h3>
              <p>{quickChoices[round].takeaway}</p>
              <p><strong>The facts</strong> · {quickChoices[round].facts}</p>
              <a href={current.url} target="_blank" rel="noreferrer">Read the source ↗</a>
              {round === 0 && <button type="button" onClick={next}>Next round <span aria-hidden="true">→</span></button>}
            </div>
          )}
        </div>
        {complete && revealed && (
          <div className="lab-result">
            <h3>Your algorithm has receipts.</h3>
            <div className="receipt-lines">
              {choices.map((choice, i) => (
                <div key={choice.round}>
                  <span>{rounds[choice.round].topic}</span>
                  <strong>{pickedFrames[i]}</strong>
                  <p>Emphasis: {rounds[choice.round].versions[choice.version].emphasis}.</p>
                </div>
              ))}
            </div>
            <p>A headline is a choice. So is clicking it.</p>
            <div className="lab-result__actions">
              {receiptImage && <a className="receipt-download" href={receiptImage} download="byline-byte-receipt.png">Download receipt ↓</a>}
              {canShare && <button type="button" onClick={() => share(true)}>Share result ↗</button>}
              <button type="button" onClick={() => share(false)}>Copy link</button>
              <button type="button" onClick={reset}>Start again</button>
            </div>
            {receiptImage && <details className="receipt-preview"><summary>Preview your receipt</summary><img src={receiptImage} alt="Your personalised Byline/Byte receipt" /></details>}
            {notice && <p role="status">{notice}</p>}
            {notice.startsWith("Copy this") && <input aria-label="Result link" readOnly value={resultUrl} onFocus={e => e.currentTarget.select()} />}
          </div>
        )}
      </div>
    </section>
  );
}
