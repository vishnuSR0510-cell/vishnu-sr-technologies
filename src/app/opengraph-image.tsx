import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";
export const alt = "Vishnu SR Technologies: digital solutions and technology, built for real work. Chennai, Tamil Nadu, India.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Match the software-focused homepage hero in social previews.
const photoSrc = `data:image/jpeg;base64,${await readFile(join(process.cwd(), "src/assets/images/svc-web.jpg"), "base64")}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#070b12", color: "white", fontFamily: "sans-serif" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain <img> */}
        <img src={photoSrc} alt="" width={1200} height={630} style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            background: "linear-gradient(90deg, #070b12 0%, rgba(7,11,18,0.88) 50%, rgba(7,11,18,0.2) 100%)",
          }}
        />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 16,
                border: "1px solid rgba(255,255,255,0.12)",
                background: "#0f1724",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
                <path d="M4 5L12 19L20 5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" stroke="#D4A866" />
                <path d="M8.5 5L12 11.5L15.5 5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#E4E8EE" />
                <circle cx="12" cy="19" r="1.5" fill="#E4E8EE" />
              </svg>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", fontSize: 28, fontWeight: 700 }}>Vishnu SR</div>
              <div style={{ display: "flex", fontSize: 14, letterSpacing: 6, color: "#a9b3c4" }}>TECHNOLOGIES</div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 20, letterSpacing: 5, color: "#d4a866" }}>DIGITAL SOLUTIONS · TECHNOLOGY</div>
            <div style={{ display: "flex", fontSize: 68, fontWeight: 700, lineHeight: 1.05, marginTop: 22, maxWidth: 820, letterSpacing: -2 }}>
              Digital solutions, engineered for what&apos;s next.
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#cbd2dd" }}>
            <span>Websites · Apps · AI · Business Systems · IoT</span>
            <span style={{ color: "#d4a866" }}>Chennai, India</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
