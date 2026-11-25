// Second Opinion guide content. Factual claims about specific programs
// were verified on official pages (Nov 25, 2026) and the source is stored
// with each one. Everything else is written as the general pattern, with
// "processes vary by center" framing.

export interface SoSource {
  name: string;
  url: string;
  note: string;
}

export const soSteps: { title: string; body: string; points?: string[] }[] = [
  {
    title: "Decide what question you are asking",
    body: "A second opinion can check the diagnosis itself (pathology), the treatment plan, or both. Naming the question — “Is this really a glioblastoma?” vs. “Is LITT an option for us?” vs. “Are there trials we are missing?” — decides which center and which records matter, and keeps the process to weeks instead of months.",
  },
  {
    title: "Tell your current team — early, not last",
    body: "Say it before records move, not after. Teams hear this every week, most will help assemble records and imaging, and many will suggest centers themselves. The script near the bottom of this page is the whole conversation; it takes two minutes. Your care continues with your current team while an opinion is pending — nothing pauses.",
  },
  {
    title: "Pick the center and ask what they need",
    body: "Start from the program list on Centers & Specialists and contact the program (or its second-opinion / new-patient line) before sending anything. Every center has its own intake form and its own list — sending exactly what they ask for, in the format they ask for, is the difference between a two-week answer and a two-month one.",
    points: [
      "Ask: Do you review records remotely, or is the opinion an in-person visit?",
      "Ask: Do you need the actual pathology slides / tissue blocks, or the report only?",
      "Ask: How do you want imaging sent — upload link, disc, or hospital-to-hospital transfer?",
      "Ask: What will it cost, and will you check our insurance first?",
    ],
  },
  {
    title: "Gather the records package",
    body: "Assemble the package in the next section while the center's intake is processing. This is the step families control, and the one that most often stalls — start it the same day.",
  },
  {
    title: "Send, confirm receipt, and track it",
    body: "Confirm the package actually arrived and is complete — a missing pathology report or an unreadable disc is the most common silent delay. Ask for the expected timeline in writing and who to call for status. Keep your own copies of everything you sent.",
  },
  {
    title: "Compare the opinions — with your original team",
    body: "Bring the second opinion back to your first team and go through it together, point by point. Agreement is a real result: it means the plan is the standard plan. Disagreement is also useful — ask each team to explain the difference, ask about trials either one runs, and ask what would change their mind. You are allowed to take time with this; a second opinion is information, not a deadline.",
  },
];

export const recordsNeeded: { item: string; detail: string }[] = [
  {
    item: "Imaging — the actual scan files (DICOM), not just reports",
    detail:
      "Reviewing centers re-read the images themselves. Ask your hospital's radiology / medical records department for the MRI and CT image files (often a download link or a disc), covering the key dates: first scan, post-surgery scan, and the most recent one.",
  },
  {
    item: "Pathology report — and often the slides / tissue blocks themselves",
    detail:
      "For brain tumors, the diagnosis lives in the tissue. Many centers require the glass slides and/or paraffin blocks sent from your hospital's pathology department for their own pathologists to review — this is routine, the material is tracked, and it is returned. Molecular / genetic testing results on the tumor (for example MGMT and IDH status) should go with it.",
  },
  {
    item: "Operative and procedure notes",
    detail:
      "The surgeon's report from any biopsy or resection, and notes from procedures like LITT — what was done, where, and how much tumor was treated or removed.",
  },
  {
    item: "Treatment records so far",
    detail:
      "Radiation plan and dates, chemotherapy given (drug, doses, dates), and what is planned next — so the reviewing team can see the whole sequence, not a snapshot.",
  },
  {
    item: "Clinical notes and discharge summaries",
    detail:
      "Recent clinic notes from neurosurgery and neuro-oncology, plus hospital discharge summaries. These carry the context scans cannot: symptoms, function, and how treatment has been tolerated.",
  },
  {
    item: "A current medication list",
    detail:
      "Every medicine, dose, and schedule — especially anti-seizure medicines and steroids with their taper. Build it in the Tracker and copy the summary straight into the package.",
  },
];

export const soChecklist: string[] = [
  "The question for the second opinion is written down in one or two sentences",
  "Current team told — and asked to help with records",
  "Center chosen and contacted; their exact requirements and costs confirmed",
  "Imaging files (DICOM) requested from radiology / medical records",
  "Pathology report requested; slides / blocks request started with pathology",
  "Operative notes, treatment records, and recent clinic notes requested",
  "Medication list printed or copied from the Tracker",
  "Insurance checked: is this center / opinion in-network? What is out-of-pocket?",
  "Package sent — receipt confirmed, timeline and contact name written down",
  "Appointment (or report date) on the family calendar, questions for it started on My Page",
];

export const soSources: SoSource[] = [
  {
    name: "Cleveland Clinic — Virtual Second Opinions",
    url: "https://my.clevelandclinic.org/online-services/virtual-second-opinions?p=1743",
    note: "Official program page: fully remote opinions including Cancer Care and Neurology — registration, a live intake visit with a nurse care manager, records collected by Cleveland Clinic with your consent, and a written report from an expert physician (verified Nov 25, 2026). Availability varies by state; fees apply — confirm cost before starting.",
  },
  {
    name: "UT MD Anderson — Second Opinion Pathology",
    url: "https://www.mdanderson.org/for-physicians/refer-a-patient/second-opinion-pathology.html",
    note: "Official page: a pathology-only second-opinion service — their pathologists review slides / material sent in and issue a written report. It reviews the diagnosis; per the page it does not discuss or recommend treatment (verified Nov 25, 2026).",
  },
  {
    name: "HHS — Your right to get your medical records (HIPAA)",
    url: "https://www.hhs.gov/hipaa/for-individuals/right-to-access/index.html",
    note: "Official: you have the right to see and get copies of your health information, usually within 30 days, for at most a reasonable cost-based fee — and you cannot be denied for an unpaid bill.",
  },
  {
    name: "American Brain Tumor Association — Newly Diagnosed",
    url: "https://www.abta.org/about-brain-tumors/newly-diagnosed/",
    note: "ABTA's starting checklist for the newly diagnosed includes “Get a Second Opinion” as a standard early step, alongside verifying insurance benefits and finding your team.",
  },
];
