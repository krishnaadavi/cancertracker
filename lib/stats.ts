// US brain tumor statistics — authoritative sources only, each figure
// carries its source and period. Checked Nov 25, 2026.
// Key distinction this page exists to make: "brain cancer" headlines count
// only malignant tumors (~25k/yr); ALL primary brain & CNS tumors,
// including benign/non-malignant, are roughly four times that (~98k/yr).

export interface StatFigure {
  value: string;
  label: string;
  means: string;
  source: string;
}

export const headlineStats: StatFigure[] = [
  {
    value: "24,740",
    label: "malignant (cancerous) brain or spinal cord tumors estimated to be diagnosed in the US in 2026",
    means:
      "This is the number most headlines mean by 'brain cancer.' It counts only malignant tumors, in adults and children — about 1% of all new cancers in the US each year.",
    source: "American Cancer Society, Key Statistics for Brain and Spinal Cord Tumors (2026 estimates)",
  },
  {
    value: "~98,000 per year",
    label: "primary brain & other CNS tumors of ALL kinds diagnosed per year (average, 2018–2022)",
    means:
      "Count benign (non-malignant) tumors too and the picture is about four times bigger: 489,718 primary brain and CNS tumors were reported in the US over the five years 2018–2022. Most brain tumors are not cancer — but in the skull, even a benign tumor can be serious because there is no spare room.",
    source: "CBTRUS Statistical Report, Neuro-Oncology 2025 (Price et al.), data 2018–2022",
  },
  {
    value: "~73%",
    label: "of primary brain & CNS tumors are non-malignant (benign)",
    means:
      "Roughly three in four of these tumors are non-malignant; about one in four (~27%) is malignant. 'Benign' does not mean 'ignore it' — location decides how serious any brain tumor is.",
    source: "CBTRUS Statistical Reports (2017–2021 / 2018–2022 data)",
  },
  {
    value: "18,350",
    label: "deaths from brain and spinal cord cancers estimated in the US in 2026",
    means:
      "Malignant brain tumors are uncommon but disproportionately deadly, which is why the deaths figure is high next to the new-cases figure. These are population estimates, not a prediction for any one person.",
    source: "American Cancer Society (2026 estimates)",
  },
];

export const typeStats: StatFigure[] = [
  {
    value: "41.4%",
    label: "of all primary brain & CNS tumors are meningiomas — the most common type overall",
    means:
      "Meningiomas grow from the membranes around the brain, and most are non-malignant and slow-growing. They are also the biggest reason overall brain tumor counts are so much higher than 'brain cancer' counts.",
    source: "CBTRUS Statistical Report (2018–2022 data)",
  },
  {
    value: "14.0% of all tumors · 51.5% of malignant tumors",
    label: "are glioblastoma (GBM) — the most common malignant type",
    means:
      "More than half of all malignant primary brain tumors are glioblastoma. That is why GBM dominates research, trials, and the hardest conversations — and why this site gives it its own pathway.",
    source: "CBTRUS Statistical Report 2025 (2018–2022 data)",
  },
  {
    value: "22.9%",
    label: "of all primary brain & CNS tumors are gliomas, taken together",
    means:
      "Gliomas — astrocytomas, oligodendrogliomas, glioblastomas and relatives — are the main family of tumors that grow into brain tissue itself, which is why their treatment is a sequence rather than a single operation.",
    source: "CBTRUS Statistical Report 2025 (2018–2022 data)",
  },
];

export const contextStats: StatFigure[] = [
  {
    value: "Higher in females overall; higher in males for gliomas",
    label: "who gets these tumors",
    means:
      "Overall incidence is higher in females, driven by meningiomas. For gliomas — including glioblastoma — incidence is higher in males. Both patterns hold across the CBTRUS registry data.",
    source: "CBTRUS Statistical Report 2025 (2018–2022 data)",
  },
  {
    value: "34.8% vs 91.7%",
    label: "average 5-year relative survival: malignant vs non-malignant primary brain & CNS tumors",
    means:
      "Read this carefully: these are averages across dozens of very different tumor types, ages, and grades. A grade 1 meningioma and a glioblastoma are both in these numbers. Your team's estimate for your specific type, grade, and markers is the only one that applies to you — population survival is context, not a forecast.",
    source: "CBTRUS / SEER data summarized in the CBTRUS Statistical Report 2025",
  },
  {
    value: "Among the most common cancers in children",
    label: "brain & spinal cord tumors in childhood",
    means:
      "Primary brain and spinal cord tumors are one of the most common cancer groups in children — roughly a quarter of childhood cancers — and the types and treatments differ from adult tumors, which is why pediatric programs are listed separately in our Centers directory.",
    source: "American Cancer Society / CBTRUS summaries",
  },
];

export const statSources = [
  {
    name: "American Cancer Society — Key Statistics for Brain and Spinal Cord Tumors",
    note: "2026 estimates: 24,740 malignant tumors diagnosed; 18,350 deaths. (The 2025 edition estimated 24,820 cases and 18,330 deaths — estimates are revised each year.)",
    url: "https://amp.cancer.org/content/dam/CRC/PDF/Public/9802.00.pdf",
  },
  {
    name: "CBTRUS Statistical Report — Price et al., Neuro-Oncology, 2025",
    note: "Primary brain and other CNS tumors diagnosed in the United States in 2018–2022: 489,718 tumors; meningioma 41.4% of all tumors; glioblastoma 14.0% of all and 51.5% of malignant tumors; gliomas 22.9% of all tumors.",
    url: "https://www.cancer.gov/types/brain/hp/adult-brain-treatment-pdq",
  },
  {
    name: "National Cancer Institute (NCI) — Adult Central Nervous System Tumors Treatment (PDQ®)",
    note: "Cites the ACS 2025 estimates (24,820 new cases; 18,330 deaths) and treatment overviews used across this site.",
    url: "https://www.cancer.gov/types/brain/hp/adult-brain-treatment-pdq",
  },
];
