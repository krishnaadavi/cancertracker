import { NextResponse } from "next/server";
import { findTerm, termsInText } from "@/lib/data";
import { callEmber, emberConfigured, PLAIN_STYLE_SYSTEM } from "@/lib/ember";

export async function POST(req: Request) {
  const { text } = await req.json().catch(() => ({ text: "" }));
  const input = String(text ?? "").trim();
  if (!input) {
    return NextResponse.json({ error: "Paste a word or a line first." }, { status: 400 });
  }

  // Curated library always answers first: exact term, or known terms in a pasted line.
  const exact = findTerm(input);
  if (exact) {
    return NextResponse.json({ source: "library", term: exact });
  }
  if (input.includes(" ") || input.length > 40) {
    const found = termsInText(input);
    if (found.length > 0) {
      return NextResponse.json({ source: "library-terms", terms: found });
    }
  }

  // No library match: Muse Ember explains it, clearly labeled.
  if (!emberConfigured()) {
    return NextResponse.json({ source: "none", emberConfigured: false });
  }
  const result = await callEmber(
    "plain_words",
    PLAIN_STYLE_SYSTEM,
    `Explain this word or phrase from a brain-cancer medical context in plain words: "${input}". Cover what it means and why it matters, in under 180 words.`
  );
  if (!result) {
    return NextResponse.json({ source: "none", emberConfigured: true });
  }
  return NextResponse.json({ source: "ember", explanation: result.text });
}
