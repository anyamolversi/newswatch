import { ImageResponse } from "next/og";
import { reader } from "@/lib/reader";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = await reader.collections.stories.read(slug);
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, background: "#f4f0e6", color: "#171717" }}>
      <div style={{ display: "flex", color: "#2939d8", fontSize: 28, fontWeight: 700 }}>BYLINE/BYTE</div>
      <div style={{ display: "flex", fontSize: 62, fontWeight: 700, lineHeight: 1.05 }}>{story?.title ?? "Story not found"}</div>
      <div style={{ display: "flex", fontSize: 25 }}>{story?.category ?? "How AI is changing journalism"}</div>
    </div>, size
  );
}
