// Genes & Targeted Options — content as data, from the page spec of
// 2026-11-29. Every status was checked against FDA approval records that
// day; the BRAF prevalence range (1–3% of glioblastomas) is the published
// literature range (Frontiers in Oncology review: 1–2% in adult GBM across
// series; ~3% in other reviews) — published as a range, not a point figure.
// Approvals keep their exact conditions (prior progression, age, grade);
// "accelerated approval" is never flattened into "approved".

export type GeneStatus =
  | "FDA-approved"
  | "Accelerated approval"
  | "Trials / emerging"
  | "Predictor — not a target"
  | "Tried — little proven";

export interface GeneRow {
  alteration: string;
  plain: string;
  unlocks: string;
  status: GeneStatus;
  statusText: string;
}

export const ACTION_STEP =
  "Ask whether comprehensive genomic profiling (NGS) was run on the tumor tissue from surgery — and if not, ask for it before the treatment plan is locked. Core markers (IDH, MGMT) are not the whole scan.";

export const geneRows: GeneRow[] = [
  {
    alteration: "BRAF V600E",
    plain: "A change in the BRAF gene that holds a growth signal in the on position.",
    unlocks: "Dabrafenib + trametinib (Tafinlar + Mekinist) — two pills aimed at that signal.",
    status: "FDA-approved",
    statusText:
      "Tumor-agnostic accelerated approval (June 2022) for solid tumors that progressed after prior treatment, with no satisfactory alternatives. In the ROAR trial's high-grade glioma group, about 1 in 3 tumors shrank. Found in roughly 1–3% of glioblastomas — rare, but a completely different path when present.",
  },
  {
    alteration: "NTRK fusion",
    plain: "Two genes fused into one, creating an always-on growth switch.",
    unlocks: "Larotrectinib or entrectinib.",
    status: "FDA-approved",
    statusText:
      "Tumor-agnostic approvals (2018 / 2019). Very rare in brain tumors — but when a fusion is truly present, responses are often strong, which is why profiling looks for it.",
  },
  {
    alteration: "IDH1 / IDH2 mutation (grade 2)",
    plain: "Changes in the IDH genes. They don't just mark a tumor — they define a whole tumor family.",
    unlocks: "Vorasidenib (Voranigo).",
    status: "FDA-approved",
    statusText:
      "Approved August 2024 for grade 2 astrocytoma or oligodendroglioma with an IDH1/IDH2 mutation, after surgery, age 12+. By definition, IDH-wildtype glioblastoma does not have this — this row is here so families can see why the IDH line on their report sorts tumors into different families with different options.",
  },
  {
    alteration: "H3 K27M (diffuse midline glioma)",
    plain: "A change in a histone — a protein that packages DNA — found in tumors of the brain's midline.",
    unlocks: "Dordaviprone (Modeyso).",
    status: "Accelerated approval",
    statusText:
      "FDA accelerated approval August 2025, age 1 and up, for H3 K27M diffuse midline glioma that has progressed after prior therapy. A confirmatory trial is still running. It is the first systemic drug ever approved for this group.",
  },
  {
    alteration: "FGFR alterations",
    plain: "Changes in the FGFR family of growth receptors.",
    unlocks: "FGFR inhibitors — in trials.",
    status: "Trials / emerging",
    statusText:
      "No FDA approval for glioma. A profiling hit here mainly opens trial doors — which is a real reason to have the profile, not a small one.",
  },
  {
    alteration: "NF1 loss",
    plain: "Loss of NF1, a gene that normally brakes a major growth pathway.",
    unlocks: "MEK inhibitors — in trials for glioma.",
    status: "Trials / emerging",
    statusText:
      "MEK inhibitors are approved for some NF1-related tumors outside the brain; in glioma they remain trial-stage, not approved.",
  },
  {
    alteration: "MSI-H / high tumor mutational burden",
    plain: "A tumor carrying an unusually large number of mutations, or a broken DNA mismatch-repair system.",
    unlocks: "Pembrolizumab (immunotherapy).",
    status: "FDA-approved",
    statusText:
      "Tumor-agnostic approval for MSI-H or high-TMB tumors that progressed after prior treatment. Rare in glioblastoma, but it is on the standard profiling report when it is there.",
  },
  {
    alteration: "MGMT methylation",
    plain: "Whether the MGMT DNA-repair gene is switched off (methylated) or left on (unmethylated).",
    unlocks: "— (it predicts; it does not unlock a drug)",
    status: "Predictor — not a target",
    statusText:
      "Methylated: temozolomide is more likely to help, because the tumor's repair crew is understaffed. Unmethylated: the expected benefit is weaker — which is exactly why deeper profiling matters most for this group before the plan locks.",
  },
  {
    alteration: "EGFR alterations",
    plain: "Changes in the EGFR growth receptor — among the most common findings in glioblastoma.",
    unlocks: "—",
    status: "Tried — little proven",
    statusText:
      "The cautionary row. EGFR is altered in roughly half of glioblastomas, and drug after drug aimed at it has failed to prove benefit. A hit on a profiling report does not always mean a working drug exists — presence is not the same as a path.",
  },
];

export const geneSources: { label: string; url: string }[] = [
  {
    label:
      "FDA — approval notices for vorasidenib (Aug 2024), dordaviprone (Aug 2025), and dabrafenib + trametinib tumor-agnostic (Jun 2022)",
    url: "https://www.fda.gov/drugs/resources-information-approved-drugs",
  },
  {
    label:
      "ROAR trial (dabrafenib + trametinib in BRAF V600E gliomas) — high-grade glioma response ~33%",
    url: "https://clinicaltrials.gov/study/NCT02034110",
  },
  {
    label:
      "Di Nunno et al., Frontiers in Oncology (2023) — BRAF V600E in 1–2% of adult glioblastomas across series",
    url: "https://www.frontiersin.org/journals/oncology/articles/10.3389/fonc.2022.1067252/full",
  },
];
