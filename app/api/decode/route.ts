import { NextResponse } from "next/server";
import { termsInText } from "@/lib/data";
import { callEmber, emberConfigured, PLAIN_STYLE_SYSTEM } from "@/lib/ember";

export async function POST(req: Request) {
  const { report } = await req.json().catch(() => ({ report: "" }));
  const text = String(report ?? "").trim();
  if (text.length < 30) {
    return NextResponse.json(
      { error: "Paste the full report text first." },
      { status: 400 }
    );
  }

  if (!emberConfigured()) {
    return NextResponse.json({
      source: "library-fallback",
      emberConfigured: false,
      terms: termsInText(text),
    });
  }

  const result = await callEmber(
    "report_decoder",
    PLAIN_STYLE_SYSTEM +
      " You will be given the text of an MRI or pathology report. Respond with ONLY a JSON object (no markdown fences, no commentary) of this shape: {\"summary\": \"...\", \"phrases\": [{\"phrase\": \"...\", \"plain\": \"...\"}]}. The summary is the big picture in plain words, under 120 words. Then walk through the report phrase by phrase IN THE REPORT'S OWN ORDER: each medical phrase or finding, quoted or closely paraphrased in 'phrase', with its plain explanation in 'plain'. Cover every significant finding. Do not add findings that are not in the report.",
    `Report text:\n\n${text}`,
    16000
  );
  if (!result) {
    return NextResponse.json({
      source: "library-fallback",
      emberConfigured: true,
      terms: termsInText(text),
    });
  }

  let parsed: { summary?: string; phrases?: { phrase: string; plain: string }[] } | null = null;
  try {
    const raw = result.text.replace(/```json|```/g, "").trim();
    parsed = JSON.parse(raw);
  } catch {
    parsed = null;
  }
  if (parsed && parsed.summary) {
    return NextResponse.json({
      source: "ember",
      summary: parsed.summary,
      phrases: parsed.phrases ?? [],
    });
  }
  // Ember answered but not in JSON: show its words as the summary.
  return NextResponse.json({
    source: "ember",
    summary: result.text,
    phrases: [],
  });
}
