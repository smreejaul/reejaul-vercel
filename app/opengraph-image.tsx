import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#020617",
          padding: "64px",
          color: "#f8fafc",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #2563eb, #6366f1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            R
          </div>
          <div style={{ fontSize: "24px", color: "#93c5fd", fontWeight: 600 }}>
            syed-reejaul-hussain.vercel.app
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: "58px", fontWeight: 800, lineHeight: 1.1 }}>
            Syed Reejaul Hussain
          </div>
          <div style={{ fontSize: "32px", color: "#60a5fa", fontWeight: 600 }}>
            Principal Software Engineer · 12+ Years Experience
          </div>
          <div style={{ fontSize: "24px", color: "#cbd5e1", maxWidth: "960px" }}>
            React · Next.js · TypeScript · Node.js · Micro-Frontends · Multi-Agent AI Workflows
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "32px",
            borderTop: "1px solid rgba(255,255,255,0.15)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#94a3b8",
          }}
        >
          <span>75% Faster AI Roadmap Delivery</span>
          <span>•</span>
          <span>50+ Component Micro-Frontend System</span>
          <span>•</span>
          <span>Available Immediately</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
