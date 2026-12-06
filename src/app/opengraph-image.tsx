import { ImageResponse } from "next/og";

export const alt = "Vishnu SR Technologies — Turning Ideas Into Technology Solutions. Chennai, Tamil Nadu, India.";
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
          padding: "72px 80px",
          background: "linear-gradient(135deg, #1e262c 0%, #171d22 45%, #11171c 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 16,
              border: "2px solid #2b343c",
              background: "#1e262c",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
              <path d="M4 5L12 19L20 5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" stroke="#94A3B8" />
              <path d="M8.5 5L12 11.5L15.5 5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#E2E8F0" />
              <circle cx="12" cy="19" r="1.5" fill="#E2E8F0" />
            </svg>
          </div>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 600, letterSpacing: 1 }}>VISHNU SR TECHNOLOGIES</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "#94a3b8" }}>
            TECHNOLOGY • ELECTRONICS • DIGITAL SOLUTIONS
          </div>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.08, marginTop: 24, maxWidth: 960 }}>
            Turning Ideas Into Technology Solutions.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#cbd5e1" }}>
          <span>Electronics Projects · Websites · Apps · AI Automation</span>
          <span style={{ color: "#94a3b8" }}>Chennai, Tamil Nadu</span>
        </div>
      </div>
    ),
    size,
  );
}
