import { NextResponse } from "next/server";
import { callEmber, emberConfigured } from "@/lib/ember";

// Report to Road: extract what a pathology report actually states —
// type, grade, markers — name what it does NOT state, and turn both
// into questions for the care team. Extraction only: the model may
// not infer a marker that is not written, may not prognose, and may
// not recommend treatment. Questions are for the team, not answers.

const ROAD_SYSTEM = `You read a brain tumor pathology report for a patient family and extract what it says into a map of where they stand. Respond with ONLY a JSON object (no markdown fences, no commentary) of this shape:
{"tumorType": "...", "grade": "...", "summary": "...", "markers": [{"name": "...", "finding": "..."}], "missing": [{"item": "...", "why": "..."}], "questions": ["...", "..."]}

Rules:
- Extract ONLY what the report states. Quote findings in the report's own terms (for example "unmethylated", "amplified", "present (C228T)"). Never infer or guess a result that is not written. If tumor type or grade is not stated, say "Not stated in this report".
- "markers": every molecular / marker result the report gives (IDH, MGMT, EGFR, TERT, ATRX, 1p/19q, BRAF, H3, Ki-67, and any others present), one entry each.
- "missing": standard items for this kind of tumor that the report does NOT state. Consider at least: comprehensive genomic profiling / NGS panel (flag it whenever only individual markers were tested or no panel is mentioned), MGMT status (for gliomas, when absent), IDH status (when absent), 1p/19q (for gliomas, when absent), BRAF and H3 status where the tumor type or location makes them standard. Only list an item if it is genuinely absent from the text. "why": one plain sentence on why the family would want it — what decision or trial door it can open.
- "questions": 4 to 6 questions for the care team that follow from THIS report's actual findings and gaps — for example, an unmethylated MGMT raises a question about what that means for chemotherapy benefit and trial options; a missing genomic panel raises the question of ordering one before the plan is locked; an amplified or mutated marker raises a question about targeted trials. Questions ask the team; they never assert an answer. Do NOT recommend starting, stopping, or choosing any treatment. Do NOT estimate prognosis or time anywhere in the output.
- "summary": at most 60 words, plain language: what tumor this is, its grade, and the two or three findings that matter most — with any medical term briefly explained. No prognosis.
- Plain words throughout.`;

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const text = String(body?.text ?? "").trim();
  if (text.length < 50) {
    return NextResponse.json(
      { error: "Paste the pathology report text first — the fuller the report, the better the map." },
      { status: 400 },
    );
  }
  if (text.length > 20000) {
    return NextResponse.json(
      { error: "That report is very long — paste the diagnosis, molecular studies, and comment sections." },
      { status: 400 },
    );
  }
  if (!emberConfigured()) {
    return NextResponse.json({ source: "unavailable" });
  }

  // One automatic retry, same reasoning as Scan Changes (Nov 30
  // reliability demerit): a relay transient or non-JSON reply should
  // not reach the family as a dead end.
  for (let attempt = 0; attempt < 2; attempt++) {
    const result = await callEmber(
      "report_road",
      ROAD_SYSTEM,
      `Pathology report:\n\n${text}`,
      8000,
    );
    if (!result) continue;
    try {
      const raw = result.text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.tumorType === "string" && Array.isArray(parsed.markers)) {
        return NextResponse.json({ source: "ember", extraction: parsed });
      }
    } catch {
      // fall through to the retry
    }
  }
  return NextResponse.json({ source: "unavailable" });
}
