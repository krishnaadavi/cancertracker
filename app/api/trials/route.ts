import { NextResponse } from "next/server";

export interface TrialCard {
  nctId: string;
  title: string;
  status: string;
  phases: string;
  conditions: string;
  summary: string;
  eligibility: string;
  locations: string[];
  lastUpdate: string;
  startDate: string;
  url: string;
}

// Default view: a quoted phrase search. Unquoted, ClinicalTrials.gov expands
// "brain tumor" loosely and mixes in unrelated studies (about 1 in 6 results);
// the quoted phrase stays on brain and CNS tumors. The trials form is
// prefilled with the text "brain tumor", so a condition that is exactly that
// term (any case) is the default case too, not a typed search. Any other
// condition a visitor types is passed through unchanged.
const DEFAULT_CONDITION = '"brain tumor"';
const DEFAULT_TERM = "brain tumor";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const rawCondition = searchParams.get("condition")?.trim() ?? "";
  const condition =
    rawCondition && rawCondition.toLowerCase() !== DEFAULT_TERM
      ? rawCondition
      : DEFAULT_CONDITION;
  const recruitingOnly = searchParams.get("recruiting") !== "0";
  // "updated" sorts by the date the listing last changed on the registry —
  // the closest honest signal to "what's moving". The registry has no
  // popularity or trending ranking, and this route does not invent one.
  const sortUpdated = searchParams.get("sort") === "updated";

  const params = new URLSearchParams({
    "query.cond": condition,
    pageSize: "20",
    format: "json",
    countTotal: "true",
  });
  if (recruitingOnly) params.set("filter.overallStatus", "RECRUITING");
  if (sortUpdated) params.set("sort", "LastUpdatePostDate:desc");

  try {
    const res = await fetch(
      `https://clinicaltrials.gov/api/v2/studies?${params.toString()}`,
      { headers: { Accept: "application/json" }, cache: "no-store" }
    );
    if (!res.ok) {
      return NextResponse.json(
        { error: "ClinicalTrials.gov did not answer just now. Try again in a moment." },
        { status: 502 }
      );
    }
    const data = await res.json();
    const trials: TrialCard[] = (data.studies ?? []).map((s: any) => {
      const p = s.protocolSection ?? {};
      const id = p.identificationModule ?? {};
      const status = p.statusModule ?? {};
      const design = p.designModule ?? {};
      const desc = p.descriptionModule ?? {};
      const elig = p.eligibilityModule ?? {};
      const locs = p.contactsLocationsModule?.locations ?? [];
      return {
        nctId: id.nctId ?? "",
        title: id.briefTitle ?? "",
        status: status.overallStatus ?? "",
        phases: (design.phases ?? []).join(", "),
        conditions: (p.conditionsModule?.conditions ?? []).join(", "),
        summary: desc.briefSummary ?? "",
        eligibility: [elig.eligibilityCriteria ?? ""].join("\n"),
        locations: locs
          .slice(0, 3)
          .map((l: any) => [l.facility, l.city, l.state].filter(Boolean).join(", ")),
        lastUpdate: status.lastUpdatePostDateStruct?.date ?? "",
        startDate: status.startDateStruct?.date ?? "",
        url: id.nctId
          ? `https://clinicaltrials.gov/study/${id.nctId}`
          : "https://clinicaltrials.gov",
      };
    });
    return NextResponse.json({ total: data.totalCount ?? trials.length, trials });
  } catch {
    return NextResponse.json(
      { error: "ClinicalTrials.gov could not be reached just now. Try again in a moment." },
      { status: 502 }
    );
  }
}
