// Report to Road: the structured extraction of a pathology report,
// and the sample report the page demos with. The raw report text is
// NEVER stored — only this extraction, and only on the device
// (key deliberately NOT in SYNC_KEYS, same rule as the scan library).

export const REPORT_ROAD_KEY = "ct-report-road";

export interface RoadMarker {
  name: string;
  finding: string;
}

export interface RoadMissing {
  item: string;
  why: string;
}

export interface RoadExtraction {
  tumorType: string;
  grade: string;
  summary: string;
  markers: RoadMarker[];
  missing: RoadMissing[];
  questions: string[];
}

// Which Atlas node a report points at, matched on the words reports
// actually use. Returns the node title as printed in the Atlas.
export function matchAtlasNode(x: RoadExtraction): string {
  const t = `${x.tumorType} ${x.grade}`.toLowerCase();
  if (t.includes("glioblastoma") || t.includes("gbm")) return "Glioblastoma (GBM)";
  if (t.includes("meningioma")) return "Meningioma";
  if (t.includes("metasta")) return "Brain metastases";
  if (
    t.includes("glioma") ||
    t.includes("astrocytoma") ||
    t.includes("oligodendroglioma")
  )
    return "Glioma — astrocytoma / oligodendroglioma";
  if (t.includes("grade 4") || t.includes("grade iv")) return "The grade 4 path";
  if (t.includes("grade 3") || t.includes("grade iii")) return "The grade 3 path";
  if (t.includes("grade 2") || t.includes("grade ii")) return "The grade 2 path";
  if (t.includes("grade 1") || t.includes("grade i")) return "The grade 1 path";
  return "The answers are in: type, grade, markers";
}

// Fictional sample pathology report, written for this page. GBM,
// IDH-wildtype, MGMT unmethylated, individual markers tested but NO
// comprehensive genomic profiling panel — so the extraction has real
// findings to surface and one real gap to catch.
export const SAMPLE_PATHOLOGY = `SURGICAL PATHOLOGY REPORT (SAMPLE — FICTIONAL)
Specimen: Right frontal lobe tumor, resection.
Patient: SAMPLE, for demonstration only.

FINAL DIAGNOSIS:
Glioblastoma, IDH-wildtype, CNS WHO grade 4.

MICROSCOPIC DESCRIPTION:
Cellular malignant glioma with microvascular proliferation and areas of necrosis. Mitotic activity is brisk. Ki-67 proliferation index approximately 25%.

MOLECULAR STUDIES:
IDH1 R132H immunohistochemistry: negative (no mutation detected). Sequencing confirms IDH-wildtype status.
MGMT promoter methylation (PCR): UNMETHYLATED.
EGFR amplification: PRESENT by FISH.
TERT promoter mutation: PRESENT (C228T).
ATRX expression: retained.
1p/19q: intact (no codeletion).

COMMENT:
Findings are diagnostic of glioblastoma, IDH-wildtype, CNS WHO grade 4. Individual molecular markers as above. No broader genomic panel was performed on this specimen.`;
