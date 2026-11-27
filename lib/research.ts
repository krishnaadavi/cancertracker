// The Research Frontier: the state of brain-tumor research by type and
// grade, in plain words, with an honest status on every item.
// Content adapted ONLY from the sourced research report
// "Brain Tumor Research Landscape — as of November 2026"
// (cut-off Nov 26–27, 2026; sources: FDA, ClinicalTrials.gov, NEJM,
// Lancet Oncology, Nature, JAMA Oncology, NCI, Meta Research).
// Status labels are the report's: Established (FDA-approved / guideline
// standard care), Phase 3, Phase 2, Early (phase 1 / preclinical /
// pilot), Didn't work (missed its endpoint / removed from guidelines).
// Accelerated approval is NOT traditional approval: it rests on response
// rate and requires a confirmatory trial — flagged on every such item.
// Single-arm results are labeled single-arm; they are not proof of a
// survival benefit. Nothing may be added here that is not in the report.

export type ResearchStatus =
  | "Established"
  | "Phase 3"
  | "Phase 2"
  | "Early"
  | "Didn't work";

export interface ResearchItem {
  status: ResearchStatus;
  name: string;
  text: string;
  ncts?: string[];
}

export interface TumorResearch {
  id: string;
  title: string;
  standardCare: ResearchItem[];
  changed: ResearchItem[];
  testing: ResearchItem[];
  note?: string;
}

export const tumorResearch: TumorResearch[] = [
  {
    id: "glioblastoma",
    title: "Glioblastoma (grade 4)",
    standardCare: [
      {
        status: "Established",
        name: "Surgery + radiation with temozolomide (the Stupp protocol)",
        text: "Maximal safe surgery, then radiation with temozolomide chemotherapy, then more temozolomide. This is still the standard backbone — no new drug was approved for glioblastoma in 2023–2026.",
      },
      {
        status: "Established",
        name: "TTFields (Optune)",
        text: "Wearable electric-field therapy added to maintenance temozolomide. In the EF-14 trial (695 people), median survival was 20.9 months with TTFields vs 16.0 months without. The burden is real: arrays on a shaved scalp, worn at least 18 hours a day. FDA-approved for newly diagnosed glioblastoma in 2015.",
      },
      {
        status: "Established",
        name: "Bevacizumab (for recurrence)",
        text: "FDA-approved since 2009 for recurrent glioblastoma. It can help symptoms and scan appearance, but it has never been shown to lengthen survival.",
      },
    ],
    changed: [
      {
        status: "Didn't work",
        name: "Regorafenib",
        text: "A small Italian trial (REGOMA) looked hopeful, but the large GBM AGILE trial found no survival benefit (median 14.3 vs 14.6 months in newly diagnosed disease) and more side effects. It has been removed from NCCN guidelines for recurrent glioblastoma. The lesson: a striking result in a small trial can be an artifact of a weak comparison group.",
        ncts: ["NCT03970447"],
      },
      {
        status: "Didn't work",
        name: "SurVaxM vaccine — SURVIVE trial (topline, preliminary)",
        text: "In October 2026 the sponsor reported early (topline) results: survival of 22.8 vs 20.3 months did not reach statistical significance — the trial missed its main goal. A pre-planned subgroup of patients aged 65 and younger looked better, but a subgroup result after a missed main goal does not establish that a treatment helps. Full data are not yet published.",
      },
      {
        status: "Didn't work",
        name: "Checkpoint immunotherapy (nivolumab)",
        text: "Three large phase 3 trials (CheckMate 143, 498, and 548) showed no benefit in unselected glioblastoma — in one, patients did worse. No drug of this class is standard for glioblastoma; the tumor is immunologically “cold,” and the single-drug question is considered closed.",
      },
    ],
    testing: [
      {
        status: "Phase 3",
        name: "GBM AGILE — the standing trial platform",
        text: "A phase 2/3 platform trial that tests new glioblastoma drugs against one shared comparison group, dropping drugs quickly when the numbers say they will not help. It already gave a definitive “no” on regorafenib, and new drugs enter and leave it over time. For people with newly diagnosed (MGMT-unmethylated) or recurrent glioblastoma.",
        ncts: ["NCT03970447"],
      },
      {
        status: "Phase 3",
        name: "DCVax-L (a dendritic-cell vaccine)",
        text: "Read this one carefully. Its published results (median survival 19.3 vs 16.5 months) were compared against external controls — patients from other trials — not against the trial's own randomized placebo group, because extensive crossover made the original comparison uninterpretable, and the main endpoint was changed along the way. That is a weaker kind of evidence than a randomized trial. It is not FDA-approved and not EMA-approved. A UK (MHRA) application filed in December 2023 was, per secondary reporting in October 2026, still under review.",
        ncts: ["NCT00045968"],
      },
      {
        status: "Early",
        name: "CAR-T cell therapy",
        text: "A patient's own immune cells are re-engineered to attack the tumor, and delivered into or near it. In first small groups, tumors sometimes shrank within days (CARv3-TEAM-E, Mass General) — but the effect faded in most, only 1 of 13 people with measurable disease had a confirmed response in the Penn bivalent CAR-T study, and serious brain-inflammation side effects were common. Dramatic in individuals; no randomized survival proof.",
        ncts: ["NCT05660369", "NCT05168423"],
      },
      {
        status: "Early",
        name: "Oncolytic viruses",
        text: "Viruses engineered to infect tumor cells, tested for about 25 years with no randomized survival win so far. One virus (G47Δ, brand name Delytact) has conditional approval in Japan only, based on a single-arm trial of 19 patients — that small, uncontrolled basis matters.",
        ncts: ["NCT02798406"],
      },
    ],
  },
  {
    id: "idh-astrocytoma",
    title: "IDH-mutant astrocytoma (grades 2–4)",
    standardCare: [
      {
        status: "Established",
        name: "Vorasidenib (Voranigo) — grade 2 only",
        text: "An approved option after surgery for grade 2 IDH-mutant astrocytoma (age 12 and up). Its value is delaying radiation and cytotoxic chemotherapy — and their late effects on thinking — in a young population.",
      },
      {
        status: "Established",
        name: "Radiation + temozolomide — grades 3 and 4",
        text: "For grade 3, and for grade 4 IDH-mutant astrocytoma (a different disease from IDH-wildtype glioblastoma), radiation with temozolomide remains the standard backbone. IDH-blocking drugs are not established at these grades.",
      },
    ],
    changed: [
      {
        status: "Established",
        name: "Vorasidenib approved — August 6, 2024",
        text: "The first targeted therapy for grade 2 IDH-mutant glioma. In the INDIGO trial (331 people), median time without tumor growth was 27.7 months on vorasidenib vs 11.1 months on placebo, and the next treatment was delayed as well. A survival benefit has not yet been shown. The trial's patients were a selected group — non-enhancing tumors, surgery as the only prior treatment — so benefit in enhancing tumors or grades 3–4 is unproven. The main side effect is liver-enzyme elevation.",
        ncts: ["NCT04164901"],
      },
    ],
    testing: [
      {
        status: "Phase 3",
        name: "AstroIDH",
        text: "Vorasidenib + temozolomide vs temozolomide alone in newly diagnosed grade 3 or 4 IDH-mutant astrocytoma, after surgery and radiation. Listed in November 2026 as not yet recruiting — a registration, not a result. This is the trial that tests whether the grade-2 breakthrough extends to higher grades.",
        ncts: ["NCT07940946"],
      },
      {
        status: "Phase 3",
        name: "VIGOR",
        text: "Vorasidenib as maintenance therapy vs placebo after first chemoradiation, in grade 2–3 IDH-mutant astrocytoma.",
        ncts: ["NCT06809322"],
      },
      {
        status: "Phase 3",
        name: "SIGMA — safusidenib",
        text: "A different IDH1-blocking drug, tested as maintenance after radiation/chemoradiation in grade 2/3 astrocytoma with high-risk features, and in grade 4 astrocytoma. The FDA gave it Fast Track status in August 2026 — an administrative designation that speeds review, not evidence that it helps.",
        ncts: ["NCT05303519"],
      },
      {
        status: "Early",
        name: "Ivosidenib and olutasidenib",
        text: "Earlier IDH-blocking drugs tested in glioma. The pattern across this drug class: activity concentrates in slower, non-enhancing tumors. Neither is FDA-approved for glioma.",
      },
    ],
  },
  {
    id: "oligodendroglioma",
    title: "Oligodendroglioma (grades 2–3)",
    standardCare: [
      {
        status: "Established",
        name: "Grade 2 — vorasidenib, or careful observation",
        text: "Vorasidenib is an approved option for grade 2 (see the astrocytoma card for the trial numbers), particularly with remaining tumor when chemoradiation is not preferred. For a completely removed, symptom-free grade 2 tumor, careful observation is also a guideline-supported option.",
      },
      {
        status: "Established",
        name: "Grade 3 — radiation + PCV chemotherapy",
        text: "PCV (procarbazine, lomustine, vincristine) with radiation is the combination with long-term survival proof in 1p/19q-codeleted tumors. Radiation + temozolomide is a gentler, reasonable alternative — but it has not been proven equal, and existing data favor PCV. Newer here means less toxic, not proven better.",
      },
    ],
    changed: [
      {
        status: "Established",
        name: "Vorasidenib approved for grade 2 — August 6, 2024",
        text: "The INDIGO approval covers grade 2 oligodendroglioma as well as astrocytoma — the first targeted therapy option for this type.",
        ncts: ["NCT04164901"],
      },
    ],
    testing: [
      {
        status: "Phase 3",
        name: "CODEL",
        text: "Radiation + PCV vs radiation + temozolomide in grade 2–3 oligodendroglioma. This trial has been running for many years and, as of November 2026, there is still no definitive readout — the basic question of which chemotherapy to pair with radiation is honestly unanswered.",
        ncts: ["NCT00887146"],
      },
      {
        status: "Phase 3",
        name: "SIGMA, Part 3 — safusidenib",
        text: "A single-arm part of the SIGMA trial testing safusidenib in remaining or recurrent grade 3 oligodendroglioma, in people whose only prior treatment was surgery (about 40 people). Single-arm means no comparison group.",
        ncts: ["NCT05303519"],
      },
      {
        status: "Phase 3",
        name: "HMPL-306",
        text: "Another IDH1/2-blocking drug vs placebo, in grade 2 IDH-mutant astrocytoma/oligodendroglioma with tumor remaining or returned after surgery. Listed in November 2026 as not yet recruiting.",
        ncts: ["NCT07912398"],
      },
    ],
  },
  {
    id: "meningioma",
    title: "Meningioma (grades 1–3)",
    standardCare: [
      {
        status: "Established",
        name: "Surgery, observation, and radiation — no approved drug",
        text: "Grade 1: surgery, observation after complete removal, radiation for remaining, recurrent, or inoperable tumors. Grade 2: surgery, with radiation often considered. Grade 3: surgery + radiation. There is no FDA-approved drug therapy for meningioma at all — everything below is research.",
      },
      {
        status: "Established",
        name: "Molecular features now set the grade",
        text: "Under WHO 2021 rules, a TERT promoter mutation and/or loss of both CDKN2A/B copies by itself makes a meningioma grade 3, whatever it looks like under the microscope. Molecular testing also decides eligibility for the matched-drug trial below.",
      },
    ],
    changed: [
      {
        status: "Phase 3",
        name: "NRG BN003 — is radiation after complete removal worth it in grade 2?",
        text: "This phase 3 trial compares observation vs radiation in newly diagnosed grade 2 meningioma after gross-total (complete) removal. It is testing a standard-care question, not a new drug — the answer will decide whether many people can safely skip radiation.",
      },
    ],
    testing: [
      {
        status: "Phase 2",
        name: "Alliance A071401 — drugs matched to the tumor's mutations",
        text: "An umbrella trial that assigns the drug by the tumor's genetic changes: a FAK inhibitor (GSK2256098) for NF2 changes, vismodegib for SMO/PTCH1, capivasertib for AKT/PI3K/PTEN, abemaciclib for CDK-pathway or NF2 changes. Entering requires molecular testing. Results so far are single-arm: in the FAK arm, 83% of grade 1 patients had no growth at 6 months (33% in grades 2/3); in the abemaciclib arm (grades 2/3), about 54% had no growth at 6 months. Honest caution: in slow-growing meningiomas, “no growth at 6 months” can partly reflect the tumor's natural pace, not the drug.",
        ncts: ["NCT02523014"],
      },
      {
        status: "Phase 2",
        name: "177Lu-DOTATATE — targeted radiation delivered as a drug",
        text: "A radioactive drug that homes to a receptor (SSTR2) on meningioma cells. In a single-arm Mayo Clinic study of 20 people with grade 2/3 meningiomas that had already exhausted surgery and radiation, 77.8% had no growth at 6 months, against a 26% historical benchmark; median time without growth was 11.5 months, and there were no grade 4/5 treatment side effects. Promising — but 20 people, no randomized comparison group, so it needs a randomized trial before it can be called proven.",
      },
    ],
  },
  {
    id: "diffuse-midline-glioma",
    title: "Diffuse midline glioma / DIPG (H3 K27-altered)",
    standardCare: [
      {
        status: "Established",
        name: "Radiation",
        text: "Radiation remains the only treatment proven to lengthen life in this disease. Median survival is still about 11–15 months — which is why the first drug approval below matters, and why its limits matter too.",
      },
    ],
    changed: [
      {
        status: "Established",
        name: "Dordaviprone (Modeyso) — accelerated approval, August 6, 2025",
        text: "Accelerated approval — confirmatory trial still running. The first drug ever approved for progressive H3 K27M diffuse midline glioma (age 1 and up). The approval rests on pooled results from 50 patients in 5 open-label, non-randomized studies: about 1 in 5 tumors shrank (response rate 20–22%), and responses lasted a median of roughly 10–11 months. There is no randomized survival data. Accelerated approval means the FDA judged the early evidence promising enough to allow use while a proper trial confirms benefit — it is not proof of benefit.",
      },
    ],
    testing: [
      {
        status: "Phase 3",
        name: "ACTION — the confirmatory trial",
        text: "Randomized, double-blind dordaviprone vs placebo in newly diagnosed H3 K27M diffuse glioma after radiation. Continued approval of dordaviprone depends on this trial.",
        ncts: ["NCT05580562"],
      },
      {
        status: "Early",
        name: "GD2 CAR-T cell therapy (Stanford)",
        text: "In a phase 1 study, 11 children and young adults with DIPG or spinal diffuse midline glioma were treated. Four tumors shrank by more than half (52%, 54%, 91%, 100%), and one complete response has lasted over 30 months. Every patient had tumor-inflammation side effects requiring intensive care. Eleven patients and no comparison group: striking, toxic, and not yet generalizable.",
        ncts: ["NCT04196413"],
      },
      {
        status: "Early",
        name: "Combinations, vaccines, and focused ultrasound",
        text: "Dordaviprone combined with everolimus (BIOMEDE 2.0), H3K27M vaccines, next-generation versions of dordaviprone, and focused ultrasound to temporarily open the blood-brain barrier are all in early testing. None is approved.",
        ncts: ["NCT05476939"],
      },
    ],
  },
  {
    id: "pediatric-low-grade-glioma",
    title: "Pediatric low-grade glioma",
    standardCare: [
      {
        status: "Established",
        name: "Dabrafenib + trametinib — first-line for BRAF V600E tumors",
        text: "In a randomized trial (110 children), 47% of tumors responded to this targeted pair vs 11% with standard chemotherapy, median time without growth was 20.1 vs 7.4 months, and severe side effects were far less common (47% vs 94%). This is the clearest success story on this page: targeted therapy genuinely displacing chemotherapy for BRAF-altered disease.",
      },
    ],
    changed: [
      {
        status: "Established",
        name: "Dabrafenib + trametinib approved — March 16, 2023",
        text: "The first FDA approval of a first-line drug treatment for childhood low-grade glioma (age 1 and up, BRAF V600E).",
      },
      {
        status: "Established",
        name: "Tovorafenib (Ojemda) — accelerated approval, April 23, 2024",
        text: "Accelerated approval — confirmatory trial still running. For relapsed or refractory pediatric low-grade glioma with a BRAF fusion/rearrangement or V600 mutation (age 6 months and up) — it covers fusions, where older BRAF drugs can backfire. In the single-arm FIREFLY-1 study, 51% of tumors responded (by RAPNO criteria) and responses lasted a median of 13.8 months. Single-arm: no comparison group.",
        ncts: ["NCT04775485"],
      },
    ],
    testing: [
      {
        status: "Phase 3",
        name: "LOGGIC / FIREFLY-2",
        text: "Tovorafenib vs standard chemotherapy as the first treatment for BRAF-altered pediatric low-grade glioma (about 418 children enrolled, per registry reporting; main results estimated around 2027). This trial confirms — or does not — both tovorafenib's benefit and whether targeted therapy should replace chemotherapy first-line.",
        ncts: ["NCT04775485"],
      },
      {
        status: "Phase 3",
        name: "Selumetinib first-line trials (ACNS1831 / ACNS1833)",
        text: "Selumetinib, a MEK-blocking drug, is being compared with carboplatin/vincristine chemotherapy as first treatment — one trial for NF1-associated tumors, one for non-NF1 tumors. In an earlier phase 2 study, about 36–40% of children had lasting partial responses. Selumetinib is not FDA-approved for low-grade glioma (it is approved for a different NF1 tumor type).",
      },
    ],
    note: "Still unknown in 2026: how long these targeted drugs should be taken, whether tumors rebound after stopping, and the long-term effects on growth, vision, and fertility. Those questions are open, and honest teams will say so.",
  },
  {
    id: "medulloblastoma",
    title: "Medulloblastoma",
    standardCare: [
      {
        status: "Established",
        name: "Surgery + craniospinal radiation + chemotherapy, sorted by molecular group",
        text: "Treatment is risk-adapted — by spread, what remains after surgery, and increasingly by molecular group: WNT, SHH, Group 3, Group 4. For infants, chemotherapy approaches that delay or avoid radiation. No new drug was approved in 2023–2026; the progress here is in sorting children more precisely, so treatment can be lightened where it is safe and intensified where it is not.",
      },
    ],
    changed: [
      {
        status: "Early",
        name: "A 9-group molecular risk map (2026 analysis)",
        text: "An analysis of 898 children across three large trials found no one chemotherapy backbone clearly better than another; carboplatin's benefit appeared only in certain molecular subgroups. The researchers propose 9 molecular risk groups. This is analysis and modeling — a map for future trials, not a new standard yet.",
      },
    ],
    testing: [
      {
        status: "Phase 2",
        name: "SJMB12 (St. Jude)",
        text: "Treatment matched to molecular group and risk: reduced craniospinal radiation (15 Gy) and reduced chemotherapy for low-risk WNT tumors; a targeted maintenance drug (vismodegib) added for skeletally mature SHH patients; extra chemotherapy drugs for higher-risk groups. About 660 patients; no results posted yet, with completion estimated around 2028.",
        ncts: ["NCT01878617"],
      },
      {
        status: "Early",
        name: "ACNS1422 — less radiation for low-risk WNT tumors",
        text: "Reduced-dose craniospinal radiation (18 Gy) plus reduced chemotherapy for low-risk WNT medulloblastoma. WNT tumors already have over 90% survival on standard therapy, so the goal is not a better cure — it is fewer late effects: thinking, hormones, hearing, and second cancers.",
      },
    ],
    note: "Two honest cautions from the research: SHH-blocking drugs can fuse children's growth plates, which is why their use is restricted to skeletally mature patients; and Group 3 medulloblastoma remains the worst-prognosis group, with no targeted standard treatment.",
  },
  {
    id: "ependymoma",
    title: "Ependymoma",
    standardCare: [
      {
        status: "Established",
        name: "Maximal surgery + focused radiation",
        text: "How completely the tumor is removed is the strongest factor anyone can influence. There is no standard targeted drug, and no drug was approved for ependymoma in 2023–2026.",
      },
      {
        status: "Established",
        name: "Molecular classification (WHO 2021)",
        text: "Ependymomas are now sorted by location and molecular type: ZFTA-fusion and YAP1-fusion above the tentorium; PFA (young children, worst outlook) vs PFB (older, favorable) at the back of the brain; and spinal types. DNA methylation profiling is the reference test. This changed diagnosis and trial sorting — not yet treatment.",
      },
    ],
    changed: [
      {
        status: "Didn't work",
        name: "ACNS0831 — adding maintenance chemotherapy after radiation",
        text: "This phase 3 trial tested radiation with vs without maintenance chemotherapy after surgery and found no difference in event-free survival between the two arms.",
      },
    ],
    testing: [
      {
        status: "Early",
        name: "What the molecular groups predict (E-HIT2000)",
        text: "In a pooled analysis of 228 molecularly annotated patients, 5-year survival differed sharply by type — PFB about 100%, ZFTA 86%, PFA 77% — and PFA tumors carrying extra risk markers did poorly (64%) regardless of how surgery went. Two large studies disagree on whether a CDKN2A deletion worsens ZFTA tumors; that point is not settled, and this page does not present it as settled.",
      },
      {
        status: "Early",
        name: "Targeted-drug trials — baskets, not a named drug",
        text: "There is no dedicated phase 3 targeted-drug trial for ependymoma. Testing happens through phase 1/2 basket and consortium trials (such as PNOC and COG studies that group tumors by molecular features). The practical step for families is molecular profiling of the tumor, plus a consortium-trial search — see Trials on this site.",
      },
    ],
  },
  {
    id: "brain-mets-lmd",
    title: "Brain metastases & leptomeningeal disease",
    standardCare: [
      {
        status: "Established",
        name: "Drugs that reach the brain + focused radiation",
        text: "For limited brain metastases, focused radiation (SRS) plus modern drugs that penetrate the brain — osimertinib for EGFR-mutant lung cancer, alectinib or lorlatinib for ALK-positive lung cancer, and others — have largely replaced whole-brain radiation. When whole-brain radiation is needed, hippocampal-avoidance technique plus memantine protects memory. This progress came from breast and lung cancer research, not primary brain-tumor research.",
      },
      {
        status: "Established",
        name: "Tucatinib combination — HER2-positive breast cancer brain metastases",
        text: "Tucatinib + trastuzumab + capecitabine lengthened survival in the HER2CLIMB trial (median 21.9 vs 17.4 months), including in people with active brain metastases. Note: that trial did not include leptomeningeal disease — the section below is a separate, harder problem.",
      },
    ],
    changed: [
      {
        status: "Phase 2",
        name: "TBCRC049 — tucatinib combination for leptomeningeal disease",
        text: "A single-arm study of 17 people with newly diagnosed HER2-positive leptomeningeal disease: median survival about 10 months, against a historical benchmark of about 4.4 months. Small and single-arm, with a historical comparison — promising, not established.",
        ncts: ["NCT03501979"],
      },
    ],
    testing: [
      {
        status: "Phase 2",
        name: "ETIC-LM",
        text: "Tucatinib + capecitabine + trastuzumab given into the spinal fluid (intrathecal), for HER2-positive leptomeningeal disease. The main measure is survival at 12 months.",
        ncts: ["NCT05800275"],
      },
      {
        status: "Early",
        name: "Trastuzumab deruxtecan (T-DXd)",
        text: "An established HER2 drug with documented responses inside the brain in trials and case series, including some leptomeningeal cases with prolonged control. For leptomeningeal disease specifically, the evidence is cohort- and case-level — not randomized.",
      },
    ],
    note: "Plainly: leptomeningeal disease remains one of the hardest situations in this field. Historical median survival in breast-cancer leptomeningeal disease is about 4–6 months, and no randomized trial has proven that chemotherapy given into the spinal fluid lengthens survival in solid-tumor leptomeningeal disease.",
  },
];

export interface AiItem {
  status: ResearchStatus;
  name: string;
  text: string;
}

export const aiItems: AiItem[] = [
  {
    status: "Established",
    name: "Methylation classification — the diagnosis itself",
    text: "A computer classifier (the Heidelberg/DKFZ classifier) sorts brain tumors into 82 types from their DNA methylation pattern. In prospective use across 1,104 cases, it changed the diagnosis in about 12% of cases. This is machine learning that did change care — by changing the diagnosis, and with it, treatment and trial eligibility.",
  },
  {
    status: "Early",
    name: "Sturgeon — a molecular answer during surgery",
    text: "Sturgeon combines rapid nanopore sequencing with a neural network to classify a tumor while the operation is still going on. In 25 surgeries, it returned the correct classification in 18 (72%) in under 90 minutes — and in 7 it said, in effect, “not confident enough” and gave no answer. That willingness to abstain is a safety feature. It is a proof-of-concept from a few centers, not a cleared diagnostic.",
  },
  {
    status: "Early",
    name: "Scan outlining (segmentation) — SAM and MedSAM",
    text: "Meta's Segment Anything Model (SAM), fine-tuned on medical images as MedSAM, can outline tumors on MRI in research benchmarks — whole-tumor overlap scores (Dice) around 0.85–0.90 on the curated BraTS dataset, close to specialized models at about 0.89–0.92. But a benchmark score on curated, pre-selected scans is not proof of benefit on real-world scans, and no segmentation score by itself shows a patient did better.",
  },
  {
    status: "Established",
    name: "FDA-cleared helper tools for scans",
    text: "A few AI imaging tools are FDA-cleared as assistive devices: Cortechs.ai NeuroQuant Brain Tumor (automated segmentation and measurements for gliomas, expanded in 2025–2026 to brain metastases and meningiomas), VBrain (cleared 2021 to help find and outline brain metastases for radiosurgery; 96.2% sensitivity for metastases 5 mm and larger in one assessment, with the physician required to review and edit), and Cercare Medical's Oncology Virtual Expert (cleared June 2026, semi-automated segmentation). “Cleared” means the FDA allows them to be sold as helpers — it is not proof they improve outcomes. No AI system is cleared to diagnose a brain tumor, choose a treatment, or declare progression on its own.",
  },
  {
    status: "Early",
    name: "ClinAgent GBM — Meta models at UTHealth Houston (a workflow pilot, not a treatment)",
    text: "Meta's academic partnership program (announced October 28, 2026; five universities; $2M in total funding from Meta) includes UTHealth Houston, where Dr. Xiaoqian Jiang's team runs Meta's open Muse Glimmer model on the university's own secure computers — patient data stays at the university and is not shared with Meta. Their ClinAgent GBM work tests whether agentic workflows can pull together a glioblastoma patient's scattered records — imaging, pathology, treatment records, notes — draft imaging follow-up summaries from paired MRI visits, and support brain-imaging segmentation. It is a pilot across 65 patient cases. Meta states explicitly that these are “initial workflow validation rather than clinical outcome measures.” It is not a treatment trial, not an FDA-cleared tool, and it has reported no patient outcomes.",
  },
  {
    status: "Early",
    name: "MedGemma — Google's open medical model",
    text: "MedGemma is a collection of open models for medical text and images that developers can download, fine-tune, and build on (first released May 2025; version 1.5, January 2026, added 3D CT/MRI volumes). Google positions it as a starting point that developers must validate for their own use. It is not FDA-cleared, it is not a medical device, and no validated glioblastoma application of it has been published.",
  },
  {
    status: "Early",
    name: "AI drug discovery — preclinical only",
    text: "AI tools are generating drug candidates faster: one AI platform ranked an existing drug (endoxifen) as a candidate worth lab-testing against glioblastoma, and an AI-designed molecule (ISM0387) has been named a preclinical candidate. Preclinical means cells and computers, not patients: no AI-designed or AI-prioritized drug has yet been given to a glioma patient in a reported trial, let alone shown to help.",
  },
];

export interface PipelineStat {
  value: string;
  label: string;
  means: string;
}

export const pipelineStats: PipelineStat[] = [
  {
    value: "579 recruiting · 171 opening soon",
    label: "studies filed under “glioma” on ClinicalTrials.gov",
    means: "The broadest net — every glioma type together. It is the biggest number here and the least specific.",
  },
  {
    value: "322 recruiting · 103 opening soon",
    label: "studies filed under “glioblastoma”",
    means: "The most-studied single brain tumor. For scale: counting only interventional studies (ones that test a treatment), a mid-November 2026 query found 278 recruiting — the headline count also includes imaging, supportive-care, and registry studies.",
  },
  {
    value: "65 recruiting · 17 opening soon",
    label: "studies filed under “meningioma”",
    means: "Fewer studies, for the most common brain tumor of all — one reason the matched-drug and radioligand trials on this page matter.",
  },
  {
    value: "40 recruiting · 12 opening soon",
    label: "studies filed under “medulloblastoma”",
    means: "A smaller pipeline for a mostly childhood tumor, concentrated in cooperative-group trials like SJMB12.",
  },
  {
    value: "Dozens — roughly 40–70 (estimate)",
    label: "diffuse midline glioma / DIPG studies recruiting",
    means: "An estimate, not a registry count: these trials are filed under at least six different condition terms (diffuse midline glioma, DIPG, brain stem gliomas, H3 K27M, glioma…), so no single search counts them all. Treat the range as an order of magnitude.",
  },
];

export interface MustKnowTrial {
  name: string;
  phase: string;
  who: string;
  why: string;
  ncts?: string[];
  honor?: boolean;
}

export const mustKnowTrials: MustKnowTrial[] = [
  {
    name: "GBM AGILE",
    phase: "Phase 2/3",
    who: "Newly diagnosed (MGMT-unmethylated) and recurrent glioblastoma",
    why: "The standing platform — new glioblastoma drugs are tested here first. It already gave a definitive “no” on regorafenib.",
    ncts: ["NCT03970447"],
  },
  {
    name: "AstroIDH and VIGOR (the vorasidenib follow-ons)",
    phase: "Phase 3",
    who: "IDH-mutant astrocytoma — AstroIDH: grades 3–4; VIGOR: grades 2–3 after chemoradiation",
    why: "Whether the grade-2 vorasidenib breakthrough extends to higher grades and combinations. (The original INDIGO trial, now complete, was NCT04164901.)",
    ncts: ["NCT07940946", "NCT06809322"],
  },
  {
    name: "ACTION",
    phase: "Phase 3",
    who: "Newly diagnosed H3 K27M diffuse glioma, after radiation",
    why: "The confirmatory trial on which dordaviprone's accelerated approval stands or falls.",
    ncts: ["NCT05580562"],
  },
  {
    name: "GD2 CAR-T (Stanford)",
    phase: "Phase 1",
    who: "H3K27M DIPG and spinal diffuse midline glioma — children and young adults",
    why: "Produced one durable complete response — and defines both the hope and the serious toxicity of cell therapy for this disease.",
    ncts: ["NCT04196413"],
  },
  {
    name: "Alliance A071401",
    phase: "Phase 2",
    who: "Progressive meningioma with an NF2, SMO, AKT/PI3K, or CDK-pathway change",
    why: "The mutation-matched template for a tumor with no approved drug. Requires molecular testing to enter.",
    ncts: ["NCT02523014"],
  },
  {
    name: "CODEL",
    phase: "Phase 3",
    who: "Grade 2–3 oligodendroglioma (1p/19q-codeleted)",
    why: "PCV vs temozolomide, each with radiation — the unanswered standard-of-care question for this disease.",
    ncts: ["NCT00887146"],
  },
  {
    name: "LOGGIC / FIREFLY-2",
    phase: "Phase 3",
    who: "First-line, BRAF-altered pediatric low-grade glioma",
    why: "Confirms (or not) tovorafenib, and settles targeted therapy vs chemotherapy as the first treatment.",
    ncts: ["NCT04775485"],
  },
  {
    name: "SJMB12",
    phase: "Phase 2",
    who: "Newly diagnosed medulloblastoma, ages 3–39, sorted by molecular subgroup",
    why: "The molecular risk-adapted template — less radiation for WNT tumors, targeted maintenance for SHH.",
    ncts: ["NCT01878617"],
  },
  {
    name: "SURVIVE (SurVaxM)",
    phase: "Phase 3",
    who: "Newly diagnosed glioblastoma",
    why: "Know it because families will see the headlines: it missed its primary endpoint in October 2026 (topline results).",
    honor: true,
  },
  {
    name: "SIGMA (safusidenib)",
    phase: "Phase 3",
    who: "IDH1-mutant grade 2–4 glioma, including grade 3 oligodendroglioma",
    why: "The next IDH-blocking drug that could broaden — or confirm — the class beyond vorasidenib.",
    ncts: ["NCT05303519"],
    honor: true,
  },
];

export interface ResearchSource {
  name: string;
  note: string;
  url: string;
}

export const researchSources: ResearchSource[] = [
  {
    name: "FDA — Drug Trials Snapshot: Voranigo (vorasidenib)",
    note: "Traditional approval, August 6, 2024, for grade 2 IDH-mutant astrocytoma or oligodendroglioma after surgery; INDIGO trial, NCT04164901.",
    url: "https://www.fda.gov/drugs/drug-trials-snapshots/drug-trials-snapshots-voranigo",
  },
  {
    name: "FDA — Accelerated approval: tovorafenib",
    note: "April 23, 2024, for relapsed/refractory BRAF-altered pediatric low-grade glioma; FIREFLY-1, NCT04775485.",
    url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-grants-accelerated-approval-tovorafenib-patients-relapsed-or-refractory-braf-altered-pediatric",
  },
  {
    name: "AJMC — FDA approves dordaviprone (August 6, 2025)",
    note: "First systemic therapy for progressive H3 K27M diffuse midline glioma — accelerated approval on pooled single-arm data; confirmatory ACTION trial, NCT05580562.",
    url: "https://www.ajmc.com/view/fda-approves-dordaviprone-as-first-and-only-treatment-for-aggressive-form-of-glioma",
  },
  {
    name: "ClinicalTrials.gov — GBM AGILE, NCT03970447",
    note: "The adaptive phase 2/3 platform trial for glioblastoma; check the registry for the arms currently enrolling.",
    url: "https://clinicaltrials.gov/study/NCT03970447",
  },
  {
    name: "GBM AGILE regorafenib results — Journal of Clinical Oncology, 2026 (via Cancer Therapy Advisor)",
    note: "Regorafenib showed no survival benefit over control in newly diagnosed or recurrent glioblastoma, contradicting the earlier small REGOMA trial.",
    url: "https://www.cancertherapyadvisor.com/news/gbm-agile-regorafenib-survival-glioblastoma/",
  },
  {
    name: "ClinicalTrials.gov — DCVax-L, NCT00045968",
    note: "Registry record for the phase 3 dendritic-cell vaccine trial; the JAMA Oncology 2023 report used matched external controls, not the trial's own placebo arm.",
    url: "https://clinicaltrials.gov/study/NCT00045968",
  },
  {
    name: "SurVaxM SURVIVE topline results — October 2026 (secondary reporting)",
    note: "Sponsor/center release reporting that SURVIVE missed its primary endpoint; full peer-reviewed data not yet available — flagged as preliminary on this page.",
    url: "https://nrb.bg/en/mimivax-brain-cancer-vaccine-misses-key-survival-goal/",
  },
  {
    name: "Stupp et al. — EF-14 TTFields final analysis, 2017 (PMC)",
    note: "Randomized phase 3, 695 patients: TTFields + temozolomide, median survival 20.9 vs 16.0 months.",
    url: "http://pmc.ncbi.nlm.nih.gov/articles/PMC5463722/",
  },
  {
    name: "Capper et al. — DNA methylation-based classification of CNS tumors, Nature, 2018",
    note: "The Heidelberg classifier: 82 tumor classes; prospective use changed the diagnosis in about 12% of 1,104 cases.",
    url: "https://pubmed.ncbi.nlm.nih.gov/29539639/",
  },
  {
    name: "Vermeulen et al. — Sturgeon, Nature, 2023",
    note: "Rapid intraoperative molecular classification from nanopore methylation sequencing — correct in 18 of 25 surgeries, abstaining in 7.",
    url: "https://www.nature.com/articles/s41586-023-06615-2",
  },
  {
    name: "Meta Research — How American universities are using AI models from Meta, October 28, 2026",
    note: "Primary source for the five-university partnership, including UTHealth Houston's ClinAgent GBM workflow pilot (65 cases; “initial workflow validation rather than clinical outcome measures”).",
    url: "https://research.meta.ai/blog/supporting-medical-scientific-research",
  },
  {
    name: "Cortechs.ai — NeuroQuant expansion, Applied Radiology, 2025–2026",
    note: "FDA-cleared automated brain-tumor segmentation and volumetrics, expanded to brain metastases and meningiomas. Vendor/trade reporting.",
    url: "https://www.appliedradiology.com/news/cortechs-ai-expands-neuroquant-to-revolutionize-brain-tumor-imaging-with-ai",
  },
  {
    name: "Cercare Oncology Virtual Expert — FDA clearance K260316, June 2026",
    note: "Semi-automated brain-tumor segmentation, cleared via 510(k); validated in about 100 patients (Dice 0.82).",
    url: "https://ascoai.org/articles/2026/06/fda-clears-ai-module-for-brain-tumor-segmentation/",
  },
  {
    name: "VBrain assessment — Radiation Oncology, 2023",
    note: "FDA-cleared brain-metastases detection/contouring aid for radiosurgery: 96.2% sensitivity for metastases 5 mm and larger; assistive use only.",
    url: "https://ro-journal.biomedcentral.com/articles/10.1186/s13014-023-02246-z",
  },
  {
    name: "ClinicalTrials.gov — condition searches, November 2026",
    note: "Source of the pipeline counts on this page: glioma, glioblastoma, meningioma, and medulloblastoma recruiting / not-yet-recruiting facets, read November 26–27, 2026.",
    url: "https://clinicaltrials.gov/search?cond=Glioma",
  },
  {
    name: "Management of low-grade gliomas — review, Cancer Journal / PMC, 2025",
    note: "Grade 3 recommendations, PCV vs temozolomide, and the still-unanswered CODEL question (NCT00887146).",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11801446/",
  },
];
