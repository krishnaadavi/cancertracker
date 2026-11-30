// The Journey — the visual roadmap model. A short spine of gates; each gate
// is a choice the family actually faces, and the bubbles after a gate stay
// grayed until the choice above them is made. Every bubble that names a
// treatment or a branch links to the Atlas node or page that already
// explains it — this file adds no new medical content, it sequences the
// site's existing content into the order a family lives it.

export interface JBubble {
  title: string;
  text: string;
  href?: string;
  linkLabel?: string;
}

export type TissueChoice = "biopsy" | "surgery-first" | "waiting";
export type MoveChoice = "resection" | "litt" | "rad-chemo" | "watch";

export const TISSUE_OPTIONS: { id: TissueChoice; title: string; text: string }[] = [
  {
    id: "biopsy",
    title: "Biopsy first",
    text: "A small tissue sample is taken to name the tumor before bigger decisions.",
  },
  {
    id: "surgery-first",
    title: "Surgery first",
    text: "The tumor is operated on first; the tissue from surgery gives the name.",
  },
  {
    id: "waiting",
    title: "No tissue plan yet",
    text: "Still deciding, or waiting on referrals and second opinions.",
  },
];

export const MOVE_OPTIONS: { id: MoveChoice; title: string; text: string }[] = [
  {
    id: "resection",
    title: "Surgery (resection)",
    text: "Removing as much of the tumor as can be removed safely.",
  },
  {
    id: "litt",
    title: "LITT (laser therapy)",
    text: "A laser probe destroys tumor tissue through a small opening.",
  },
  {
    id: "rad-chemo",
    title: "Radiation + chemo first",
    text: "Treatment starts without surgery, or right after a biopsy.",
  },
  {
    id: "watch",
    title: "Watch & wait",
    text: "No treatment yet — scans on a schedule, watching for change.",
  },
];

// What un-grays after the treatment-move choice, per branch. This is the
// heart of the request: choose LITT and the next boxes are LITT's boxes
// (recovery watch, the fluid-buildup branch toward a possible cleanup
// surgery); choose resection and they are the ward boxes instead.
export const MOVE_FOLLOWUPS: Record<MoveChoice, JBubble[]> = {
  resection: [
    {
      title: "ICU → recovery room",
      text: "Close watching first, then a regular room as checks space out.",
      href: "/node/ward-neuro-checks",
      linkLabel: "Neuro checks, explained",
    },
    {
      title: "Heading home",
      text: "The home half of care: wound, medicines, seizure safety, red flags.",
      href: "/life-at-home",
      linkLabel: "Home-care checklists",
    },
    {
      title: "Pathology results",
      text: "The tissue gets its full name — type, grade, and markers like IDH and MGMT.",
      href: "/genes",
      linkLabel: "Genes & targeted options",
    },
  ],
  litt: [
    {
      title: "LITT recovery watch",
      text: "Watching the treated area and how the person is doing in the days after.",
      href: "/node/tx-litt",
      linkLabel: "LITT, explained",
    },
    {
      title: "If fluid builds up → cleanup surgery",
      text: "Swelling or fluid after LITT sometimes needs a follow-up surgery to clear it. A known branch, not a surprise.",
      href: "/node/segue-litt-edema",
      linkLabel: "Fluid buildup after LITT",
    },
    {
      title: "Pathology results",
      text: "The biopsy tissue gets its full name — type, grade, and markers like IDH and MGMT.",
      href: "/genes",
      linkLabel: "Genes & targeted options",
    },
  ],
  "rad-chemo": [
    {
      title: "Radiation Plan Ready",
      text: "The radiation map is drawn from the scans — target, dose, and the daily schedule.",
      href: "/node/tx-radiation",
      linkLabel: "Radiation, explained",
    },
    {
      title: "TMZ cycles begin",
      text: "Temozolomide in cycles, with blood tests before each one.",
      href: "/node/tx-temozolomide",
      linkLabel: "TMZ, explained",
    },
    {
      title: "Blood counts watch",
      text: "Treatment can lower blood counts; the team watches and adjusts.",
      href: "/node/segue-low-counts",
      linkLabel: "Low blood counts",
    },
  ],
  watch: [
    {
      title: "Surveillance scans",
      text: "MRIs on a set schedule. Between them, life goes on — with a date always on the calendar.",
      href: "/life-at-home",
      linkLabel: "The between-visit system",
    },
    {
      title: "Questions for each visit",
      text: "Walk in with the questions for this tumor and this stage, already written.",
      href: "/my-page",
      linkLabel: "My Page question builder",
    },
    {
      title: "If it changes",
      text: "Growth on a scan re-opens the treatment choices above — the road loops, it does not end.",
      href: "/trials",
      linkLabel: "Trials at any point",
    },
  ],
};

export const LONG_ROAD: JBubble[] = [
  {
    title: "What treatment feels like",
    text: "Radiation fatigue, TMZ weeks, steroids and behavior — side effects in plain words, and when each one peaks.",
    href: "/what-to-expect",
    linkLabel: "What to expect, per treatment",
  },
  {
    title: "Follow-up MRI",
    text: "The scan that judges how treatment is doing — usually weeks after a treatment block.",
    href: "/node/tx-radiation",
    linkLabel: "How follow-up scans work",
  },
  {
    title: "If the scan looks worse",
    text: "In the first months after radiation + TMZ, a scan can look like growth when it is treatment effect. It has a name: pseudoprogression.",
    href: "/node/segue-pseudoprogression",
    linkLabel: "Pseudoprogression, explained",
  },
  {
    title: "Trials at any point",
    text: "Trials are not a last resort — some only accept people before certain treatments.",
    href: "/trials",
    linkLabel: "Trials by tumor type",
  },
  {
    title: "Between scans",
    text: "The long stretches of ordinary life, medicines, and watching. Tracked, not just waited through.",
    href: "/tracker",
    linkLabel: "The daily tracker",
  },
];

export const CHECKPOINT_PRESETS: string[] = [
  "MRI scan",
  "Biopsy done",
  "Surgery",
  "Moved: ICU → recovery room",
  "Discharged home",
  "Pathology results in",
  "Radiation started",
  "Chemo cycle",
  "Follow-up MRI",
  "ER visit",
];

export interface Checkpoint {
  id: string;
  label: string;
  date: string; // yyyy-mm-dd
  note: string;
  kind: "checkpoint" | "rounds-note";
}
