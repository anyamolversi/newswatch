type ArtworkVariant = "research" | "policy" | "discovery" | "byline";

const captions: Record<ArtworkVariant, string> = {
  research: "THE HUMAN QUESTION",
  policy: "EDITORIAL RULES",
  discovery: "WHO GETS THE STORY?",
  byline: "VERIFY THE BYLINE",
};

export function StoryArtwork({
  variant = "research",
  hero = false,
}: {
  variant?: string;
  hero?: boolean;
}) {
  const safeVariant = (variant in captions ? variant : "research") as ArtworkVariant;

  return (
    <div
      className={`story-art story-art--${safeVariant}${hero ? " story-art--hero" : ""}`}
      aria-hidden="true"
    >
      <span className="art-index">BB / 0{Object.keys(captions).indexOf(safeVariant) + 1}</span>
      <div className="art-paper">
        <div className="art-paper-top">
          <span>BYLINE / BYTE</span>
          <span>FIELD NOTES</span>
        </div>
        <div className="art-paper-title">{captions[safeVariant]}</div>
        <div className="art-copy-lines">
          <i />
          <i />
          <i />
        </div>
        <div className="art-mini-chart">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="art-window">
        <div className="art-window-bar"><i /><i /><i /><span>EDITORIAL DESK</span></div>
        <div className="art-window-body">
          <span className="art-cursor" />
          <span className="art-highlight">human judgement</span>
          <span className="art-window-line" />
          <span className="art-window-line art-window-line--short" />
        </div>
      </div>
      <div className="art-stamp">HUMAN<br />IN THE LOOP</div>
      <span className="art-orbit art-orbit--one" />
      <span className="art-orbit art-orbit--two" />
    </div>
  );
}
