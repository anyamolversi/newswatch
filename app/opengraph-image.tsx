import { ImageResponse } from "next/og";

export const alt = "Byline/Byte, independent stories on AI and journalism";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", background: "#2939d8", color: "#f4f0e6", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64 }}>
      <div style={{ display: "flex", fontSize: 28, fontWeight: 700 }}>BYLINE/BYTE</div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 84, fontWeight: 700, lineHeight: 1 }}>
        <span>WHO GETS TO EDIT</span><span style={{ color: "#f26a3d" }}>THE AI?</span>
      </div>
      <div style={{ display: "flex", fontSize: 26 }}>How AI is changing journalism</div>
    </div>, size
  );
}
