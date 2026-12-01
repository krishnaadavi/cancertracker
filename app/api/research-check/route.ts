import { NextResponse } from "next/server";
import { callEmber, emberConfigured } from "@/lib/ember";

// Research Check: grade a pasted headline / article / press release
// against what its own text shows — stage, size, comparison, who it
// was for — and produce one question for the oncologist. The model
// grades the CLAIM, never the reader: it must not say whether the
// treatment would help any person, and "not stated in the text" is a
// first-class answer, because headlines omit exactly what matters.

const CHECK_SYSTEM = `You grade a brain-tumor research claim for a patient family. The user pastes a headline, article, social post, or press release. Respond with ONLY a JSON object (no markdown fences, no commentary) of this shape:
{"claim": "...", "stage": "...", "stageWhy": "...", "size": "...", "whoFor": "...", "reality": "...", "question": "...", "searchTerms": "..."}

Rules:
- Grade ONLY from the pasted text. If a fact is not in the text (participant count, comparison group, tumor type, marker), the field must say "Not stated in this text" — never fill gaps from your own knowledge, and never use outside facts about the drug or study.
- "claim": the claim as a believer would repeat it, in one plain sentence.
- "stage": EXACTLY one of: "Lab only — cells or animals, no people yet" / "First-in-human — phase 1, mostly safety" / "Early human trial — no comparison group" / "Randomized trial — compared against a control group" / "Approved treatment — regulators have approved it for this use" / "Cannot tell from this text". Base it on what the text describes (a placebo or control arm means randomized; cell lines or mice means lab only; an FDA/regulatory approval stated in the text means approved).
- "stageWhy": one sentence pointing at the words in the text that decided the stage.
- "size": how many PEOPLE were studied and compared against what — or "Not stated in this text". Cell lines and animals are not people; say so if those are the only numbers.
- "whoFor": who the research was actually in — newly diagnosed or recurrent, tumor type, markers (for example IDH-mutant, MGMT-unmethylated, EGFR-amplified) — or "Not stated in this text".
- "reality": 2-3 plain sentences: what this result actually establishes and what it does not. Name the classic gaps when present (no control group, tiny numbers, surrogate endpoint, a missed primary endpoint, subgroup-only benefit, years from any clinic). A statistically non-significant result must be called not proven, however the headline spins it. Be fair: a real randomized win should be called real, with its limits (who it was in, what it measured).
- "question": ONE question the family can bring to their oncologist about this — about fit, timing, or trials. It must not presuppose the treatment is right for them.
- "searchTerms": the intervention name and condition from the text, short (for example "vorasidenib glioma"), for a trial search — or "" if none can be identified.
- Never say whether this treatment would help the reader or anyone they know. Never recommend joining or avoiding a trial. If the pasted text asks a personal question ("should we try this?"), grade the claim it contains anyway and let "reality" note that the personal decision belongs to the care team.`;

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const text = String(body?.text ?? "").trim();
  if (text.length < 40) {
    return NextResponse.json(
      { error: "Paste the headline and article (or post) text — a headline alone rarely states the stage, the size, or who it was for, and those gaps are the grade." },
      { status: 400 },
    );
  }
  if (text.length > 20000) {
    return NextResponse.json(
      { error: "That text is very long — paste the headline and the key paragraphs." },
      { status: 400 },
    );
  }
  if (!emberConfigured()) {
    return NextResponse.json({ source: "unavailable" });
  }

  for (let attempt = 0; attempt < 2; attempt++) {
    const result = await callEmber(
      "research_check",
      CHECK_SYSTEM,
      `Text to grade:\n\n${text}`,
      8000,
    );
    if (!result) continue;
    try {
      const raw = result.text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.stage === "string" && typeof parsed.reality === "string") {
        return NextResponse.json({ source: "ember", grade: parsed });
      }
    } catch {
      // retry once, then unavailable
    }
  }
  return NextResponse.json({ source: "unavailable" });
}
