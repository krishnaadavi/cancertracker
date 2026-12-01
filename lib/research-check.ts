// Research Check: grading a "breakthrough" headline against what the
// text actually shows. Samples below are built ONLY from facts this
// site has already verified (the Nov 26, 2026 research landscape
// review) — a real randomized win, a real randomized miss, and a
// labeled fictional hype release in the classic pattern.

export interface ResearchGrade {
  claim: string;
  stage: string;
  stageWhy: string;
  size: string;
  whoFor: string;
  reality: string;
  question: string;
  searchTerms: string;
}

export const SAMPLE_RANDOMIZED_WIN = {
  label: "Sample 1 — a real randomized win (vorasidenib, 2024)",
  text: `BREAKTHROUGH FOR BRAIN TUMOR PATIENTS: PILL DOUBLES TIME WITHOUT GROWTH

A daily pill, vorasidenib, more than doubled the time before tumors grew in a randomized trial of 331 people with grade 2 IDH-mutant glioma, researchers reported. Patients on the drug went a median of 27.7 months before progression, versus 11.1 months on placebo (hazard ratio 0.39). The drug targets the IDH mutation that drives these tumors. In August 2024 the FDA approved vorasidenib for grade 2 IDH-mutant astrocytoma and oligodendroglioma after surgery — the first targeted approval for this disease. Side effects included liver enzyme elevations.`,
};

export const SAMPLE_RANDOMIZED_MISS = {
  label: "Sample 2 — a real randomized miss (SurVaxM, 2026)",
  text: `CANCER VACCINE SHOWS SURVIVAL BENEFIT IN BRAIN TUMOR STUDY

A therapeutic vaccine, SurVaxM, produced a median survival of 22.8 months in patients with newly diagnosed glioblastoma in a large randomized, placebo-controlled trial, the company announced. Patients receiving the vaccine plus standard care lived a median 22.8 months versus 20.3 months for placebo plus standard care. The company called the results encouraging and said a benefit appeared in patients aged 65 and younger. The trial's primary endpoint — a statistically significant survival improvement — was not met. Further analysis is planned.`,
};

export const SAMPLE_LAB_HYPE = {
  label: "Sample 3 — lab hype, labeled fictional (the classic pattern)",
  text: `SAMPLE PRESS RELEASE (FICTIONAL) — SCIENTISTS DESTROY BRAIN CANCER CELLS WITH REVOLUTIONARY CHIP

In a stunning breakthrough, researchers announced that their microfluidic "tumor-on-a-chip" platform destroyed glioblastoma cells within 48 hours, offering new hope to patients. The device, tested on two established glioblastoma cell lines in the laboratory, exposed tumor cells to a novel compound that triggered rapid cell death. "This changes everything," the lead scientist said. The team hopes to begin animal studies next year and says the technology could reach patients within five years. No human testing has taken place.`,
};
