import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} | ${profile.title}`;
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
          padding: 72,
          background: "#07070d",
          backgroundImage:
            "radial-gradient(circle at 15% 10%, rgba(99,102,241,0.45), transparent 45%), radial-gradient(circle at 90% 30%, rgba(6,182,212,0.35), transparent 45%)",
          color: "#ededf5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#8b8cf8" }}>{"<Samuel />"}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.05 }}>{profile.name}</div>
          <div
            style={{
              fontSize: 52,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              marginTop: 8,
              backgroundImage: "linear-gradient(90deg, #8b8cf8, #22d3ee)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {profile.title}
          </div>
          <div style={{ fontSize: 28, color: "#9b9bb2", marginTop: 28, maxWidth: 960, lineHeight: 1.4 }}>
            RAG · AI Agents · LangGraph · Azure OpenAI · React · Next.js · Node.js · Python
          </div>
        </div>
      </div>
    ),
    size
  );
}
