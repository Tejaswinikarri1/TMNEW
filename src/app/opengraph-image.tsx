import { ImageResponse } from "next/og";

export const alt = "TM Digital. Digital Strategy. Business Growth.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#0a0a0a", color: "#d4af37" }}>
        <div style={{ fontSize: 28, letterSpacing: 6, textTransform: "uppercase", opacity: 0.7 }}>TM Digital</div>
        <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.05, marginTop: 24 }}>Digital strategy. Business growth.</div>
        <div style={{ fontSize: 34, marginTop: 36, color: "#c9c2ad" }}>Zambia · India</div>
      </div>
    ),
    size,
  );
}
