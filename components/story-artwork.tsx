import Image from "next/image";

const illustrations: Record<string, { file: string; alt: string }> = {
  "lost-in-translation-can-ai-save-the-worlds-smaller-languages": {
    file: "languages",
    alt: "Halftone collage of phonetic notes and a field recorder",
  },
  "the-environmental-cost-of-asking-ai-a-question": {
    file: "environment",
    alt: "Halftone collage of server racks and a water droplet",
  },
  "seeing-is-no-longer-believing-the-crisis-of-visual-evidence": {
    file: "evidence",
    alt: "Halftone collage of a photographic contact sheet under a magnifying glass",
  },
  "the-entry-level-journalist-is-becoming-an-endangered-species": {
    file: "journalism",
    alt: "Halftone collage of a reporter’s notebook, microphone and newspaper",
  },
  "the-university-assignment-is-no-longer-what-it-used-to-be": {
    file: "university",
    alt: "Halftone collage of an essay notebook and laptop",
  },
};

export function StoryArtwork({ slug, hero = false }: { slug?: string; hero?: boolean }) {
  const photo = illustrations[slug ?? ""] ?? illustrations["lost-in-translation-can-ai-save-the-worlds-smaller-languages"];
  return (
    <figure className={`article-photo${hero ? " article-photo--hero" : ""}`}>
      <Image
        src={`/${photo.file}-collage.jpg`}
        alt={hero ? photo.alt : ""}
        fill
        priority={hero}
        sizes={hero ? "(max-width: 1600px) 84vw, 1344px" : "(max-width: 720px) 100vw, 33vw"}
      />
      {hero && <figcaption>AI-generated illustration</figcaption>}
    </figure>
  );
}
