import { ImageResponse } from "next/og";

export const alt =
  "Brain Cancer Navigator — Brain cancer, explained plainly — the whole road, on one page.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Branded default Open Graph image, generated in code from the site's
// own palette (deep green + cream) — no external assets.
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 80px",
          background: "#0c231c",
          color: "#f7f2e4",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            fontSize: 30,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#dcebe2",
            marginBottom: 24,
          }}
        >
          Brain Cancer Navigator
        </div>
        <div style={{ fontSize: 64, lineHeight: 1.15, fontWeight: "bold" }}>
          Brain cancer, explained plainly — the whole road, on one page.
        </div>
        <div style={{ fontSize: 32, lineHeight: 1.4, color: "#dcebe2", marginTop: 28 }}>
          The words, the brain, the pathways, the centers, the trials — and
          daily life at home. No account needed.
        </div>
        <div
          style={{
            marginTop: 44,
            height: 6,
            width: 220,
            background: "#b4552d",
            borderRadius: 3,
          }}
        />
      </div>
    ),
    { ...size }
  );
}
