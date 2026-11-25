import glossaryRaw from "../content/glossary.json";
import guidesRaw from "../content/guides.json";

export interface GlossaryTerm {
  term: string;
  aka: string[];
  cat: string;
  short: string;
  plain: string;
  matters: string;
  ask: string[];
}

export interface Guide {
  id: string;
  name: string;
  selector: string;
  gradeNote: string;
  whatItMeans: string;
  wordsYoullHear: string[];
  treatmentsDiscussed: string[];
  questions: string[];
  trialsNote: string;
}

export interface QuestionTopic {
  topic: string;
  questions: string[];
}

// Five terms defined in docs/pathway-atlas-spec-2026-11-23.md, added so the
// site serves the full 57-term library the atlas links to.
const extraTerms: GlossaryTerm[] = [
  {
    term: "Butterfly glioma",
    aka: ["butterfly GBM", "corpus callosum glioma"],
    cat: "Tumor types",
    short: "A glioma that grows across the corpus callosum into both halves of the brain.",
    plain:
      "Some gliomas grow across the corpus callosum — the bridge of fibers connecting the brain's two halves — so on a scan they spread into both hemispheres in a shape that looks like a butterfly. Because the tumor is woven through both sides and through the bridge itself, open surgery usually cannot be the main tool; teams lean on biopsy for diagnosis, then radiation, chemotherapy, trials, or laser therapy (LITT) in selected cases.",
    matters:
      "The butterfly shape explains why the plan often skips big surgery: removing tumor from both hemispheres and the bridge between them would damage the connections the brain needs. It also explains why LITT is sometimes discussed for these tumors.",
    ask: [
      "Is surgery realistic here, or is biopsy the safer step?",
      "Would laser therapy (LITT) be an option for this tumor?",
      "What is the sequence after biopsy — radiation, chemotherapy, a trial?",
    ],
  },
  {
    term: "Infiltration",
    aka: ["infiltrative tumor", "infiltrating glioma", "tumor spread into brain"],
    cat: "Grading and biology",
    short: "Tumor cells mixing into healthy brain tissue beyond the visible edge.",
    plain:
      "Many gliomas do not sit in the brain like a marble. Their cells mix into the healthy tissue around the visible tumor, like roots spreading past the edge of a plant. A scan shows the main mass, but individual tumor cells can be present in tissue that looks normal. That is why surgery talks about removing the visible tumor rather than 'getting it all,' and why radiation and medicines follow surgery even when the scan looks clean.",
    matters:
      "Infiltration is the reason gliomas tend to come back near where they started, and why treatment is a sequence rather than one operation. It is not a failure of the surgeon — it is how this kind of tumor grows.",
    ask: [
      "How far does the infiltration seem to reach on the scan?",
      "Does infiltration change what surgery can safely do?",
      "How will follow-up scans watch the tissue around the tumor?",
    ],
  },
  {
    term: "Trajectory (LITT)",
    aka: ["laser trajectory", "fiber placement", "probe path"],
    cat: "Surgery and procedures",
    short: "The planned path of one laser placement during LITT.",
    plain:
      "In laser therapy (LITT), the surgeon plans the exact path — the trajectory — that the thin laser fiber will take through a small hole in the skull to reach the tumor. A small, round tumor may need one trajectory. A larger or irregular tumor may need two or three placements so the heat covers the whole shape. The team plans each trajectory from the scans before the procedure.",
    matters:
      "Hearing 'two trajectories' or 'three trajectories' is about covering the tumor's shape, not about things going wrong. More placements can mean a longer procedure and a little more swelling afterward.",
    ask: [
      "How many trajectories are planned, and why that number?",
      "What working brain areas does each path pass near?",
      "Does the number of placements change recovery or hospital time?",
    ],
  },
  {
    term: "Ablation",
    aka: ["thermal ablation", "laser ablation", "tissue ablation"],
    cat: "Surgery and procedures",
    short: "Destroying tissue with heat instead of removing it.",
    plain:
      "Ablation means destroying tissue in place rather than cutting it out. In LITT, laser heat ablates tumor tissue while MRI temperature maps are watched live, so the team can see the heated zone grow and stop at the planned boundary. The destroyed tissue is not taken out — the body clears it slowly over the following weeks, which is one reason swelling can peak a few days after the procedure.",
    matters:
      "Because ablated tissue stays in place while it breaks down, a follow-up scan soon after LITT can look worse before it looks better. The team judges the result on later scans, not the first one.",
    ask: [
      "How much of the tumor did the ablation cover?",
      "When is the follow-up MRI that shows what was ablated?",
      "What swelling should we expect as the tissue breaks down?",
    ],
  },
  {
    term: "Neuro check",
    aka: ["neuro checks", "neurological check", "neuro obs"],
    cat: "Care and the team",
    short: "A short, repeated bedside exam — alertness, pupils, strength, speech.",
    plain:
      "A neuro check is a brief bedside exam the nursing team repeats on a schedule — sometimes every hour at first. They check how alert the person is, whether the pupils react evenly, how strong the grip and leg movements are, and whether speech is clear. Each check takes a minute or two. The point is comparison: a change from the last check can be the earliest sign of swelling or bleeding, long before a scan would be ordered.",
    matters:
      "Frequent neuro checks can feel relentless — waking someone through the night is nobody's idea of rest — but they are the safety net after brain surgery or a procedure. A change caught by a neuro check is a change caught early.",
    ask: [
      "How often will neuro checks happen, and for how long?",
      "What change in a neuro check would make you call the doctor or order a scan?",
      "Is there anything we can watch for between checks?",
    ],
  },
];

export const glossary: GlossaryTerm[] = [
  ...(glossaryRaw as GlossaryTerm[]),
  ...extraTerms,
];

export const glossaryCategories: string[] = Array.from(
  new Set(glossary.map((t) => t.cat))
);

const guidesData = guidesRaw as unknown as {
  guides: Guide[];
  questionBank: QuestionTopic[];
};

export const guides: Guide[] = guidesData.guides;
export const questionBank: QuestionTopic[] = guidesData.questionBank;

export function findTerm(query: string): GlossaryTerm | null {
  const q = query.trim().toLowerCase();
  if (!q) return null;
  for (const t of glossary) {
    if (t.term.toLowerCase() === q) return t;
    if (t.aka.some((a) => a.toLowerCase() === q)) return t;
  }
  for (const t of glossary) {
    if (t.term.toLowerCase().includes(q) || q.includes(t.term.toLowerCase()))
      return t;
    if (
      t.aka.some(
        (a) => a.toLowerCase().includes(q) || q.includes(a.toLowerCase())
      )
    )
      return t;
  }
  return null;
}

export function termsInText(text: string): GlossaryTerm[] {
  const lower = text.toLowerCase();
  const found: GlossaryTerm[] = [];
  for (const t of glossary) {
    const names = [t.term, ...t.aka].map((n) =>
      n.toLowerCase().replace(/\s*\(.*?\)\s*/g, "").trim()
    );
    if (names.some((n) => n.length >= 3 && lower.includes(n))) found.push(t);
  }
  return found;
}

export function termSlug(term: string): string {
  return term
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function termBySlug(slug: string): GlossaryTerm | undefined {
  return glossary.find((t) => termSlug(t.term) === slug);
}

export const DISCLAIMER =
  "This app explains information only. It is not medical advice and does not recommend treatment. Your care team's guidance comes first.";

export const TUMOR_TYPES = [
  { id: "glioblastoma", label: "Glioblastoma" },
  { id: "glioma", label: "Glioma (astrocytoma / oligodendroglioma)" },
  { id: "meningioma", label: "Meningioma" },
  { id: "brain-mets", label: "Brain metastases" },
] as const;

export const ROLES = ["Patient", "Caregiver", "Family member", "Friend"] as const;
export const GRADES = ["1", "2", "3", "4", "Not sure"] as const;
