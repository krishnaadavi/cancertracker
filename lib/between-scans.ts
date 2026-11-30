// Between Scans — the surveillance stage. After active treatment ends,
// the plan becomes watching: scheduled MRIs and visits, with life lived
// in the intervals. This page names that stage and teaches it plainly:
// what the rhythm usually looks like, how to read the result, how to
// carry the worry, and what the family's job is between scans.

export interface ScanSection {
  title: string;
  intro?: string;
  points: string[];
}

export const SCAN_SECTIONS: ScanSection[] = [
  {
    title: "What this stage actually is",
    points: [
      "After surgery, radiation, or chemo ends, the plan usually becomes watching: an MRI on a schedule, a visit to review it, repeat. It can feel like doing nothing. It is not nothing — surveillance is the treatment strategy for this stage, built to catch change early while options are widest.",
      "Life happens in the intervals. The weeks between scans are not a waiting room; they are most of the road. This page is about living in them on purpose.",
      "Nothing about this stage is passive on the team's side either: each scan is compared against every scan before it, and small changes in size, enhancement, or swelling are read in sequence, not in isolation.",
    ],
  },
  {
    title: "How often the scans usually come",
    points: [
      "High-grade tumors (like glioblastoma): an MRI often every 2–3 months in the first year or two after chemoradiation, spacing out when scans stay stable.",
      "Lower-grade and benign tumors (like many meningiomas): once things are stable, scans often come every 6–12 months.",
      "Intervals stretch because stability earns it — not because anyone stopped paying attention. A longer gap is the reward for a quiet scan, not a demotion in care.",
      "Your team's schedule wins over anything written here. Ask them what would make them scan sooner — knowing the trigger list is part of the plan.",
    ],
  },
  {
    title: "Reading the result, in plain words",
    points: [
      "\"Stable\" is the word you want. In high-grade tumors, stable is not a consolation prize — it is the good outcome, the one treatment was aiming at.",
      "\"No new enhancement\" and \"no interval change\" are the same news in radiology words: nothing new lit up, nothing grew.",
      "In the first few months after radiation, a scan can look worse while actually showing treatment effect — swelling and enhancement from the radiation itself, called pseudoprogression. Teams usually watch and re-scan on a shorter leash rather than changing treatment on one ambiguous picture.",
      "Every surveillance report can go through the Report Decoder on this site — paste it and get it back section by section, in plain words, including what \"stable\" is being compared against.",
      "And this site can do the side-by-side for you: Scan Changes keeps your reports in a library on your device and compares any two, sorting the differences into new, changed, gone, and same — the question every family actually asks, answered from the reports' own words.",
    ],
  },
  {
    title: "Scanxiety is real — plan for it like everything else",
    intro:
      "The worry that climbs in the days before a scan and peaks while waiting for the result has a name in this world: scanxiety. Nearly everyone on this road feels it. It does not mean you are doing this wrong.",
    points: [
      "Book the results conversation when you book the scan. Know in advance how the answer will reach you — portal message, phone call, or visit — so the waiting has a known end.",
      "Decide before the scan whether you will read results in the portal alone or wait for the team. Both are legitimate. Deciding early beats deciding at midnight.",
      "Ask for the branches in advance: \"If it's stable, what happens? If it changed, what happens?\" A result that arrives with a next step already attached is easier to carry.",
      "Keep the symptom diary. \"How he's been\" written down over six weeks is data the team can use — and it keeps the family from re-arguing memory at 2 a.m.",
      "Plan something absorbing for the waiting days. Boredom is scanxiety's amplifier.",
    ],
  },
  {
    title: "Your job between scans",
    points: [
      "Keep the diary, the medicine list, and the seizure log current — the Tracker on this site holds all three, on your device only. Patterns between scans are how teams adjust doses and spot slow changes.",
      "New or worsening symptoms are not \"wait for the next scan\" items. A new weakness, a first seizure, a sudden change in speech or thinking — call the team when it happens. The Red Flags page draws the line between call-now and can-wait.",
      "Keep the family's checkpoint timeline updated (The Journey page). Months later, \"when did that start?\" comes up in real appointments, and dates blur faster than anyone expects.",
    ],
  },
  {
    title: "If a scan changes",
    points: [
      "A changed scan opens a decision, not an ending. The usual branches: watch one more short interval to be sure, operate again, change the medicine, join a trial, or get a second opinion — often several of these in sequence.",
      "This is the moment the deeper tumor testing earns its keep: a genomic profile (NGS) on file can be re-matched against trials and targeted options. The Genes & Targeted Options page explains what to ask for.",
      "The Journey page draws this branch as part of the long road, and the Research Frontier grades what is established, testing, and unproven for each tumor type — read those before the internet's loudest voices.",
    ],
  },
];

export const SCAN_QUESTIONS: string[] = [
  "Is it stable, growing, or could this be treatment effect — and how sure are we?",
  "When is the next scan, and what would make you scan sooner?",
  "Which symptoms should make us call instead of waiting for the next scan?",
  "Are the steroid and seizure medicines still at the right doses?",
  "If this scan had changed, what would the next step have been — can we know the plan B now?",
];

export const SCAN_SOURCES = [
  {
    name: "American Brain Tumor Association (ABTA)",
    href: "https://www.abta.org",
    note: "Patient and caregiver education, including life after treatment and follow-up care.",
  },
  {
    name: "National Cancer Institute (NCI)",
    href: "https://www.cancer.gov/types/brain",
    note: "Brain and spinal cord tumors: treatment and follow-up overviews.",
  },
  {
    name: "Cancer.Net (ASCO)",
    href: "https://www.cancer.net",
    note: "Follow-up care and survivorship guidance for central nervous system tumors.",
  },
];
