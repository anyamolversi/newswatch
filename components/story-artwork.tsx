import Image from "next/image";

const photographs: Record<string, { file: string; alt: string }> = {
  "lost-in-translation-can-ai-save-the-worlds-smaller-languages": {
    file: "languages",
    alt: "Phonetic notes and a field recorder on a sunlit desk",
  },
  "the-environmental-cost-of-asking-ai-a-question": {
    file: "environment",
    alt: "A long aisle of server racks in a data centre",
  },
  "seeing-is-no-longer-believing-the-crisis-of-visual-evidence": {
    file: "evidence",
    alt: "A photographic contact sheet examined through a glass prism",
  },
  "the-entry-level-journalist-is-becoming-an-endangered-species": {
    file: "journalism",
    alt: "A reporter taking notes at a newsroom desk",
  },
  "the-university-assignment-is-no-longer-what-it-used-to-be": {
    file: "university",
    alt: "A student working in a notebook beside a laptop in a library",
  },
};

export function StoryArtwork({ slug, hero = false }: { slug?: string; hero?: boolean }) {
  const photo = photographs[slug ?? ""] ?? photographs["lost-in-translation-can-ai-save-the-worlds-smaller-languages"];
  return (
    <figure className={`article-photo${hero ? " article-photo--hero" : ""}`}>
      <Image
        src={`/${photo.file}.jpg`}
        alt={hero ? photo.alt : ""}
        fill
        priority={hero}
        sizes={hero ? "(max-width: 720px) 100vw, 45vw" : "(max-width: 720px) 100vw, 33vw"}
      />
      {hero && <figcaption>AI-generated illustration</figcaption>}
    </figure>
  );
}
