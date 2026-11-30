// Early Signs — the pre-diagnosis stage. Curated from the American Brain
// Tumor Association, the National Cancer Institute, and the NHS symptom
// pages (linked on the page). This content teaches advocacy, not
// diagnosis: most of these symptoms are usually something minor, and the
// page says so. Its claim is narrower — a persistent, worsening pattern
// deserves one scan to close the question.

export interface Sign {
  name: string;
  plain: string;
  watch: string;
}

export const SIGNS: Sign[] = [
  {
    name: "Headaches that change",
    plain:
      "A new headache pattern in someone who rarely gets them — or headaches that keep coming back and slowly get worse over weeks.",
    watch:
      "Worse in the morning or after lying down, worse when bending or coughing, arriving with nausea, or no longer touched by the usual painkiller.",
  },
  {
    name: "Dizziness and balance trouble",
    plain:
      "Feeling unsteady, a room that spins and doesn't settle, new clumsiness, or falls that didn't used to happen.",
    watch:
      "This is the symptom most often sent first to ears and allergies — sometimes rightly. It earns a second look when it persists or keeps getting worse.",
  },
  {
    name: "Vision changes",
    plain:
      "Blurred or double vision, losing the side edges of what you can see, or brief gray-outs.",
    watch: "New vision trouble plus headaches together is a combination to say out loud at the visit.",
  },
  {
    name: "A first seizure",
    plain:
      "A seizure in an adult who has never had one is never a wait-and-see. It needs urgent evaluation and a brain scan.",
    watch: "This one skips the line — same-day urgent care or the ER, not a routine appointment.",
  },
  {
    name: "Thinking and personality changes",
    plain:
      "Memory slips, confusion, trouble finding words, or a personality shift — often noticed by family before the person notices it themselves.",
    watch: "If people who know them well are saying \"you're not yourself,\" that observation is medical information. Bring it.",
  },
  {
    name: "Weakness, numbness, or speech trouble",
    plain:
      "One-sided weakness or numbness, dropping things, a dragging foot, or speech that becomes slurred or effortful.",
    watch: "Sudden onset is an emergency — call 911. Slowly appearing over days to weeks still needs prompt attention.",
  },
  {
    name: "Nausea and vomiting without a cause",
    plain: "Feeling sick or vomiting with no stomach bug, food, or medicine to explain it — especially in the mornings.",
    watch: "Paired with headaches, this is a classic pattern that gets misread as a stomach or stress problem.",
  },
  {
    name: "One-sided hearing changes",
    plain: "Hearing loss or ringing in one ear only, that persists.",
    watch: "Often an ear problem, and ENT is a reasonable first stop — but if treatment doesn't change it, ask what else it could be.",
  },
];

export const BOUNCE_POINTS: string[] = [
  "Headaches and dizziness walk into clinics every day, and the cause is usually ears, sinuses or allergies, migraine, blood pressure, eyes, or stress. Starting there is normal medicine, not a mistake.",
  "The failure is quieter: the visit ends with a guess and a medicine, and when it doesn't work, the next visit starts over with a different guess — weeks apart, nobody stepping back to look at the whole pattern.",
  "Families tell this story again and again: ENT, then allergies, then new glasses, then stress — and the MRI that finally explained everything came six weeks, sometimes months, after the first visit.",
  "Knowing the pattern is what lets you interrupt it — politely, with dates and facts, at the right moment.",
];

export const PUSH_SIGNALS: string[] = [
  "It has been two to three weeks and it is not going away",
  "It is getting worse, not better — or the medicine for the first guess is not working",
  "Two or more signs are arriving together (headaches with vision changes, dizziness with weakness)",
  "A brand-new neurological sign appears at any point — weakness, speech trouble, a personality change",
  "A first seizure — that one is same-day urgent, always",
];

export const SCRIPTS: { when: string; say: string }[] = [
  {
    when: "Asking for the scan",
    say: "This has been going on for [six weeks] and it's getting worse, not better. I'd like a brain MRI to rule out anything serious. Can we order that — or refer me to neurology?",
  },
  {
    when: "Bringing your notes",
    say: "I wrote down the dates and what happened each time. It's the pattern that worries me — can we look at it together?",
  },
  {
    when: "If you're told to wait",
    say: "I understand. Please note in my chart that I asked about imaging today. And tell me plainly: what change should make me come back sooner — or go to the ER?",
  },
  {
    when: "If you're still stuck",
    say: "A second opinion is not an insult to anyone — it is a normal step, and this site has a whole page on how to ask for one. Urgent care or the ER is the right call the moment any red-flag sign appears.",
  },
];

export const SOURCES: { name: string; href: string; note: string }[] = [
  {
    name: "American Brain Tumor Association — Signs & Symptoms",
    href: "https://www.abta.org/about-brain-tumors/brain-tumor-signs-symptoms/",
    note: "The symptom list this page is curated from.",
  },
  {
    name: "National Cancer Institute — Brain and Spinal Cord Tumors",
    href: "https://www.cancer.gov/types/brain/patient/adult-brain-treatment-pdq",
    note: "Symptoms, diagnosis, and how brain tumors are found.",
  },
  {
    name: "NHS — Brain tumour symptoms",
    href: "https://www.nhs.uk/conditions/brain-tumour/symptoms/",
    note: "When a headache pattern means see a doctor promptly.",
  },
];
