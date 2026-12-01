// Single source of truth for the site's structure: the four doors that
// organize every surface, used by the header nav, the homepage, and the
// footer sitemap. Every existing URL is listed exactly once as a door
// link (plus a small "Your pages" utility group).

export const SITE_URL = "https://braintumorhelp.ai";
export const SITE_NAME = "Brain Cancer Navigator";
export const SITE_TAGLINE = "Brain cancer, navigated in plain words — the whole road, in one place.";
export const SITE_DESCRIPTION =
  "A brain tumor diagnosis brings medical language, hard decisions, and a changed life at home. Brain Cancer Navigator walks all of it with you, in plain words, in one place — the signs, the words, the pathways, the decisions, the treatment weeks, and daily life — no account needed, and nothing to sell.";

export interface DoorLink {
  href: string;
  label: string;
  blurb: string;
}

export interface Door {
  id: string;
  title: string;
  promise: string;
  links: DoorLink[];
}

export const DOORS: Door[] = [
  {
    id: "understand",
    title: "Understand",
    promise: "The words and the brain, in plain language.",
    links: [
      {
        href: "/early-signs",
        label: "Early Signs",
        blurb: "Before any scan: the signs in plain words, why weeks get lost between ENT and allergies, and the exact sentence to ask for an MRI or a neurology referral.",
      },
      {
        href: "/ask",
        label: "Ask the Navigator",
        blurb: "Ask a question in your own words — Muse Ember answers only from this site's own pages, and names the page. If the site doesn't cover it, Ask says so.",
      },
      {
        href: "/plain-words",
        label: "Plain Words",
        blurb: "Type what the doctor said — get it back in plain language.",
      },
      {
        href: "/plain-words#report-decoder",
        label: "Report Decoder",
        blurb: "Paste a full MRI report — get it back section by section, in plain words.",
      },
      {
        href: "/scan-changes",
        label: "Scan Changes",
        blurb: "What changed since the last scan? Keep reports in an on-device library and compare any two — differences sorted into new, changed, gone, and same, measurements quoted exactly.",
      },
      {
        href: "/report-to-road",
        label: "Report to Road",
        blurb: "Paste the pathology report — get a map: what it says, what it doesn't say, and the questions both create for your care team.",
      },
      {
        href: "/anatomy",
        label: "Brain Anatomy",
        blurb: "Lobes, ventricles, and fluid — what each part does, and what changes when a tumor is there.",
      },
      {
        href: "/plain-pictures",
        label: "Plain Pictures",
        blurb: "Upload one scan slice — get a plain orientation: what you're looking at, which structures are visible, and what it cannot tell.",
      },
      {
        href: "/glossary",
        label: "Glossary",
        blurb: "Every medical word you will hear, explained plainly.",
      },
      {
        href: "/stats",
        label: "The Numbers (Stats)",
        blurb: "How common brain tumors are, malignant vs. benign — sourced and in context.",
      },
      {
        href: "/research",
        label: "Research Frontier",
        blurb: "The state of research for each brain tumor type — what changed, what is being tested, graded honestly.",
      },
      {
        href: "/research-check",
        label: "Research Check",
        blurb: "Someone sent you a 'breakthrough' link? Paste it and grade what its own text actually shows — stage, size, comparison, who it was for — before it grades your hopes.",
      },
      {
        href: "/genes",
        label: "Genes & Targeted Options",
        blurb: "What deeper tumor testing (NGS) can unlock — alteration by alteration, with honest status — and the one question to ask before the treatment plan locks.",
      },
    ],
  },
  {
    id: "navigate",
    title: "Navigate",
    promise: "The path, the places, and the decisions.",
    links: [
      {
        href: "/start",
        label: "Start Here — Just Diagnosed",
        blurb: "The first two weeks in order: name it, learn the words, gather records, walk in with questions, know the red flags.",
      },
      {
        href: "/journey",
        label: "The Journey — Visual Roadmap",
        blurb: "The whole road as boxes that unlock as you choose — surgery or LITT, each with its own next boxes — plus your family's checkpoint timeline and rounds notes.",
      },
      {
        href: "/#atlas",
        label: "Pathway Atlas (Explore)",
        blurb: "Every brain tumor has a path — walk it one branch at a time.",
      },
      {
        href: "/my-page",
        label: "My Page",
        blurb: "Your tumor type and grade on one page, with questions for the next appointment.",
      },
      {
        href: "/visit-brief",
        label: "Visit Brief",
        blurb: "One printable page for the appointment: snapshot, medicines, protocol position, the last two weeks, and your checked-off questions — assembled from your own on-device records.",
      },
      {
        href: "/centers",
        label: "Centers & Specialists",
        blurb: "26 US brain tumor programs by region, with verified specialists. Not a ranking.",
      },
      {
        href: "/trials",
        label: "Clinical Trials",
        blurb: "Live search of recruiting brain tumor trials.",
      },
      {
        href: "/second-opinion",
        label: "Second Opinion",
        blurb: "How it actually works — records, DICOM scans, pathology, and a script for your team.",
      },
    ],
  },
  {
    id: "live",
    title: "Live With It",
    promise: "Daily life at home, tracked and explained.",
    links: [
      {
        href: "/what-to-expect",
        label: "What to Expect",
        blurb: "Side effects in plain words — radiation, TMZ, steroids, surgery, seizure medicines, TTFields: what it feels like, when it peaks, what helps, when to call.",
      },
      {
        href: "/between-scans",
        label: "Between Scans",
        blurb: "Life on watch after treatment: how often scans usually come, why 'stable' is the good word, scanxiety, and the family's job in the intervals.",
      },
      {
        href: "/life-at-home",
        label: "Life at Home",
        blurb: "Home-care checklists, plus behavior and memory changes — by cause, in plain words.",
      },
      {
        href: "/tracker",
        label: "Tracker",
        blurb: "Where you are in the protocol (day, cycle, fraction), seizure log, medicines and steroid taper, symptom diary — stored only on your device.",
      },
      {
        href: "/evidence",
        label: "Evidence & Research",
        blurb: "Keto, fasting, TTFields, supplements — graded Established, Emerging, or Unproven, with sources.",
      },
      {
        href: "/red-flags",
        label: "Red Flags",
        blurb: "When to call the care team now, and what can wait for the next visit.",
      },
      {
        href: "/logistics",
        label: "Logistics & Support",
        blurb: "Insurance appeals, FMLA, disability, travel and lodging, telling the kids and an employer.",
      },
    ],
  },
  {
    id: "connect",
    title: "Connect",
    promise: "People on the same road, and words for everyone else.",
    links: [
      {
        href: "/what-to-say",
        label: "What to Say — and How to Help",
        blurb: "For friends, family, and coworkers: the words that help, the help that matters, and when it matters most. The page a family sends instead of answering 'how can I help?' twenty times.",
      },
      {
        href: "/community",
        label: "Community",
        blurb: "Questions families actually ask — post-op care, LITT, caregiving — with curated answers.",
      },
      {
        href: "/connect",
        label: "Connect",
        blurb: "Find people who have been through the same tumor, grade, and road.",
      },
      {
        href: "/family-update",
        label: "Family Update",
        blurb: "Compose one update that keeps everyone informed — copy it anywhere.",
      },
    ],
  },
];

export const YOUR_PAGES: DoorLink[] = [
  {
    href: "/my-page",
    label: "My Page",
    blurb: "Your one-page brief and appointment question builder.",
  },
  {
    href: "/saved",
    label: "Saved",
    blurb: "Pages, terms, and preferences saved on this device.",
  },
];

export interface Situation {
  title: string;
  line: string;
  links: DoorLink[];
}

export const SITUATIONS: Situation[] = [
  {
    title: "Symptoms that won't go away — no scan yet",
    line: "Weeks of headaches or dizziness, sent from ears to allergies and back. Before there is a scan to decode, there is this: the signs, and how to get heard.",
    links: [
      { href: "/early-signs", label: "Early signs — when to push for a scan", blurb: "" },
      { href: "/tracker", label: "Start a symptom diary", blurb: "" },
      { href: "/red-flags", label: "Red flags — when to call now", blurb: "" },
      { href: "/ask", label: "Ask a question", blurb: "" },
    ],
  },
  {
    title: "The scan found something — no name yet",
    line: "A mass on an MRI, a neurologist's careful words, and no diagnosis yet. This is the road's first mile — start here.",
    links: [
      { href: "/journey", label: "See the road ahead", blurb: "" },
      { href: "/plain-words#report-decoder", label: "Decode the MRI report", blurb: "" },
      { href: "/plain-pictures", label: "See a scan, plainly", blurb: "" },
      { href: "/ask", label: "Ask a question", blurb: "" },
    ],
  },
  {
    title: "Just diagnosed",
    line: "The first days are language and shock. Start with what it is and what the words mean.",
    links: [
      { href: "/start", label: "Start here — the guided path", blurb: "" },
      { href: "/my-page", label: "Your one-page brief", blurb: "" },
      { href: "/plain-words", label: "Decode the words", blurb: "" },
      { href: "/anatomy", label: "See the brain, plainly", blurb: "" },
      { href: "/stats", label: "The numbers, in context", blurb: "" },
    ],
  },
  {
    title: "Surgery is done — heading home",
    line: "The hospital hands you a person and a folder. Here is the home half of care.",
    links: [
      { href: "/life-at-home", label: "Home-care checklists", blurb: "" },
      { href: "/red-flags", label: "Red flags — when to call", blurb: "" },
      { href: "/tracker", label: "Start the daily tracker", blurb: "" },
      { href: "/family-update", label: "Update the family once", blurb: "" },
    ],
  },
  {
    title: "In treatment now",
    line: "Radiation, medicines, scans, waiting. Track it, question it, check what else exists.",
    links: [
      { href: "/tracker", label: "Meds, tapers & symptoms", blurb: "" },
      { href: "/between-scans", label: "Between scans — life on watch", blurb: "" },
      { href: "/trials", label: "Search live trials", blurb: "" },
      { href: "/evidence", label: "What the research says", blurb: "" },
      { href: "/second-opinion", label: "Get a second opinion", blurb: "" },
    ],
  },
  {
    title: "I'm a caregiver or family",
    line: "You are holding the logistics, the updates, and the worry. This half is for you.",
    links: [
      { href: "/life-at-home", label: "Behavior & memory changes", blurb: "" },
      { href: "/community", label: "Questions families ask", blurb: "" },
      { href: "/logistics", label: "Work, insurance & travel", blurb: "" },
      { href: "/connect", label: "Find people on this road", blurb: "" },
    ],
  },
];
