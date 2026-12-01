import { NextResponse } from "next/server";
import { callEmber, emberConfigured } from "@/lib/ember";

// Scan Changes: compare two pasted scan reports and sort the
// differences into plain buckets — new / changed / gone / same.
// The model may only report what the two texts say. It must not
// diagnose, prognose, or recommend; the caution line travels with
// every answer.

const COMPARE_SYSTEM = `You compare two brain scan reports (an OLDER one and a NEWER one) for a patient family who wants to know what changed between them. Respond with ONLY a JSON object (no markdown fences, no commentary) of this shape:
{"verdict": "...", "newFindings": ["..."], "changed": [{"finding": "...", "from": "...", "to": "..."}], "gone": ["..."], "same": ["..."], "caution": "..."}

Rules:
- Use ONLY what the two reports state. Quote measurements exactly as written (for example "8 mm" to "11 mm"). Never invent a finding, a size, or a date.
- "newFindings": findings stated in the NEWER report that are not in the older one.
- "changed": findings present in both whose description or measurement differs — "finding" names it, "from" quotes the older report's version, "to" quotes the newer report's version. If a difference may be only the radiologist's wording rather than a real change, still list it here and say so in the "to" text (for example: "the wording changed; this may not be a real change").
- "gone": findings in the OLDER report that the newer report says resolved, or no longer mentions at all. If a finding is simply not mentioned in the newer report, phrase it as "not mentioned in the newer report" rather than claiming it resolved.
- "same": the important findings that did NOT change — this is the evidence behind the word "stable", so include the reassuring specifics (sizes unchanged, no midline shift, no new lesions).
- "verdict": ONE plain sentence, under 30 words, that starts with "On paper," and summarizes the balance of the buckets without judging what it means medically.
- "caution": one or two sentences reminding the family that only the care team, who can see the actual images in sequence, can say what a change means — and that differences in the months after radiation can be treatment effect rather than tumor change.
- Plain words throughout: explain any medical term you use, briefly, in the same sentence.
- Do NOT diagnose, do NOT estimate prognosis or time, do NOT recommend starting, stopping, or changing any treatment.`;

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const older = String(body?.older ?? "").trim();
  const newer = String(body?.newer ?? "").trim();
  if (older.length < 30 || newer.length < 30) {
    return NextResponse.json(
      { error: "Both reports are needed — paste the full text of each." },
      { status: 400 },
    );
  }
  if (older.length > 20000 || newer.length > 20000) {
    return NextResponse.json(
      { error: "One of the reports is very long — paste just the report body (findings and impression)." },
      { status: 400 },
    );
  }
  if (!emberConfigured()) {
    return NextResponse.json({ source: "unavailable" });
  }

  // One automatic retry: on Nov 30 this call returned "unavailable"
  // on 2 of 5 attempts (relay transient or a non-JSON reply — the
  // trace logs successes only, so the two are indistinguishable).
  // A family at 2 a.m. should not have to be the retry loop.
  for (let attempt = 0; attempt < 2; attempt++) {
    const result = await callEmber(
      "scan_compare",
      COMPARE_SYSTEM,
      `OLDER REPORT:\n\n${older}\n\nNEWER REPORT:\n\n${newer}`,
      8000,
    );
    if (!result) continue;
    try {
      const raw = result.text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.verdict === "string") {
        return NextResponse.json({ source: "ember", comparison: parsed });
      }
    } catch {
      // fall through to the retry
    }
  }
  return NextResponse.json({ source: "unavailable" });
}
