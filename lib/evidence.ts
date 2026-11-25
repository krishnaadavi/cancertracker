// Evidence & Research: topics families research, graded honestly.
// Grades: Established (human evidence supports clinical use),
// Emerging (real research, human proof not there yet),
// Unproven/risky (claims ahead of evidence, or real risks unsupervised).
// Sources are primary/authoritative: peer-reviewed trials and reviews
// (PubMed/PMC), NCI, and clinical guidelines. Checked Nov 25, 2026.

export type Grade = "Established" | "Emerging" | "Unproven / risky";

export interface EvidenceSource {
  name: string;
  year: string;
  note: string;
  url: string;
}

export interface EvidenceTopic {
  id: string;
  title: string;
  grade: Grade;
  gradeWhy: string;
  question: string;
  found: string[];
  notFound: string[];
  risks: string[];
  means: string;
  full: boolean;
  sources: EvidenceSource[];
}

export const evidenceTopics: EvidenceTopic[] = [
  {
    id: "keto",
    title: "Ketogenic diet & brain tumors (especially glioblastoma)",
    grade: "Emerging",
    gradeWhy:
      "Strong animal rationale and human feasibility data — but no randomized human trial has shown a survival benefit, and there is no phase III trial. Promising is not proven.",
    question:
      "The idea: many glioma cells rely heavily on glucose and handle ketones poorly, so a very-low-carbohydrate, high-fat ketogenic diet — lower glucose, higher ketones — might pressure the tumor while normal brain burns ketones. It is the most-researched diet question in this field, which is exactly why its limits are worth stating precisely.",
    found: [
      "In animal glioma models, ketogenic and calorie-restricted diets slowed tumor growth in many (not all) studies, sometimes enhancing radiation or other therapy.",
      "In people, small studies show the diet is feasible alongside standard treatment: the ERGO pilot (20 patients, recurrent glioblastoma, 2014) found it safe and tolerable, with ketosis reached by most patients.",
      "The GLAD study (Neurology, 2021; 25 patients with glioma) showed an 8-week ketogenic/intermittent-fasting program produced real metabolic change — ketones measurably rose in the brain itself, including in tumor tissue.",
      "Steroid context families should know: dexamethasone, the steroid used for brain swelling, raises blood sugar in a large share of patients (reported in up to ~72% in one guideline review). That glucose pressure is part of why metabolic approaches attract interest — and also why diet changes interact with steroid management and belong in the team's hands.",
    ],
    notFound: [
      "No proven survival benefit in humans. ERGO's own conclusion: feasible and safe, but 'probably no significant clinical activity' as a single agent in recurrent disease.",
      "The randomized ERGO2 trial (2020) found no improvement in progression-free or overall survival from adding a short calorie-restricted ketogenic/fasting schedule to re-irradiation — though patients who achieved lower glucose on the diet day did better in an exploratory analysis, a hypothesis, not a result to act on alone.",
      "Systematic reviews agree: small, varied studies (often 6–29 patients), no phase III trial, efficacy unproven. Eye-catching survival numbers online usually come from tiny adherent subgroups compared with historical averages — that comparison cannot prove the diet caused the difference.",
    ],
    risks: [
      "Weight loss during treatment, when reserves matter — several trials record meaningful weight loss",
      "Harder blood-sugar management alongside steroids; dangerous if diabetes medicines are in the picture and doses are not adjusted by a clinician",
      "Constipation, fatigue, kidney stones, and nutrient gaps on long-term strict keto",
      "The biggest risk is substitution: keto used instead of, or delaying, radiation/chemotherapy that has proven benefit",
    ],
    means:
      "If your family wants to explore keto, the evidence supports doing it the way the trials did: as an add-on to full standard treatment, supervised by the neuro-oncology team and a dietitian, with weight and blood sugar watched. It does not support the claim — anywhere on the internet — that keto is proven to slow human brain cancer.",
    full: true,
    sources: [
      {
        name: "Rieger et al. — ERGO pilot study, International Journal of Oncology",
        year: "2014",
        note: "20 patients with recurrent glioblastoma: ketogenic diet feasible and safe; no significant single-agent activity. NCT00575146.",
        url: "https://pmc.ncbi.nlm.nih.gov:443/articles/PMC4063533/",
      },
      {
        name: "Voss et al. — ERGO2 randomized trial, Int. J. Radiation Oncology Biology Physics",
        year: "2020",
        note: "50 patients, recurrent malignant glioma: calorie-restricted ketogenic diet + intermittent fasting with re-irradiation was feasible and induced ketosis, but did not improve PFS or OS. NCT01754350.",
        url: "https://pubmed.ncbi.nlm.nih.gov/32619561/",
      },
      {
        name: "Schreck et al. — GLAD trial, Neurology",
        year: "2021",
        note: "25 glioma patients, 8-week ketogenic/intermittent-fasting diet: feasible, with measurable ketone increases in brain and tumor tissue. NCT02286167.",
        url: "https://pubmed.ncbi.nlm.nih.gov/34233941/",
      },
      {
        name: "Schwartz et al. — ketogenic/caloric-restricted diets in malignant gliomas, systematic review, Clinical Nutrition",
        year: "2018",
        note: "24 preclinical + early clinical studies: preclinical benefit, clinical data safe/feasible but insufficient to conclude efficacy.",
        url: "https://www.clinicalnutritionjournal.com/article/S0261-5614(18)32519-6/abstract",
      },
      {
        name: "Alberta Health Services — Dexamethasone in High-Grade Gliomas, Clinical Practice Guideline CNS-011",
        year: "2021",
        note: "Steroid side-effect review, including hyperglycemia reported in up to 72% of patients with primary brain tumors receiving dexamethasone.",
        url: "https://albertahealthservices.ca/assets/info/hp/cancer/if-hp-cancer-guide-cns011-dexamethasone.pdf",
      },
    ],
  },
  {
    id: "fasting",
    title: "Fasting & fasting-mimicking diets",
    grade: "Emerging",
    gradeWhy:
      "Mostly preclinical, plus early human feasibility work — often combined with ketogenic diets, so the two are hard to separate. Human efficacy is untested, and unsupervised fasting during treatment carries concrete risks.",
    question:
      "Short periods of fasting, or diets designed to mimic fasting (very low calorie / low protein for a few days), are proposed to stress tumor cells while making normal cells more resistant to chemotherapy. Families usually meet this idea through glioblastoma stories online — here is what the studies actually are.",
    found: [
      "Preclinical glioma work (cells and animals) shows fasting cycles can slow growth and, in some models, sensitize tumors to chemotherapy and radiation.",
      "Human data are feasibility data: in the GLAD study, two fasting days a week were built into an 8-week ketogenic program for glioma patients — demanding but completable (84% finished), with measurable metabolic effects.",
      "ERGO2 built 3 fasting days into a 9-day cycle alongside re-irradiation: ketosis was achieved, the schedule was tolerated, and no severe diet-attributed adverse events occurred — but survival endpoints did not improve.",
      "A small prospective case series (10 glioblastoma patients, 2022) found repeated 5–7 day fasts combined with a ketogenic diet could be sustained for months — alongside considerable weight loss (about 11% of body weight on average).",
    ],
    notFound: [
      "No human trial has shown fasting or fasting-mimicking diets improve survival, slow progression, or shrink brain tumors",
      "No established schedule: studies use 2-day, 3-day, and 5–7-day fasts, at different treatment phases — there is no 'the' fasting protocol for brain tumors",
      "Almost all human data mix fasting with ketogenic diets and standard therapy at the same time, so any effect of fasting alone is unknown",
    ],
    risks: [
      "Weight and muscle loss during radiation/chemotherapy, when the body needs reserves to heal and tolerate treatment — the clearest documented harm signal",
      "Blood-sugar crashes when fasting meets diabetes medication or steroids — a combination that requires clinician management, not improvisation",
      "Dehydration, lightheadedness, and falls — already a risk group for falls",
      "Fasting around surgery or procedures without telling the team (anesthesia and wound healing are affected)",
    ],
    means:
      "Fasting during brain-tumor treatment is a clinical-trial question, not a home experiment. If it matters to your family, ask the team about supervised studies (search Trials on this site) — and never fast quietly alongside treatment: tell the team, because they dose steroids, sugar, and chemotherapy around what you eat.",
    full: true,
    sources: [
      {
        name: "Schreck et al. — GLAD trial, Neurology",
        year: "2021",
        note: "Ketogenic diet with 2 fasting days/week in 25 glioma patients: feasible, metabolically active; an efficacy trial it was not designed to be. NCT02286167.",
        url: "https://pubmed.ncbi.nlm.nih.gov/34233941/",
      },
      {
        name: "Voss et al. — ERGO2 randomized trial, Int. J. Radiation Oncology Biology Physics",
        year: "2020",
        note: "Ketogenic diet + 3-day fasts with re-irradiation in recurrent glioma: feasible, no survival benefit shown. NCT01754350.",
        url: "https://pubmed.ncbi.nlm.nih.gov/32619561/",
      },
      {
        name: "Phillips et al. — Combined fasting + ketogenic strategy in glioblastoma, prospective case series",
        year: "2022",
        note: "10 patients sustained repeated prolonged fasts with a ketogenic diet for ~5–6 months; mean weight loss ~11%; mild adverse effects; feasibility only.",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9586748/",
      },
    ],
  },
  {
    id: "ttfields",
    title: "TTFields (Optune) — the device therapy",
    grade: "Established",
    gradeWhy:
      "The strongest human evidence on this page: a large randomized phase III trial showed a survival benefit, and TTFields is FDA-approved for newly diagnosed glioblastoma with temozolomide. Established for that setting — not a diet, and not for every tumor or stage.",
    question:
      "TTFields (Tumor Treating Fields, brand name Optune) are low-intensity alternating electric fields, worn on the scalp via arrays, that disrupt cancer-cell division. Families ask about it in the same breath as diets — it belongs in a different evidence class entirely.",
    found: [
      "EF-14, a randomized phase III trial in 695 patients with newly diagnosed glioblastoma (Stupp et al., JAMA 2017): adding TTFields to maintenance temozolomide improved median progression-free survival (6.7 vs 4.0 months) and median overall survival (20.9 vs 16.0 months); 5-year survival was 13% vs 5%.",
      "FDA-approved for newly diagnosed glioblastoma (with temozolomide) since 2015, and also for recurrent glioblastoma — approval followed the trial evidence, not the other way around.",
      "Benefit tracks with wear time in trial analyses — the device is generally used 18+ hours a day, which is a real lifestyle commitment and part of an honest conversation about it.",
    ],
    notFound: [
      "Not established for other tumor types or as a replacement for surgery/radiation/chemotherapy — its proven place is alongside temozolomide after chemoradiation in newly diagnosed glioblastoma",
      "Main side effect is skin irritation under the arrays; it does not work for everyone, and trial averages are not individual predictions",
    ],
    risks: [
      "Skin breakdown under the arrays if not managed",
      "The practical burden: shaved scalp, carrying the device, near-constant wear — support and honest expectations matter",
    ],
    means:
      "If glioblastoma is the diagnosis and TTFields has not been mentioned, it is a legitimate, evidence-based question for the neuro-oncology team — the Atlas covers how it fits the treatment sequence. This is the standard the other entries on this page have not yet met.",
    full: false,
    sources: [
      {
        name: "Stupp et al. — EF-14 final analysis, JAMA",
        year: "2017",
        note: "Randomized phase III, 695 patients: TTFields + temozolomide vs temozolomide alone — median OS 20.9 vs 16.0 months; PFS 6.7 vs 4.0 months.",
        url: "https://www.novocure.com/journal-american-medical-association-jama-publishes-pivotal-phase-3-data-optune-plus-temozolomide",
      },
    ],
  },
  {
    id: "supplements-cannabis",
    title: "Supplements & cannabis — a caution entry",
    grade: "Unproven / risky",
    gradeWhy:
      "Widely used, heavily marketed, and — as cancer treatments — without human evidence of benefit. Some cannabinoid medicines are legitimately approved for symptoms (nausea), which is a different claim from treating the tumor.",
    question:
      "Surveys find complementary products are very common among glioma patients — high-dose antioxidants, curcumin, cannabis/CBD oils, and more, often undisclosed to the team. This entry is short on purpose: the honest summary is short.",
    found: [
      "NCI's PDQ review: the FDA has not approved cannabis as a treatment for cancer or any other medical condition; approved cannabinoid drugs (dronabinol, nabilone) exist for chemotherapy-related nausea and vomiting — a symptom use, not a tumor treatment.",
      "In the lab and in animals, cannabinoids can kill glioma cells — a finding repeated for decades that has not translated into demonstrated benefit in people; human glioma cannabinoid studies are tiny pilots focused on safety.",
      "A scoping review of complementary/alternative medicine in glioma (2021) concluded Level I/II evidence is lacking across nearly all of these modalities, while some (carbogen, hypocupremia therapy) showed no benefit with real toxicity.",
    ],
    notFound: [
      "No supplement or cannabis product has been shown in human trials to shrink brain tumors, slow them, or extend survival",
      "No evidence that 'natural' means safe alongside treatment — antioxidants during radiation are a standing theoretical concern precisely because radiation works partly through oxidative damage",
    ],
    risks: [
      "Interactions: supplements and cannabis products can interact with anti-seizure medicines, temozolomide, and steroids — and with sedation and fall risk",
      "Product variability: unregulated oils and supplements vary in dose and contents, and some are contaminated",
      "Cost and substitution: money and hope spent here sometimes displace treatments with proven benefit",
      "Not telling the team — the most fixable risk on this page. Bring the bottles (or photos of the labels) to the appointment",
    ],
    means:
      "Treat every supplement and cannabis product like a medicine: name it to the team, check it against the medication list, and judge tumor-treatment claims by the standard on this page — human trials, or it is a hope, not a treatment. Symptom uses (nausea, appetite, sleep) are a legitimate conversation to have openly with the team.",
    full: false,
    sources: [
      {
        name: "National Cancer Institute — Cannabis and Cannabinoids (PDQ®)",
        year: "updated regularly",
        note: "FDA has not approved cannabis as a cancer treatment; approved cannabinoid drugs target side effects such as chemotherapy nausea. Human anti-tumor evidence is limited to small pilots.",
        url: "https://www.cancer.gov/about-cancer/treatment/cam/hp/cannabis-pdq?cid=eb_govdel_esp",
      },
      {
        name: "Complementary and Alternative Medicine for Gliomas — scoping review (PubMed)",
        year: "2021",
        note: "Across 18 papers + 4 abstracts on CAM in glioma: Level I/II survival evidence lacking for nearly all modalities; further rigorous study warranted.",
        url: "https://pubmed.ncbi.nlm.nih.gov/33940275/",
      },
    ],
  },
];
