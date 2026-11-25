// Brain anatomy in plain words — original schematic content.
// Every entry answers three family questions: what does this part do,
// what might we notice if a tumor or treatment affects it, and where
// do we go next on this site. General information, not medical advice.

export interface BrainPart {
  id: string;
  name: string;
  plainName: string;
  color: string;
  does: string;
  notice: string[];
  familyNote: string;
  links: { href: string; label: string }[];
}

export const brainParts: BrainPart[] = [
  {
    id: "frontal",
    name: "Frontal lobe",
    plainName: "The front — personality, planning, and get-up-and-go",
    color: "#b4552d",
    does: "The frontal lobe is the brain's manager. It handles planning, judgment, motivation, self-control, and much of what families call personality. The left frontal lobe also holds Broca's area, a key speech-production area in most people.",
    notice: [
      "Personality or behavior change — blunter, quieter, less interested, or less inhibited than before",
      "Apathy that looks like laziness: knowing what to do but not starting",
      "Trouble planning, organizing, or finishing multi-step tasks",
      "Weakness on the opposite side of the body (the back edge of the frontal lobe carries movement)",
      "Word-finding or speech trouble when the dominant side is involved",
    ],
    familyNote:
      "This is the entry families ask for most: a frontal-lobe tumor can change who someone seems to be before it changes anything a scan report names. Flat motivation after a frontal tumor is a symptom, not a character flaw — he is not lazy, and she is not 'not trying.' Naming that out loud, early, protects the relationship for everything that follows.",
    links: [
      { href: "/life-at-home#behavior", label: "Behavior & memory changes — by cause" },
      { href: "/glossary", label: "Glossary — frontal lobe & more" },
      { href: "/red-flags", label: "Red flags — sudden changes to call about" },
    ],
  },
  {
    id: "temporal",
    name: "Temporal lobe",
    plainName: "The sides, by the ears — memory, language, and sound",
    color: "#1f5c40",
    does: "The temporal lobes handle hearing, understanding language, and forming new memories (through the hippocampus, deep inside). The dominant temporal lobe — usually the left — is central to understanding words; both sides help you recognize faces, music, and meaning.",
    notice: [
      "Forgetting recent conversations while old memories stay clear",
      "Hearing speech but struggling to understand it, or using the wrong words",
      "Seizures that start with a strange smell, taste, déjà vu, or a rising feeling in the stomach",
      "Trouble recognizing familiar faces or places",
      "Mood or emotional changes",
    ],
    familyNote:
      "Memory trouble from a temporal tumor is usually about making new memories, not losing old ones — the childhood stories stay while this morning's conversation slips. Writing things down is not a crutch here; it is the treatment-adjacent tool that actually works.",
    links: [
      { href: "/life-at-home#behavior", label: "Behavior & memory changes — what helps" },
      { href: "/node/ward-seizures", label: "Seizures & EEG — in the Atlas" },
      { href: "/glossary", label: "Glossary — seizures, hippocampus & more" },
    ],
  },
  {
    id: "parietal",
    name: "Parietal lobe",
    plainName: "The top-back — touch, space, and where your body is",
    color: "#c99a2e",
    does: "The parietal lobe maps touch, position, and space: where your limbs are without looking, how objects fit together, and — on the dominant side — much of reading, writing, and number sense.",
    notice: [
      "Numbness or clumsiness on one side",
      "Ignoring one side of space — food left on half the plate, bumping into door frames on one side",
      "Trouble with reading, writing, or simple math that used to be easy",
      "Getting lost in familiar places",
      "Difficulty dressing or judging distances",
    ],
    familyNote:
      "One-sided neglect looks like carelessness and is not. If he eats only the right half of the plate, rotate the plate and watch what happens — small adaptations like that are real home care, and the Life at Home page collects more of them.",
    links: [
      { href: "/life-at-home", label: "Life at Home — mobility & safety" },
      { href: "/red-flags", label: "Red flags — new weakness or numbness" },
    ],
  },
  {
    id: "occipital",
    name: "Occipital lobe",
    plainName: "The very back — vision",
    color: "#5b7fa6",
    does: "The occipital lobe turns signals from the eyes into sight. Each side processes the opposite half of the visual world from both eyes — which is why a tumor here affects a side of vision, not one eye.",
    notice: [
      "Loss of the same side of vision in both eyes (for example, everything to the left disappears)",
      "Bumping into objects on one side, missing words at the edge of a page",
      "Visual distortions or seeing patterns",
      "Driving becoming unsafe — often before the person notices it themselves",
    ],
    familyNote:
      "Vision-field loss is a driving-safety issue even when eyesight 'seems fine' reading a chart. If part of the visual field is gone, driving needs an honest conversation with the care team — see the driving section on Life at Home.",
    links: [
      { href: "/life-at-home#home-care", label: "Life at Home — driving restrictions" },
      { href: "/red-flags", label: "Red flags — sudden vision change" },
    ],
  },
  {
    id: "cerebellum",
    name: "Cerebellum",
    plainName: "The small brain at the back-bottom — balance and coordination",
    color: "#7a4f8f",
    does: "The cerebellum fine-tunes movement: balance, walking, hand coordination, and clear speech timing. It holds more neurons than the rest of the brain combined, packed into a small space under the back of the skull.",
    notice: [
      "Unsteady walking, veering, or new falls",
      "Clumsy hands — handwriting, buttons, and utensils get harder",
      "Slurred or scanning speech",
      "Dizziness, nausea, or eye-movement problems",
      "Headache from pressure — the back compartment of the skull is tight, so tumors here block fluid flow early",
    ],
    familyNote:
      "Tumors in this back compartment (the posterior fossa) often announce themselves through balance and through fluid buildup, not through thinking changes. New unsteadiness in a child or adult with headaches deserves a prompt call, not a wait-and-see.",
    links: [
      { href: "/life-at-home#home-care", label: "Life at Home — fall prevention" },
      { href: "/anatomy", label: "Ventricles & fluid — why pressure builds" },
    ],
  },
  {
    id: "brainstem",
    name: "Brainstem",
    plainName: "The stalk — breathing, swallowing, wakefulness, and every signal's highway",
    color: "#9c2b1e",
    does: "The brainstem connects the brain to the spinal cord and runs the basics: breathing, heart rate, blood pressure, swallowing, eye movements, and staying awake. Every signal between brain and body passes through it, which is why this small area is treated with such respect — and why surgery here is limited and radiation or other approaches often lead.",
    notice: [
      "Double vision or eyes not moving together",
      "Trouble swallowing, choking, or a weaker cough",
      "Facial weakness or numbness",
      "Weakness that can affect both sides",
      "Unusual sleepiness — a same-day call, not a wait",
    ],
    familyNote:
      "Words families hear for this area: midbrain, pons, and medulla are its three floors, top to bottom. 'Inoperable' for a brainstem tumor usually means surgery cannot safely reach it — it does not mean nothing can be done; biopsies, radiation, and trials are separate conversations.",
    links: [
      { href: "/red-flags", label: "Red flags — sleepiness & swallowing" },
      { href: "/trials", label: "Trials — including brainstem tumor studies" },
    ],
  },
  {
    id: "ventricles",
    name: "Ventricles & CSF (the fluid)",
    plainName: "The fluid spaces — cushion, circulation, and what 'fluid buildup' means",
    color: "#3e9bb5",
    does: "The ventricles are connected fluid-filled spaces deep in the brain. They make and circulate cerebrospinal fluid (CSF) — a clear fluid that cushions the brain, carries nutrients, and removes waste. CSF is made inside the ventricles, flows through narrow passages, bathes the outside of the brain and spinal cord, and is reabsorbed into the bloodstream. You make roughly a pint (about 500 mL) a day, and the whole supply turns over several times daily.",
    notice: [
      "A tumor, swelling, or debris can block a narrow passage — fluid keeps being made but cannot drain, so pressure rises. This is hydrocephalus, the 'fluid buildup' or 'water on the brain' families hear about",
      "Signs of rising pressure: headache that is worse in the morning or when lying flat, vomiting, vision changes, increasing sleepiness",
      "Treatment words: an EVD is a temporary drain tube placed to let fluid out and relieve pressure; a shunt is a permanent internal tube that reroutes fluid, usually to the abdomen; an ETV is an operation that makes a new internal doorway for fluid",
    ],
    familyNote:
      "When the team says 'we're watching the fluid,' this system is what they mean. The ventricles are plumbing with no spare room: a small blockage in a narrow passage matters out of proportion to its size, and relieving pressure often relieves symptoms within hours — which is why new morning headaches plus vomiting are always a same-day call here.",
    links: [
      { href: "/node/ward-evd", label: "The drain (EVD) — in the Atlas" },
      { href: "/node/ward-edema", label: "Swelling (edema) — in the Atlas" },
      { href: "/red-flags", label: "Red flags — pressure symptoms" },
      { href: "/glossary", label: "Glossary — hydrocephalus, shunt, EVD" },
    ],
  },
  {
    id: "corpus-callosum",
    name: "Corpus callosum (the bridge)",
    plainName: "The bridge between the two halves — and what 'butterfly' means",
    color: "#d4698a",
    does: "The corpus callosum is a thick band of fibers connecting the left and right halves of the brain, letting them share information. It arches over the ventricles. A tumor that grows across it spreads into both hemispheres at once.",
    notice: [
      "A glioma crossing the corpus callosum shows on scans as a shape with 'wings' on both sides — radiology reports call this a butterfly glioma",
      "Because it involves both halves, surgery usually cannot remove all of it; radiation and systemic treatment tend to lead",
      "Mixed symptoms from both sides: thinking speed, coordination between hands, and awareness can all be affected",
    ],
    familyNote:
      "'Butterfly' in a report sounds almost gentle; what it actually tells the team is geography — the tumor has crossed the midline bridge. That single fact shapes the whole treatment sequence, which is why the Atlas gives crossing and infiltration their own branches.",
    links: [
      { href: "/", label: "Explore the Atlas — infiltration & butterfly paths" },
      { href: "/glossary", label: "Glossary — butterfly glioma, infiltration" },
    ],
  },
  {
    id: "motor-sensory",
    name: "Motor & sensory strip",
    plainName: "The movement & feeling band — across the top, ear to ear",
    color: "#2e7d6b",
    does: "Running across the top of the brain, just behind the frontal lobe's back edge, is the motor strip (movement), with the sensory strip (touch and position) just behind it in the parietal lobe. The body is mapped upside-down along it: the leg area sits at the top-middle, the hand and face areas lower and to the side. This is the 'eloquent' tissue surgeons map most carefully.",
    notice: [
      "Weakness or numbness in one body part — a hand, a face, a leg — pointing back to a spot on the strip",
      "Seizures that start in one small place (a twitching thumb, one side of the face) before spreading — a focal seizure",
      "Why teams do awake mapping or stimulation mapping during surgery: to find this strip in this person, not in a textbook",
    ],
    familyNote:
      "When a report says a tumor is 'near eloquent cortex,' this strip is usually what it means. Nearness to the strip — more than size alone — is what limits how much tumor a surgeon can safely take, and it is a fair, important question to ask about directly.",
    links: [
      { href: "/node/tx-surgery", label: "Surgery & mapping — in the Atlas" },
      { href: "/node/ward-seizures", label: "Seizures — focal vs generalized" },
    ],
  },
];
