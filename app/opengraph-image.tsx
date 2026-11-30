import { ImageResponse } from "next/og";

export const alt =
  "Brain Cancer Navigator — A brain tumor diagnosis is a long road. This is the navigator for all of it.";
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
          A brain tumor diagnosis is a long road. This is the navigator for
          all of it.
        </div>
        <div style={{ fontSize: 32, lineHeight: 1.4, color: "#dcebe2", marginTop: 28 }}>
          The whole road — first signs, the scan, the name, the treatment
          weeks, and life at home. In plain words, free.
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
