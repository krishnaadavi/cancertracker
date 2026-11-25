// The Pathway Atlas: 32 curated nodes, defined as data so new pathways slot
// in without redesign. Content follows docs/pathway-atlas-spec-2026-11-23.md.
// Pathways describe what commonly happens and what teams commonly discuss —
// never a prediction for a specific person.

export type NodeKind = "question" | "branch" | "deep-dive" | "segue" | "info";

export interface AtlasLink {
  to: string;
  label: string;
}

export interface AtlasNode {
  id: string;
  kind: NodeKind;
  section: string; // breadcrumb section label
  title: string;
  intro: string;
  body: string[];
  phases?: string[];
  recovery?: string;
  risks?: string[];
  questions: string[];
  terms: string[]; // glossary term names to link
  links: AtlasLink[]; // branches / segues from here
  reading?: { label: string; url: string }[];
  guideId?: string; // for type nodes: open the curated guide on My Page
}

const NCI_BRAIN = {
  label: "NCI — Adult brain tumor treatment overview",
  url: "https://www.cancer.gov/types/brain/patient/adult-brain-treatment-pdq",
};
const NCI_TYPES = {
  label: "NCI — Brain and spinal cord tumors",
  url: "https://www.cancer.gov/types/brain",
};
const ABTA = { label: "American Brain Tumor Association", url: "https://www.abta.org" };
const NBTS = { label: "National Brain Tumor Society", url: "https://braintumor.org" };
const MEDLINE_BRAIN = {
  label: "MedlinePlus — Brain cancer",
  url: "https://medlineplus.gov/braincancer.html",
};
const NCCN_PATIENTS = {
  label: "NCCN — Guidelines for patients",
  url: "https://www.nccn.org/guidelines-for-patients",
};

export const atlasNodes: AtlasNode[] = [
  // ---------- Door 1: start from a question ----------
  {
    id: "q-benign",
    kind: "question",
    section: "Start from a question",
    title: "Can a brain tumor be benign?",
    intro: "Yes — many can. But 'benign' works differently in the brain.",
    body: [
      "Many brain tumors are benign: most meningiomas, pituitary adenomas, and grade 1 gliomas grow slowly and do not spread into nearby tissue the way malignant tumors do.",
      "The catch is location. The skull has no spare room, so even a slow, non-spreading tumor matters by where it sits and what it presses on. A benign tumor in the wrong spot can cause real symptoms and still need treatment or close watching.",
      "That is why teams talk about type, grade, and location together — 'benign' alone does not settle the plan.",
    ],
    questions: [
      "What type is it, and what grade?",
      "Where exactly is it, and what does that part of the brain do?",
      "Are we treating it, or watching it with scans?",
    ],
    terms: ["Benign and malignant", "Brain tumor", "Grade (tumor grade)"],
    links: [
      { to: "type-meningioma", label: "Meningioma — often benign" },
      { to: "q-grade", label: "What does grade mean?" },
      { to: "grade-1", label: "The grade 1 path" },
    ],
    reading: [NCI_TYPES, ABTA],
  },
  {
    id: "q-grade",
    kind: "question",
    section: "Start from a question",
    title: "What does grade mean?",
    intro: "Grades 1–4 describe how fast the cells grow. Grade is not stage.",
    body: [
      "Brain tumors are graded 1 to 4 by how the cells look under the microscope and how fast they are likely to grow and spread into nearby tissue. Grade 1 is the slowest and often well-contained; grade 4 is the fastest and most infiltrative.",
      "Unlike most cancers, brain tumors are almost never described by stage. If you hear 'stage 4 brain cancer,' it usually means grade 4 — worth gently clarifying with the team, because grade and markers (like IDH and MGMT) are what actually drive the plan.",
    ],
    questions: [
      "What grade is this tumor, and how was that decided?",
      "Which markers were tested, and are results still pending?",
      "What does this grade usually mean for the treatment sequence?",
    ],
    terms: ["Grade (tumor grade)", "WHO classification", "Molecular markers"],
    links: [
      { to: "grade-1", label: "Grade 1 path" },
      { to: "grade-2", label: "Grade 2 path" },
      { to: "grade-3", label: "Grade 3 path" },
      { to: "grade-4", label: "Grade 4 path" },
    ],
    reading: [NCI_TYPES, MEDLINE_BRAIN],
  },
  {
    id: "q-diagnosis",
    kind: "question",
    section: "Start from a question",
    title: "We just got the diagnosis. What happens next?",
    intro: "The first days follow a fairly standard path. Here it is, step by step.",
    body: [
      "Most brain tumors are found one of two ways: symptoms that lead to a scan, or a scan done for something else that happens to show a mass. Either way, the path from there is shared.",
      "An MRI with contrast gives the team its best look. From the imaging they form a likely type — but imaging alone cannot name a tumor for certain. Tissue is what settles type, grade, and markers, and those three facts decide the plan.",
    ],
    questions: [
      "What do the scans suggest, and how certain are we?",
      "What is the next step — biopsy, surgery, or more imaging?",
      "Who is our main contact while we wait?",
    ],
    terms: ["MRI", "Contrast (gadolinium)", "Biopsy"],
    links: [{ to: "dx-spine", label: "Walk the diagnosis path" }],
    reading: [NCI_BRAIN, ABTA],
  },

  // ---------- The diagnosis spine ----------
  {
    id: "dx-spine",
    kind: "branch",
    section: "The diagnosis path",
    title: "The diagnosis path",
    intro: "Symptoms or a scan → MRI → a likely type → the biopsy question.",
    body: [
      "However the tumor was found, the spine of the path is the same: an MRI with contrast, a team forming a likely type from the imaging, and then the question of tissue — is a biopsy (or surgery that includes one) the next step?",
      "Everything after this point — which treatments, in what order — hangs on the tissue answers: type, grade, and molecular markers.",
    ],
    phases: [
      "Symptoms, or an incidental finding on a scan",
      "MRI with contrast — the detailed map",
      "The team forms a likely type from imaging",
      "The biopsy question (next node)",
      "Type + grade + markers known → the type's own path",
    ],
    questions: [
      "What is the likely type from the MRI, and what else could it be?",
      "How soon does the next step need to happen?",
    ],
    terms: ["MRI", "Pathology report"],
    links: [{ to: "dx-biopsy-q", label: "Is biopsy done?" }],
    reading: [NCI_BRAIN],
  },
  {
    id: "dx-biopsy-q",
    kind: "question",
    section: "The diagnosis path",
    title: "Is biopsy done?",
    intro: "The branch point of the early path.",
    body: [
      "If tissue has not been sampled yet, the next step is usually a biopsy or an operation that combines biopsy with removing as much tumor as is safe. If the pathology is already back, the type's own path opens up.",
    ],
    questions: ["Which branch are we on right now?"],
    terms: ["Biopsy", "Pathology report"],
    links: [
      { to: "dx-biopsy-notyet", label: "Not yet — what a biopsy is" },
      { to: "dx-biopsy-done", label: "Done — we have the answers" },
    ],
  },
  {
    id: "dx-biopsy-notyet",
    kind: "info",
    section: "The diagnosis path",
    title: "Biopsy: why tissue matters",
    intro: "Imaging suggests. Tissue decides.",
    body: [
      "A biopsy takes a small sample of the tumor so a pathologist can name its type, grade it, and test its markers — IDH, MGMT, and others. Those results decide which treatments make sense; two tumors that look alike on a scan can be different diseases under the microscope.",
      "Often the biopsy is part of a bigger operation: the surgeon samples tissue first, then removes as much tumor as is safe in the same procedure. Sometimes a needle biopsy through a small opening is the whole procedure, especially for deep tumors.",
      "The wait for pathology is usually several days, and it is one of the hardest parts. Nothing is being delayed idly — the results are what the whole plan is built on.",
    ],
    questions: [
      "Will the biopsy be part of a larger operation?",
      "Which markers will be tested, and when do results come back?",
      "What happens between now and the results?",
    ],
    terms: ["Biopsy", "Pathology report", "IDH mutation", "MGMT methylation"],
    links: [
      { to: "tx-surgery", label: "Surgery (craniotomy)" },
      { to: "tx-litt", label: "LITT — laser therapy" },
    ],
    reading: [NCI_BRAIN, MEDLINE_BRAIN],
  },
  {
    id: "dx-biopsy-done",
    kind: "branch",
    section: "The diagnosis path",
    title: "The answers are in: type, grade, markers",
    intro: "With pathology back, the path splits by tumor type.",
    body: [
      "Type, grade, and markers together point to a standard sequence for that tumor — and to the trials worth asking about. Open your type's page for its one-page brief, then follow its treatment branches.",
    ],
    questions: [
      "Can you walk us through the pathology report line by line?",
      "What is the standard sequence for this type and grade?",
      "Should we ask about trials now, or after standard treatment?",
    ],
    terms: ["Pathology report", "Molecular markers", "Standard of care"],
    links: [
      { to: "type-glioblastoma", label: "Glioblastoma" },
      { to: "type-glioma", label: "Glioma (astrocytoma / oligodendroglioma)" },
      { to: "type-meningioma", label: "Meningioma" },
      { to: "type-brain-mets", label: "Brain metastases" },
    ],
    reading: [NCI_BRAIN, NCCN_PATIENTS],
  },

  // ---------- Door 2: by type ----------
  {
    id: "type-glioblastoma",
    kind: "branch",
    section: "By type",
    title: "Glioblastoma (GBM)",
    intro: "The fastest-growing glioma in adults — always grade 4. Treatment is a sequence, and trials are part of the conversation from the start.",
    body: [
      "Glioblastoma sends microscopic fingers into nearby tissue, so even excellent surgery cannot remove every cell. That is why the standard path is a sequence: maximal safe surgery, then radiation with daily temozolomide, then temozolomide on its own, with TTFields often added — and clinical trials at any point.",
    ],
    questions: [
      "What are the IDH and MGMT results, and what do they mean for the plan?",
      "Which trials fit this case right now?",
    ],
    terms: ["Glioblastoma (GBM)", "IDH mutation", "MGMT methylation"],
    links: [
      { to: "grade-4", label: "The grade 4 travel path" },
      { to: "tx-surgery", label: "Surgery" },
      { to: "tx-radiation", label: "Radiation" },
      { to: "tx-temozolomide", label: "Temozolomide" },
      { to: "tx-ttfields", label: "TTFields (Optune)" },
    ],
    reading: [NCI_BRAIN, NBTS],
    guideId: "glioblastoma",
  },
  {
    id: "type-glioma",
    kind: "branch",
    section: "By type",
    title: "Glioma — astrocytoma / oligodendroglioma",
    intro: "Gliomas grow into nearby tissue. Grade and markers decide how hard and how fast to treat.",
    body: [
      "Astrocytomas and oligodendrogliomas are gliomas graded 2 to 4. They infiltrate — their cells mix into healthy tissue beyond the visible edge — so the path usually starts with surgery where safe, then a genuine decision: watch, or move to radiation and chemotherapy. Markers like IDH and 1p/19q are part of the tumor's very name and shape both prognosis and treatment.",
    ],
    questions: [
      "What grade, and what are the IDH and 1p/19q results?",
      "After surgery, are we watching or treating — and why?",
    ],
    terms: ["Glioma", "Astrocytoma", "Oligodendroglioma", "Infiltration", "1p/19q codeletion"],
    links: [
      { to: "grade-2", label: "Grade 2 path" },
      { to: "grade-3", label: "Grade 3 path" },
      { to: "tx-surgery", label: "Surgery" },
      { to: "tx-litt", label: "LITT — for tumors that infiltrate or sit deep" },
    ],
    reading: [NCI_BRAIN, ABTA],
    guideId: "glioma",
  },
  {
    id: "type-meningioma",
    kind: "branch",
    section: "By type",
    title: "Meningioma",
    intro: "Grows from the membranes around the brain. Most are benign and slow.",
    body: [
      "Meningiomas grow from the meninges, the coverings of the brain, rather than from brain tissue itself. Most are grade 1 and slow-growing. Small ones found by accident are often simply watched with scans. Ones that grow or cause symptoms are usually treated with surgery, and sometimes radiation — including focused radiation like SRS.",
    ],
    questions: [
      "What grade is it, and how fast has it been growing?",
      "Are we watching, operating, or considering radiation?",
    ],
    terms: ["Meningioma", "Benign and malignant", "SRS / Gamma Knife"],
    links: [
      { to: "grade-1", label: "The grade 1 path" },
      { to: "tx-surgery", label: "Surgery" },
      { to: "tx-radiation", label: "Radiation" },
    ],
    reading: [NCI_TYPES, ABTA],
    guideId: "meningioma",
  },
  {
    id: "type-brain-mets",
    kind: "branch",
    section: "By type",
    title: "Brain metastases",
    intro: "Cancer that has spread to the brain from elsewhere in the body.",
    body: [
      "Brain metastases start from a cancer elsewhere — lung, breast, melanoma, and others — and travel to the brain. The plan has two threads at once: treating the spots in the brain (often focused radiation like SRS, sometimes surgery) and treating the original cancer, which is what usually drives the overall plan. The primary team's input matters as much as the brain team's.",
    ],
    questions: [
      "How many spots are there, and where?",
      "Is focused radiation (SRS) an option, or is surgery discussed?",
      "How does this change the plan for the original cancer?",
    ],
    terms: ["Metastatic brain tumor", "SRS / Gamma Knife", "Primary brain tumor"],
    links: [
      { to: "tx-radiation", label: "Radiation (incl. SRS)" },
      { to: "tx-surgery", label: "Surgery" },
      { to: "where-treated", label: "Where this is treated" },
    ],
    reading: [NCI_TYPES, NCCN_PATIENTS],
    guideId: "brain-mets",
  },

  // ---------- Door 3: by grade ----------
  {
    id: "grade-1",
    kind: "info",
    section: "By grade",
    title: "The grade 1 path",
    intro: "Slow-growing, often well-contained. Sometimes surgery is the whole treatment.",
    body: [
      "Grade 1 tumors grow slowly and tend to stay in one place. When one can be removed completely and safely, surgery may be the entire treatment, followed by periodic MRI surveillance.",
      "Some grade 1 tumors sit where surgery is riskier than the tumor — those are often watched with scans instead, and treated only if they grow or cause symptoms. Either way, the rhythm of this path is long intervals and patience.",
    ],
    phases: ["Find it", "Remove it — or watch it", "Periodic MRI surveillance"],
    questions: [
      "Can it all come out safely?",
      "If we watch it, how often are the scans?",
      "What change would trigger treatment?",
    ],
    terms: ["Grade (tumor grade)", "MRI", "Resection (gross total / subtotal)"],
    links: [
      { to: "type-meningioma", label: "Meningioma" },
      { to: "tx-surgery", label: "Surgery" },
    ],
    reading: [NCI_TYPES],
  },
  {
    id: "grade-2",
    kind: "info",
    section: "By grade",
    title: "The grade 2 path",
    intro: "Infiltrative and slow. Surgery first where safe — then a real decision.",
    body: [
      "Grade 2 gliomas grow into nearby tissue. Surgery comes first where it is safe, and then families meet the hardest decision on this path: watch with scans, or move now to radiation and chemotherapy. Age, how much tumor remains, and markers all feed that call — reasonable teams sometimes land differently, which is why second opinions are common here.",
      "Grade 2 tumors tend to come back over years and can climb a grade over time, so surveillance is for life, even in long quiet stretches.",
    ],
    phases: [
      "Surgery where safe",
      "The decision: watch, or radiation/chemo now",
      "MRI surveillance for life",
    ],
    questions: [
      "How much tumor is left after surgery?",
      "What tips the balance toward treating now versus watching?",
      "How will we know if it has climbed a grade?",
    ],
    terms: ["Infiltration", "Grade (tumor grade)", "Recurrence"],
    links: [
      { to: "type-glioma", label: "Glioma page" },
      { to: "tx-radiation", label: "Radiation" },
      { to: "tx-temozolomide", label: "Temozolomide" },
    ],
    reading: [NCI_BRAIN, ABTA],
  },
  {
    id: "grade-3",
    kind: "info",
    section: "By grade",
    title: "The grade 3 path",
    intro: "Faster-growing. Surgery, then radiation and chemotherapy as the standard sequence.",
    body: [
      "Grade 3 gliomas grow faster than grade 2 and are treated more aggressively from the start: surgery to remove as much as is safe, then radiation and chemotherapy as the standard sequence rather than an open question.",
      "Trials are worth asking about early on this path — some studies only accept patients before certain treatments have been given.",
    ],
    phases: ["Surgery", "Radiation", "Chemotherapy", "Surveillance scans"],
    questions: [
      "What is the exact sequence and timing after surgery?",
      "Which trials fit before we start, so we don't close a door?",
    ],
    terms: ["Grade (tumor grade)", "Concurrent chemoradiation", "Clinical trial"],
    links: [
      { to: "type-glioma", label: "Glioma page" },
      { to: "tx-temozolomide", label: "Temozolomide" },
    ],
    reading: [NCI_BRAIN, NBTS],
  },
  {
    id: "grade-4",
    kind: "info",
    section: "By grade",
    title: "The grade 4 path",
    intro: "The full sequence, at pace: surgery → radiation with temozolomide → temozolomide → often TTFields.",
    body: [
      "Grade 4 — glioblastoma — moves fastest, and its path is the most structured: maximal safe surgery, about six weeks of radiation with daily temozolomide, then temozolomide five days a month, with TTFields (Optune) often added alongside.",
      "Steroids and anti-seizure medicines manage symptoms along the way, and trials can enter at any point. Because the pace is fast, the questions on this page are worth asking at the very first meetings.",
    ],
    phases: [
      "Maximal safe surgery",
      "Radiation + daily temozolomide (~6 weeks)",
      "Temozolomide, 5 days a month",
      "TTFields often added",
      "Trials at any point",
    ],
    questions: [
      "What is the exact sequence and timing after surgery?",
      "When would TTFields start, and what does wearing it involve?",
      "Which trials fit right now?",
    ],
    terms: ["Glioblastoma (GBM)", "Concurrent chemoradiation", "TTFields (Optune)"],
    links: [
      { to: "type-glioblastoma", label: "Glioblastoma page" },
      { to: "tx-ttfields", label: "TTFields (Optune)" },
      { to: "tx-steroids", label: "Steroids" },
    ],
    reading: [NCI_BRAIN, NBTS],
  },

  // ---------- Treatment deep-dives ----------
  {
    id: "tx-surgery",
    kind: "deep-dive",
    section: "Treatments",
    title: "Surgery (craniotomy)",
    intro: "Removing as much tumor as can be removed safely. How much that is depends on location, size, and what the nearby brain does.",
    body: [
      "In a craniotomy, the surgeon opens a window in the skull, removes as much tumor as is safe, and closes. 'As much as is safe' is the honest phrase: a tumor wrapped around speech or movement areas sets its own limit. When a tumor sits near those areas, the team may use awake mapping — the patient awake for part of the operation, doing small tasks — so the surgeon can see in real time what each area does.",
      "Surgery usually comes first because it does three jobs at once: it takes pressure off the brain, it provides the tissue that names the tumor, and it removes the bulk that other treatments then work on.",
    ],
    phases: [
      "Planning from MRI — location, size, nearby working areas",
      "Anesthesia; awake mapping if the tumor is near speech or movement",
      "Removal of as much tumor as is safe",
      "ICU or step-down recovery; neuro checks on a schedule",
      "Pathology results in several days → the next branch",
    ],
    recovery:
      "Most people are in hospital for a few days. Fatigue is normal for weeks. Steroids are often given around surgery for swelling and tapered down. Seizure precautions and medicines may continue at home.",
    risks: [
      "Swelling (edema) after surgery — steroids first, time, watching",
      "Seizures — anti-seizure medicine is commonly started or adjusted",
      "Infection or bleeding — the reason for close early checks",
      "New weakness or speech trouble if the tumor sat near those areas — rehab often helps",
    ],
    questions: [
      "How much do you expect to remove, and what might be left?",
      "Is awake mapping planned? What will that be like?",
      "What function is at risk, and what rehab follows?",
    ],
    terms: ["Craniotomy", "Resection (gross total / subtotal)", "Awake brain surgery and mapping", "Edema (swelling)"],
    links: [
      { to: "ward-neuro-checks", label: "Neuro checks — why so often?" },
      { to: "ward-edema", label: "Edema (swelling)" },
      { to: "ward-seizures", label: "Seizures and EEG" },
      { to: "tx-litt", label: "When open surgery is not the tool — LITT" },
    ],
    reading: [NCI_BRAIN, MEDLINE_BRAIN],
  },
  {
    id: "tx-litt",
    kind: "deep-dive",
    section: "Treatments",
    title: "LITT — laser therapy",
    intro: "A thin laser fiber, passed through a small hole in the skull, heats and destroys tumor tissue from the inside under live MRI guidance.",
    body: [
      "LITT (laser interstitial thermal therapy) ablates tissue with heat rather than removing it. The surgeon watches MRI temperature maps live and stops at the planned boundary. There is no large opening.",
      "It is considered for tumors deep or hard to reach with open surgery, tumors infiltrating tissue that cannot be cut out, butterfly gliomas growing across the corpus callosum, recurrence after prior treatment, and patients for whom open surgery is too risky.",
      "One laser or several: the number of placements (trajectories) follows the tumor's size and shape — a small, round tumor may need one; a larger or irregular one may need two or three to cover it. The team plans this from imaging.",
    ],
    phases: [
      "Planning scans and trajectory mapping",
      "The procedure under general anesthesia, MRI thermometry watched live",
      "A night or two in hospital — often ICU or step-down first",
      "Steroids for swelling, then tapered",
      "Recovery at home over days to weeks; follow-up MRI to see what was ablated",
    ],
    recovery:
      "Typically shorter than open surgery — no large incision — but fatigue is common, and seizure precautions and medicines continue.",
    risks: [
      "Seizures",
      "Swelling (edema) around the ablated tissue, peaking in the days after",
      "Bleeding",
      "The ablation missing part of the tumor",
      "Heat affecting a nearby working area of brain",
    ],
    questions: [
      "How many trajectories are planned, and why?",
      "How much of the tumor will the ablation cover?",
      "What swelling should we expect in the first week?",
    ],
    terms: ["LITT (laser therapy)", "Ablation", "Trajectory (LITT)", "Butterfly glioma"],
    links: [
      { to: "segue-litt-edema", label: "If fluid builds up after LITT" },
      { to: "ward-seizures", label: "Seizures and EEG" },
      { to: "ward-edema", label: "Edema (swelling)" },
    ],
    reading: [ABTA, NCI_BRAIN],
  },
  {
    id: "tx-radiation",
    kind: "deep-dive",
    section: "Treatments",
    title: "Radiation therapy",
    intro: "Focused energy that damages tumor cells' ability to grow. Given in small daily doses, or as one focused shot (SRS) for small spots.",
    body: [
      "Standard radiation for gliomas is spread over weeks — small doses (fractions) on weekdays, often about six weeks, frequently given together with daily temozolomide. Spreading the dose lets healthy tissue recover between sessions.",
      "For small, well-defined spots — a single metastasis, a small meningioma — teams may instead use stereotactic radiosurgery (SRS / Gamma Knife): one or a few high-dose, tightly focused sessions. It is called 'surgery' but involves no incision.",
    ],
    phases: [
      "Planning (simulation) scan and mask or frame fitting",
      "Daily weekday sessions for several weeks — or 1–5 SRS sessions",
      "Fatigue builds gradually during a long course",
      "Follow-up MRI weeks later to judge the effect",
    ],
    recovery:
      "Fatigue is the most common effect and can linger for weeks after a long course. Hair loss can happen where beams enter. Most people go home the same day after each session.",
    risks: [
      "Fatigue",
      "Temporary swelling — steroids may be used",
      "A later scan looking worse before better (pseudoprogression)",
      "Long-term effects on nearby tissue, weighed against the tumor's risk",
    ],
    questions: [
      "How many sessions, over how many weeks?",
      "Is SRS an option for this spot instead?",
      "What side effects come during treatment, and which come later?",
    ],
    terms: ["Radiation therapy", "Fractions", "SRS / Gamma Knife", "Pseudoprogression"],
    links: [{ to: "segue-pseudoprogression", label: "When the scan looks worse — pseudoprogression" }],
    reading: [NCI_BRAIN, MEDLINE_BRAIN],
  },
  {
    id: "tx-temozolomide",
    kind: "deep-dive",
    section: "Treatments",
    title: "Temozolomide (TMZ)",
    intro: "The standard chemotherapy pill for gliomas. Taken daily during radiation, then five days a month after.",
    body: [
      "Temozolomide (TMZ, brand name Temodar) is a capsule taken by mouth, usually on an empty stomach, with anti-nausea medicine beforehand. During radiation it is taken daily at a lower dose; afterward, in cycles — five days of a higher dose, then about three weeks off.",
      "Blood counts are checked before each cycle because TMZ can lower white cells and platelets. A low count usually means the cycle waits a week and is checked again — a delay is the plan working as designed, not a failure.",
    ],
    phases: [
      "Daily low dose during radiation (concurrent phase)",
      "A break of about a month",
      "Cycles: 5 days on, ~23 days off (adjuvant phase)",
      "Blood tests before each cycle",
    ],
    recovery:
      "Most people take TMZ at home. Nausea is usually managed with the pre-dose medicine; constipation and tiredness are common and worth reporting.",
    risks: [
      "Low blood counts — infection and bleeding risk; cycles may wait",
      "Nausea and vomiting if the anti-nausea medicine isn't enough",
      "Constipation",
      "Fatigue",
    ],
    questions: [
      "How many cycles are planned?",
      "What blood counts do we watch, and what numbers delay a cycle?",
      "What do we do if nausea breaks through?",
    ],
    terms: ["Temozolomide (TMZ / Temodar)", "Concurrent chemoradiation", "Adjuvant therapy", "Chemotherapy"],
    links: [
      { to: "segue-low-counts", label: "If blood counts delay a cycle" },
      { to: "segue-nausea", label: "If nausea breaks through" },
    ],
    reading: [NCI_BRAIN, MEDLINE_BRAIN],
  },
  {
    id: "tx-ttfields",
    kind: "deep-dive",
    section: "Treatments",
    title: "TTFields (Optune)",
    intro: "Wearable arrays on the scalp that deliver gentle electric fields to slow tumor cell division. Time worn each day is the dose.",
    body: [
      "TTFields (tumor treating fields, brand name Optune) are delivered by adhesive arrays placed on a shaved scalp, connected to a portable device carried in a bag. The fields interfere with how tumor cells divide. They are used most often for glioblastoma alongside adjuvant temozolomide.",
      "The treatment asks for many hours a day — teams usually talk about 18 or more — so the real work is practical: shaving the scalp every few days, changing arrays, carrying the battery, and planning around heat and sweating. Skin care under the arrays is the main ongoing job.",
    ],
    phases: [
      "Fitting and training with the device team",
      "Arrays changed every few days; scalp shaved and checked",
      "Worn 18+ hours a day, including during sleep",
      "Usage reports reviewed at visits — hours worn matter",
    ],
    recovery:
      "There is no recovery period — it is a daily routine rather than a procedure. Most effects are local: skin irritation under the arrays.",
    risks: [
      "Skin redness, rash, or breakdown under the arrays",
      "Heat and sweating discomfort",
      "The daily burden itself — worth discussing honestly with the team",
    ],
    questions: [
      "How many hours a day are we aiming for?",
      "What do we do if the skin breaks down?",
      "How is usage tracked, and what counts as a good month?",
    ],
    terms: ["TTFields (Optune)", "Adjuvant therapy"],
    links: [{ to: "segue-ttfields-skin", label: "If the skin breaks down" }],
    reading: [NCI_BRAIN, NBTS],
  },
  {
    id: "tx-steroids",
    kind: "deep-dive",
    section: "Treatments",
    title: "Steroids (dexamethasone)",
    intro: "The workhorse for swelling. Powerful, fast — and meant to be tapered to the lowest dose that works.",
    body: [
      "Dexamethasone reduces swelling (edema) around a tumor or after a procedure, and it often relieves headaches, nausea, and pressure symptoms within a day or two. It does not treat the tumor itself — it treats the swelling around it.",
      "Because longer use brings real side effects, teams taper the dose down as soon as swelling allows. If symptoms return during a taper, the dose may step back up briefly and come down more slowly — a common adjustment, not a setback.",
    ],
    phases: [
      "Started when swelling causes symptoms, or around a procedure",
      "Symptoms often ease within 24–48 hours",
      "Tapered step by step as swelling settles",
      "Lowest dose that holds symptoms — or off entirely",
    ],
    recovery:
      "Sleep, appetite, mood, and blood sugar can all shift while on steroids and settle as the dose falls. Tell the team about big changes rather than waiting them out.",
    risks: [
      "Trouble sleeping, restlessness, mood changes",
      "Increased appetite and weight gain",
      "Raised blood sugar",
      "Symptoms returning if the taper outruns the swelling",
    ],
    questions: [
      "What is the taper schedule, exactly?",
      "If symptoms come back during the taper, what do we do?",
      "Should blood sugar be checked while on this dose?",
    ],
    terms: ["Dexamethasone (steroids)", "Edema (swelling)"],
    links: [
      { to: "segue-steroid-taper", label: "If symptoms return during the taper" },
      { to: "ward-edema", label: "Edema (swelling)" },
    ],
    reading: [MEDLINE_BRAIN, ABTA],
  },

  // ---------- Segues ----------
  {
    id: "segue-pseudoprogression",
    kind: "segue",
    section: "What can branch from here",
    title: "The scan looks worse — pseudoprogression",
    intro: "In the first months after radiation and temozolomide, a scan can look like growth when it is actually treatment effect.",
    body: [
      "Pseudoprogression means 'false growth': treatment itself causes changes that light up on MRI much like tumor does. It is most common in the first few months after chemoradiation, and it is one reason teams do not react to a single early scan.",
      "The usual response is to keep treating, watch symptoms, and re-scan on a shorter interval — sometimes with special imaging — rather than changing the whole plan on one ambiguous picture. How the person is doing matters as much as how the scan looks.",
    ],
    questions: [
      "Could this be pseudoprogression rather than growth?",
      "When is the next scan, and what would change the plan?",
      "Are there imaging tests that help tell the difference?",
    ],
    terms: ["Pseudoprogression", "Progression", "MRI"],
    links: [
      { to: "tx-radiation", label: "Back to radiation" },
      { to: "tx-temozolomide", label: "Back to temozolomide" },
    ],
    reading: [NCI_BRAIN, ABTA],
  },
  {
    id: "segue-low-counts",
    kind: "segue",
    section: "What can branch from here",
    title: "Blood counts delay a TMZ cycle",
    intro: "Common, expected, and built into the plan.",
    body: [
      "Temozolomide can lower white blood cells and platelets. Before each cycle the team checks counts; if they are low, the cycle waits — usually a week — and counts are checked again. Most counts recover on their own.",
      "While counts are low, infection is the thing to watch: a fever during chemotherapy is a same-day phone call, not a wait-and-see.",
    ],
    questions: [
      "Which counts are low, and how low?",
      "When do we recheck, and when does the cycle restart?",
      "What fever or symptoms should make us call the same day?",
    ],
    terms: ["Temozolomide (TMZ / Temodar)", "Chemotherapy"],
    links: [{ to: "tx-temozolomide", label: "Back to temozolomide" }],
  },
  {
    id: "segue-nausea",
    kind: "segue",
    section: "What can branch from here",
    title: "Nausea breaks through",
    intro: "If the pre-dose anti-nausea medicine is not enough, there are next steps — report it rather than enduring it.",
    body: [
      "Temozolomide is taken with an anti-nausea medicine beforehand, and for most people that holds. If nausea or vomiting breaks through anyway, tell the team before the next dose: they can change the anti-nausea medicine, adjust timing, or add a second one. Vomiting soon after a dose is also worth a call — the team will say whether the dose counts.",
      "Practical basics help too: take TMZ on an empty stomach as directed, keep the anti-nausea dose timed before the capsule, and keep a simple log of when nausea hits — patterns help the team fix it.",
    ],
    questions: [
      "Should we change or add an anti-nausea medicine?",
      "If a dose comes back up, does it count as taken?",
      "When does nausea become a reason to call the same day?",
    ],
    terms: ["Temozolomide (TMZ / Temodar)"],
    links: [{ to: "tx-temozolomide", label: "Back to temozolomide" }],
  },
  {
    id: "segue-ttfields-skin",
    kind: "segue",
    section: "What can branch from here",
    title: "Skin breakdown under TTFields arrays",
    intro: "The most common reason people pause Optune — and usually manageable.",
    body: [
      "The skin under TTFields arrays works hard: adhesive, warmth, and moisture every day. Redness, rash, small sores, or itching are common. The device team can suggest repositioning arrays slightly, skin barriers, topical treatments, and short breaks for a sore spot to heal.",
      "Tell the team early rather than pushing through — a small sore managed now is a short pause; a broken one ignored can force a long one, and hours worn are the dose.",
    ],
    questions: [
      "How should we treat this spot, and can arrays shift off it?",
      "How long a break is safe while it heals?",
      "What skin routine prevents the next one?",
    ],
    terms: ["TTFields (Optune)"],
    links: [{ to: "tx-ttfields", label: "Back to TTFields" }],
  },
  {
    id: "segue-steroid-taper",
    kind: "segue",
    section: "What can branch from here",
    title: "Symptoms return during the steroid taper",
    intro: "Usually it means the taper outran the swelling — the dose steps back up, then comes down more slowly.",
    body: [
      "Steroids are tapered because the goal is the lowest dose that controls swelling. If headaches, nausea, weakness, or other symptoms return as the dose falls, the common move is to go back up to the last dose that worked, hold there, and taper again more slowly.",
      "Keep the team in the loop rather than adjusting on your own — and keep taking the dose on schedule in the meantime. Suddenly stopping steroids after weeks of use is its own problem.",
    ],
    questions: [
      "Should we go back to the previous dose?",
      "How much slower should the new taper be?",
      "What symptoms mean 'call now' rather than 'mention at the visit'?",
    ],
    terms: ["Dexamethasone (steroids)", "Edema (swelling)"],
    links: [
      { to: "tx-steroids", label: "Back to steroids" },
      { to: "ward-edema", label: "Edema (swelling)" },
    ],
  },
  {
    id: "segue-litt-edema",
    kind: "segue",
    section: "What can branch from here",
    title: "Fluid buildup after LITT",
    intro: "Ablated tissue swells as it breaks down. Steroids first — occasionally, a further operation to drain and remove dead tissue.",
    body: [
      "After LITT, the destroyed (necrotic) tissue stays in place and the body clears it slowly. Swelling around it peaks in the days after the procedure and is treated first with steroids.",
      "Occasionally the combination of dead tissue and fluid raises pressure enough that symptoms worsen despite steroids. In that case a further surgery can follow — to remove the dead tissue and drain the fluid. It is an uncommon branch, but it is a planned-for one, not an improvisation.",
    ],
    questions: [
      "Is this swelling expected for this stage after LITT?",
      "What symptoms would make you consider draining or removing tissue?",
      "How are we watching the pressure — checks, scans, or both?",
    ],
    terms: ["Ablation", "Edema (swelling)", "EVD (external ventricular drain)"],
    links: [
      { to: "tx-litt", label: "Back to LITT" },
      { to: "ward-evd", label: "The drain (EVD)" },
      { to: "tx-steroids", label: "Steroids" },
    ],
    reading: [ABTA],
  },

  // ---------- Ward vocabulary ----------
  {
    id: "ward-edema",
    kind: "info",
    section: "Words from the ward",
    title: "Edema — swelling around the tumor",
    intro: "The single most common cause of symptoms, before and after treatment.",
    body: [
      "Tumors and treatments both make nearby brain tissue swell, and swollen brain has nowhere to expand inside the skull. That pressure — not always the tumor itself — is what causes many headaches, nausea episodes, weakness, and confusion spells.",
      "Steroids are the main tool against edema. Teams also watch it with neuro checks and scans, and treat the cause where they can. New or worsening swelling symptoms are always worth reporting the same day.",
    ],
    questions: [
      "How much swelling is there, and what is it pressing on?",
      "What steroid dose are we on, and what is the taper plan?",
    ],
    terms: ["Edema (swelling)", "Mass effect and midline shift", "Dexamethasone (steroids)"],
    links: [{ to: "tx-steroids", label: "Steroids" }],
    reading: [MEDLINE_BRAIN],
  },
  {
    id: "ward-neuro-checks",
    kind: "info",
    section: "Words from the ward",
    title: "Neuro checks — why so often?",
    intro: "A one-minute bedside exam, repeated on a schedule. It is the early-warning system.",
    body: [
      "A neuro check is a short bedside exam — alertness, pupils, grip and leg strength, speech — repeated as often as every hour after surgery or a procedure. Each one is compared with the last.",
      "The repetition is the point: a small change between checks can be the first sign of swelling or bleeding, caught while it is still easy to act on. Being woken through the night is miserable, and it is also the safety net working as intended.",
    ],
    questions: [
      "How often will checks happen, and when do they space out?",
      "What change would trigger a scan or a call to the surgeon?",
    ],
    terms: ["Neuro check"],
    links: [{ to: "tx-surgery", label: "Surgery" }],
  },
  {
    id: "ward-evd",
    kind: "info",
    section: "Words from the ward",
    title: "The drain (EVD)",
    intro: "A thin tube that drains fluid from the brain to control pressure.",
    body: [
      "An EVD (external ventricular drain) is a thin tube placed into the fluid spaces of the brain, connected to a collection system at the bedside. It drains cerebrospinal fluid so pressure inside the skull stays controlled — after surgery, with swelling, or when fluid pathways are blocked (hydrocephalus).",
      "The drain is sometimes clamped for periods — to test whether the brain can handle its own fluid again. Clamping can raise pressure, which is why clamping trials come with close neuro checks and a low threshold to unclamp.",
    ],
    questions: [
      "Why is the drain in — pressure, swelling, or blocked fluid?",
      "What happens during a clamping trial, and what are we watching for?",
      "What is the plan and timing for taking it out?",
    ],
    terms: ["EVD (external ventricular drain)", "Hydrocephalus", "Shunt"],
    links: [
      { to: "ward-neuro-checks", label: "Neuro checks" },
      { to: "ward-edema", label: "Edema (swelling)" },
    ],
    reading: [MEDLINE_BRAIN],
  },
  {
    id: "ward-seizures",
    kind: "info",
    section: "Words from the ward",
    title: "Seizures and EEG",
    intro: "Common with brain tumors — frightening to witness, and manageable.",
    body: [
      "A tumor irritates the brain around it, and that irritation can cause seizures — anything from a brief staring spell or a strange smell, to shaking of a limb or the whole body. A first seizure is often how a tumor is discovered.",
      "Anti-seizure medicine (Keppra is a common one) lowers the risk, and the dose is adjusted if seizures break through. An EEG — electrodes on the scalp recording the brain's electrical activity — helps the team see seizure activity that may not be visible from the outside, and is used when spells are unclear or monitoring is needed after a seizure.",
      "Driving rules change after a seizure in most states — ask the team what applies, and write down what any spell looked like and how long it lasted; that description is genuinely useful to them.",
    ],
    questions: [
      "What should we do during a seizure, step by step?",
      "How long a seizure means 'call emergency services'?",
      "What are the driving rules now?",
      "Is EEG monitoring planned, and what would it change?",
    ],
    terms: ["Anti-seizure medication"],
    links: [
      { to: "tx-surgery", label: "Surgery" },
      { to: "tx-litt", label: "LITT" },
    ],
    reading: [MEDLINE_BRAIN, ABTA],
  },

  // ---------- Where this is treated ----------
  {
    id: "where-treated",
    kind: "info",
    section: "Going deeper",
    title: "Where this is treated",
    intro: "Brain tumors are treated at centers with dedicated neuro-oncology programs. These are major programs — listed as examples, not a ranking.",
    body: [
      "Brain tumor care is team care: neurosurgery, neuro-oncology, radiation oncology, and specialized nursing under one roof. Large academic centers run dedicated brain tumor programs and most clinical trials. Many families get at least a second opinion from one, even when treatment happens closer to home — records and scans travel easily, and local teams are used to it.",
      "Major programs include: MD Anderson Cancer Center (Houston) · Mayo Clinic (Rochester) · UCSF Brain Tumor Center (San Francisco) · Johns Hopkins (Baltimore) · Memorial Sloan Kettering (New York) · Duke's Preston Robert Tisch Brain Tumor Center (Durham) · Dana-Farber / Brigham and Women's (Boston) · Cleveland Clinic Brain Tumor Center · UT Southwestern (Dallas).",
      "This list is a starting point, not a ranking — the right program is the one your team works with and your family can actually reach.",
    ],
    questions: [
      "Should we get a second opinion, and can you help send records?",
      "Does this center run trials for this tumor type?",
      "Can treatment be shared between a center and our local team?",
    ],
    terms: ["Neuro-oncologist", "Clinical trial"],
    links: [
      { to: "type-glioblastoma", label: "Glioblastoma" },
      { to: "type-brain-mets", label: "Brain metastases" },
    ],
    reading: [NBTS, NCCN_PATIENTS],
  },
];

export const atlasById = new Map(atlasNodes.map((n) => [n.id, n]));

export const atlasSections = [
  "Start from a question",
  "The diagnosis path",
  "By type",
  "By grade",
  "Treatments",
  "What can branch from here",
  "Words from the ward",
  "Going deeper",
];
