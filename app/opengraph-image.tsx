import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = "Kenji Ratanaputra, Data Scientist & AI/ML Engineer Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FBF8F2",
          color: "#1E1E1E",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "#4E463C",
          }}
        >
          <span>Portfolio / 2026</span>
          <span>{site.location}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1,
            }}
          >
            {site.name}
          </div>
          <div style={{ fontSize: 30, color: "#24483E" }}>{site.role}</div>
          <div style={{ fontSize: 26, color: "#4E463C" }}>
            {site.positioning}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #E3DACB",
            paddingTop: 20,
            fontSize: 18,
            color: "#6B6358",
          }}
        >
          <span>Pipelines · Analysis · AI systems</span>
          <span>github.com/Kenzi-GIT</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
