import { NextResponse } from "next/server";
import { callEmber, emberConfigured } from "@/lib/ember";
import { retrieveForAsk, ASK_SYSTEM } from "@/lib/ask";

// Ask Brain Cancer Navigator: Muse Ember answers ONLY from excerpts of this
// site's own curated pages, retrieved locally per question. When no
// page covers the question, retrieval returns nothing and the API says
// so without calling the model — the model never improvises an answer
// the site itself doesn't stand behind.

// Best-effort throttle (in-memory, per instance), same pattern as
// Plain Pictures.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 20;
function throttled(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (throttled(ip)) {
    return NextResponse.json(
      { error: "A lot of questions in a row — give it a minute and ask again." },
      { status: 429 }
    );
  }

  const { question } = await req.json().catch(() => ({ question: "" }));
  const q = String(question ?? "").trim();
  if (q.length < 3) {
    return NextResponse.json(
      { error: "Type a question first." },
      { status: 400 }
    );
  }
  if (q.length > 300) {
    return NextResponse.json(
      { error: "Keep the question under 300 characters — one question at a time works best." },
      { status: 400 }
    );
  }

  const chunks = retrieveForAsk(q);
  if (chunks.length === 0) {
    // Nothing on the site covers it. Say so without spending a call.
    return NextResponse.json({ source: "none", emberConfigured: emberConfigured() });
  }

  if (!emberConfigured()) {
    return NextResponse.json({ source: "none", emberConfigured: false });
  }

  const context = chunks
    .map((c) => `[SOURCE — ${c.page}: "${c.title}"]\n${c.text}`)
    .join("\n\n");
  const user = `Sources:\n\n${context}\n\nQuestion: ${q}`;

  const result = await callEmber("ask", ASK_SYSTEM, user);
  if (!result) {
    return NextResponse.json({ source: "none", emberConfigured: true });
  }

  const seen = new Set<string>();
  const sources: { page: string; href: string }[] = [];
  for (const c of chunks) {
    if (!seen.has(c.href)) {
      seen.add(c.href);
      sources.push({ page: c.page, href: c.href });
    }
  }
  return NextResponse.json({ source: "ember", answer: result.text, sources });
}
