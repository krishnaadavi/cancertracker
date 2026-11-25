// Community hub v1: fixed categories with seeded, curated Q&A threads.
// Threads are written as topic prompts based on the question patterns
// brain-tumor families actually post in family groups (question checklists
// by phase, "what happens next", logistics, finding people on the same
// road). They are NOT posts by real people, and nothing here is presented
// as one. Answers are curated summaries, not medical advice.

export interface CommunityThread {
  id: string;
  category: string;
  question: string;
  promptNote: string;
  answer: string[];
  links: { href: string; label: string }[];
}

export const COMMUNITY_CATEGORIES = [
  "Post-op care",
  "LITT",
  "Family counseling",
  "Success stories",
] as const;

export const communityThreads: CommunityThread[] = [
  {
    id: "postop-first-week",
    category: "Post-op care",
    question: "What does the first week at home after a craniotomy actually look like?",
    promptNote: "A question families ask again and again in the days before discharge.",
    answer: [
      "Fatigue is usually the headline — sleeping a lot in the first weeks is normal, not a warning sign by itself. Headaches, a swollen or bruised face (especially around the eyes), and a sore jaw from the surgery position are all common and usually ease day by day.",
      "The practical setup helps: medicines on a written schedule (steroids are often being tapered — keep the taper sheet on the fridge), a simple log of temperature, symptoms, and any new weakness or speech change, and one person who owns the 'call the team' decision so it doesn't get debated at 2 a.m.",
      "Know the short list that is always a same-day call or a trip in — it's on the Red Flags page — and keep the team's after-hours number in the log, not in someone's memory.",
    ],
    links: [
      { href: "/node/tx-surgery", label: "Surgery (craniotomy) — phases & recovery" },
      { href: "/red-flags", label: "Red flags — when to call now" },
      { href: "/node/ward-neuro-checks", label: "Neuro checks — why so often?" },
    ],
  },
  {
    id: "postop-what-next",
    category: "Post-op care",
    question: "Surgery is done. What happens next, and when do we know the plan?",
    promptNote: "The 'what happens next' question — the most common pattern in family groups.",
    answer: [
      "The wait after surgery is usually for pathology: type, grade, and markers (like IDH and MGMT) take several days, and those results — not the surgery alone — decide the sequence that follows: radiation, chemotherapy, TTFields, trials, or watching with scans.",
      "Use the wait to build your question list for the results appointment. The appointment question builder on My Page is organized by topic for exactly this moment, and bringing the pathology report home (paper or portal copy) makes every later conversation easier.",
    ],
    links: [
      { href: "/my-page", label: "My Page — question builder by topic" },
      { href: "/node/dx-biopsy-done", label: "The answers are in: type, grade, markers" },
      { href: "/glossary", label: "Glossary — pathology words in plain language" },
    ],
  },
  {
    id: "litt-one-or-three",
    category: "LITT",
    question: "The team said 'maybe two or three lasers' for LITT. What decides that?",
    promptNote: "Asked whenever LITT is offered — families hear a number of lasers before they hear why.",
    answer: [
      "It's about shape, not severity. Each laser placement follows a planned path (a trajectory) and heats a zone around it. A small, round tumor may be covered by one trajectory; a larger or irregular tumor can need two or three so the heat reaches the whole shape. The team plans the number from the MRI before the procedure.",
      "Good questions to ask: how much of the tumor will the planned trajectories cover, what working brain areas does each path pass near, and does the number of placements change hospital time or expected swelling?",
    ],
    links: [
      { href: "/node/tx-litt", label: "LITT — laser therapy, in depth" },
      { href: "/glossary", label: "Glossary — trajectory & ablation" },
    ],
  },
  {
    id: "litt-swelling",
    category: "LITT",
    question: "Days after LITT, swelling got worse before it got better. Is that expected?",
    promptNote: "Post-LITT swelling is the branch families are least prepared for.",
    answer: [
      "Often, yes. LITT destroys tumor tissue in place, and the body clears that tissue slowly — swelling around the treated area commonly peaks in the days after the procedure and is treated first with steroids, which are then tapered. A scan soon after LITT can also look worse before it looks better.",
      "Expected is not the same as 'always fine': worsening headache, new weakness, confusion, a seizure, or symptoms that keep escalating despite steroids are same-day calls. Occasionally, fluid and dead tissue raise pressure enough that a further operation to drain and remove tissue is discussed — uncommon, but a planned-for branch, not an improvisation.",
    ],
    links: [
      { href: "/node/segue-litt-edema", label: "Fluid buildup after LITT" },
      { href: "/node/tx-steroids", label: "Steroids (dexamethasone) & tapering" },
      { href: "/red-flags", label: "Red flags — when to call now" },
    ],
  },
  {
    id: "family-telling-people",
    category: "Family counseling",
    question: "How do we tell family — and keep everyone updated without living on the phone?",
    promptNote: "A logistics-and-feelings question that comes up in almost every family thread.",
    answer: [
      "Two things families say helped: one spokesperson, and one update rhythm. Pick one person (often not the primary caregiver) who relays news outward, and send one written update at a predictable time instead of answering the same questions all day. The Family Update page here composes that update for you to copy and send wherever your family actually is.",
      "For telling children, the consistent advice from counselors is honest, simple, and repeated: name what is happening in plain words, say what will stay the same, and expect to have the conversation more than once. Your center's social work team can help you plan it — asking them is a normal part of their job, not an extra.",
    ],
    links: [
      { href: "/family-update", label: "Family Update — compose one update for everyone" },
      { href: "/connect", label: "Connect — find a family on the same road" },
    ],
  },
  {
    id: "family-caregiver",
    category: "Family counseling",
    question: "I'm the caregiver and I'm running on empty. What actually helps?",
    promptNote: "Caregiver exhaustion is one of the most-posted topics in family groups.",
    answer: [
      "The pattern in families' own posts is rarely 'a big break fixed it' — it's smaller, scheduled relief: one person who takes a specific recurring slot (a scan day, a night, the pharmacy run), accepting the offered help by assigning it a job, and one non-medical appointment of your own that you keep even in bad weeks.",
      "Caregiver support is a real service at most brain tumor centers — support groups, social workers, and counseling for caregivers specifically — and national organizations run caregiver programs you can join from home (see Community voices below). If low mood, anxiety, or sleeplessness is becoming the daily baseline, tell your own doctor; that's a health issue, not a character one.",
    ],
    links: [
      { href: "/connect", label: "Connect — talk to someone who has been the caregiver" },
      { href: "/centers", label: "Centers & Specialists — support services by program" },
    ],
  },
  {
    id: "stories-what-helps",
    category: "Success stories",
    question: "What makes a shared story actually helpful to the next family?",
    promptNote: "A prompt for storytellers — this category collects stories by review, below.",
    answer: [
      "From the stories families say they return to: the timeline (diagnosis, treatment sequence, where you are now), the turning points and what the team did at each one, the practical details nobody warns you about (the taper sheet on the fridge, the scan-day routine), and honest notes on what was hard — not only the outcome.",
      "Stories here are shared with the storyteller's permission and reviewed before anything is published. Nothing is posted automatically, and you choose the name your story appears under. Use the form below when you're ready — there is no deadline on hope, and an unfinished road is still a story worth telling.",
    ],
    links: [
      { href: "/trials", label: "Trials — one way some stories turn" },
      { href: "/connect", label: "Connect — meet the people behind stories like yours" },
    ],
  },
];

export const communityVoices = [
  {
    name: "American Brain Tumor Association (ABTA)",
    note: "Patient & caregiver support, educational meetings, and a care line staffed by health-care professionals.",
    url: "https://www.abta.org",
  },
  {
    name: "National Brain Tumor Society (NBTS)",
    note: "Support communities, support groups, and advocacy for patients and families across all brain tumor types.",
    url: "https://braintumor.org",
  },
  {
    name: "National Cancer Institute — Brain Tumors",
    note: "The federal plain-language hub for brain tumor types, treatment, and coping resources.",
    url: "https://www.cancer.gov/types/brain",
  },
];
