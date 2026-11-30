import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "Brain Cancer Navigator — A brain tumor diagnosis is a long road. This is the navigator for all of it.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Branded default Open Graph image: the Road logo (a cream path winding
// to a gold sun — the whole road, as a mark) beside the site's promise,
// in the site's own palette (deep green + cream).
export default async function OgImage() {
  // This route is prerendered at build time, so reading the master art
  // from public/ off disk is safe (a fetch of the bundled asset URL is
  // not — it fails URL parsing during prerender).
  const logoData = await readFile(join(process.cwd(), "public/logo-road.png"));
  const logoSrc = `data:image/png;base64,${logoData.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 56,
          padding: "72px 80px",
          background: "#0c231c",
          color: "#f7f2e4",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoSrc}
          width={300}
          height={300}
          style={{ borderRadius: 52 }}
          alt=""
        />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div
            style={{
              fontSize: 28,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#dcebe2",
              marginBottom: 22,
            }}
          >
            Brain Cancer Navigator
          </div>
          <div style={{ fontSize: 54, lineHeight: 1.15, fontWeight: "bold" }}>
            A brain tumor diagnosis is a long road. This is the navigator for
            all of it.
          </div>
          <div style={{ fontSize: 28, lineHeight: 1.4, color: "#dcebe2", marginTop: 24 }}>
            The whole road — first signs, the scan, the name, the treatment
            weeks, and life at home. In plain words, free.
          </div>
          <div
            style={{
              marginTop: 36,
              height: 6,
              width: 220,
              background: "#b4552d",
              borderRadius: 3,
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
