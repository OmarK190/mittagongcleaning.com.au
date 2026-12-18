import { ImageResponse } from "next/og";
import { SITE } from "@/config/site";

export const alt = `${SITE.brand} — Mittagong and Southern Highlands cleaners`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#142e26",
          color: "#f3efe6",
          padding: 72,
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, textTransform: "uppercase", color: "#c4a574" }}>
          Mittagong NSW 2575
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 72, lineHeight: 1.05 }}>Mittagong Cleaning</div>
          <div style={{ fontSize: 32, color: "#e7eee8", maxWidth: 900 }}>
            Published prices. Vetted cleaners. Quote within 2 hours.
          </div>
        </div>
        <div style={{ fontSize: 24 }}>{`${SITE.phoneDisplay} · ${SITE.url.replace("https://", "")}`}</div>
      </div>
    ),
    size,
  );
}
