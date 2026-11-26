import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";
import { callEmberVision, emberConfigured } from "@/lib/ember";

// Plain Pictures: one scan image in, a plain orientation out.
// The image is forwarded to Muse Ember through the relay and is never
// stored — no database row, no file, no log holds it. The trace logs
// only token counts and cost (see callEmberVision).

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB, same limit the page states
const DATA_URI_RE = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=\s]+)$/;

// Best-effort throttle (in-memory, per instance): orientations are
// ~10–15 s Ember calls; nobody needs many per minute.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 10;
function throttled(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

interface Sections {
  modality: string;
  structures: string;
  unusual: string;
  uncertainty: string;
}

/**
 * Split Ember's answer on the tested prompt's numbered headings:
 * 1. MODALITY AND VIEW / 2. STRUCTURES / 3. ANYTHING UNUSUAL / 4. UNCERTAINTY.
 * Returns null when the headings are not found, so the page can render
 * the full text in one card instead of failing.
 */
function parseSections(text: string): Sections | null {
  const marks: { key: keyof Sections; re: RegExp }[] = [
    { key: "modality", re: /1\.\s*MODALITY AND VIEW:?/i },
    { key: "structures", re: /2\.\s*STRUCTURES:?/i },
    { key: "unusual", re: /3\.\s*ANYTHING UNUSUAL:?/i },
    { key: "uncertainty", re: /4\.\s*UNCERTAINTY:?/i },
  ];
  const found = marks
    .map((m) => ({ ...m, at: text.search(m.re) }))
    .filter((m) => m.at >= 0)
    .sort((a, b) => a.at - b.at);
  if (found.length < 3) return null;
  const sections = {} as Sections;
  found.forEach((m, i) => {
    const start = m.at + text.slice(m.at).match(m.re)![0].length;
    const end = i + 1 < found.length ? found[i + 1].at : text.length;
    sections[m.key] = text.slice(start, end).trim();
  });
  if (!sections.modality && !sections.structures) return null;
  return {
    modality: sections.modality ?? "",
    structures: sections.structures ?? "",
    unusual: sections.unusual ?? "",
    uncertainty: sections.uncertainty ?? "",
  };
}

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (throttled(ip)) {
    return NextResponse.json(
      {
        error:
          "That is a lot of pictures in a short time. Wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => null);
  let dataUri = "";

  if (body?.sample === true) {
    // The teaching example: the normal axial T2 image in /public.
    try {
      const file = await readFile(
        path.join(process.cwd(), "public", "teaching-normal-axial-t2.jpg")
      );
      dataUri = `data:image/jpeg;base64,${file.toString("base64")}`;
    } catch {
      return NextResponse.json(
        { error: "The teaching example could not be loaded just now." },
        { status: 500 }
      );
    }
  } else {
    const image = String(body?.image ?? "");
    const match = image.match(DATA_URI_RE);
    if (!match) {
      return NextResponse.json(
        {
          error:
            "That file does not look like a picture we can use. Choose a JPEG, PNG, or WebP image of one scan slice.",
        },
        { status: 400 }
      );
    }
    const approxBytes = Math.floor((match[2].length * 3) / 4);
    if (approxBytes > MAX_IMAGE_BYTES) {
      return NextResponse.json(
        {
          error:
            "That picture is too large (over 5 MB). Try a screenshot of the single slice instead of the full scan file.",
        },
        { status: 413 }
      );
    }
    dataUri = `data:${match[1]};base64,${match[2].replace(/\s/g, "")}`;
  }

  if (!emberConfigured()) {
    return NextResponse.json({ source: "none", emberConfigured: false });
  }
  const result = await callEmberVision("plain_pictures", dataUri);
  if (!result) {
    return NextResponse.json({ source: "none", emberConfigured: true });
  }
  return NextResponse.json({
    source: "ember",
    sections: parseSections(result.text),
    raw: result.text,
  });
}
