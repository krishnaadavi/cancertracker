import { NextResponse } from "next/server";
import { callEmber, emberConfigured, PLAIN_STYLE_SYSTEM } from "@/lib/ember";

export async function POST(req: Request) {
  const { criteria } = await req.json().catch(() => ({ criteria: "" }));
  const text = String(criteria ?? "").trim();
  if (!text) {
    return NextResponse.json({ error: "No eligibility text provided." }, { status: 400 });
  }
  if (!emberConfigured()) {
    return NextResponse.json({ source: "none", emberConfigured: false });
  }
  const result = await callEmber(
    "trial_eligibility",
    PLAIN_STYLE_SYSTEM,
    `Here are the eligibility criteria for a clinical trial. Translate them into plain language: who this trial is generally for, and who it is generally not for. Use two short headed sections, "Generally for" and "Generally not for", with short bullet lines. Do not say whether any specific person qualifies — only the trial team can decide that.\n\n${text}`,
    8000
  );
  if (!result) {
    return NextResponse.json({ source: "none", emberConfigured: true });
  }
  return NextResponse.json({ source: "ember", explanation: result.text });
}
