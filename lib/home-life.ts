// Life at Home: practical home-care checklists and a by-cause guide to
// behavior & memory changes. Curated general information only — a care
// team's discharge instructions for a specific person override anything
// here, and the pages say so wherever it matters.

export interface Checklist {
  id: string;
  title: string;
  intro: string;
  items: string[];
}

export const homeChecklists: Checklist[] = [
  {
    id: "first-week",
    title: "First week home after surgery",
    intro: "The headline of week one is rest. Sleeping a lot, headaches that ease day by day, a bruised or swollen face, and low appetite are all common. Recovery is measured in weeks, and a good day followed by a wiped-out day is the normal pattern, not a setback.",
    items: [
      "Set up a rest spot with water, tissues, phone charger, and the medication list within reach",
      "Keep a simple log: temperature, medicines given, headaches, and anything new (weakness, speech change, confusion)",
      "Short walks inside the house several times a day, as the discharge team advised — movement helps, marathons do not",
      "One person owns the 'do we call?' decision, with the team's after-hours number saved in their phone",
      "Visitors in small doses — company is medicine, and also tiring; it is fine to ration it",
      "Know the Red Flags list before you need it (link below), not during a scare",
    ],
  },
  {
    id: "incision",
    title: "Incision & wound care basics",
    intro: "Follow your discharge sheet exactly — teams differ on dressings, staples, and washing. These are the common general patterns, not a substitute for that sheet.",
    items: [
      "Wash hands before touching anywhere near the incision",
      "Keep the incision clean and dry unless your team said otherwise; ask before getting it wet",
      "Do not pick at scabs, glue, or steri-strips — they fall off on their own schedule",
      "No creams, oils, or home remedies on the wound unless the team approved them",
      "Check daily: spreading redness, swelling, warmth, drainage, or opening edges are same-day calls",
      "Fever after surgery is always a same-day call",
      "Ask at the follow-up when staples/sutures come out and when hair washing and hats are fine",
    ],
  },
  {
    id: "seizure-safety",
    title: "Seizure safety at home",
    intro: "If the team prescribed anti-seizure medicine, it works only if it is taken on schedule — set alarms. And everyone in the house should know the basics before a seizure, not during one.",
    items: [
      "During a convulsive seizure: protect the head, turn the person on their side if you can, loosen anything tight at the neck, time it",
      "Nothing in the mouth — no food, drink, medicine, or fingers",
      "Stay until they are fully awake; confusion afterward (post-ictal) can last minutes to an hour",
      "Call emergency services if a seizure lasts over 5 minutes, repeats, breathing is difficult, or the person does not wake — or follow the rescue plan your team gave you, if you have one",
      "Note what happened (length, movements, what came before) and tell the team — details change medication decisions",
      "Ask the team about triggers for your person: missed doses, poor sleep, fever, and alcohol are common ones",
    ],
  },
  {
    id: "medications",
    title: "Medication routine setup",
    intro: "Brain-tumor home medication lists are genuinely complicated — steroids on a taper, anti-seizure medicine, anti-nausea medicine, stomach protection, pain medicine. A system beats a memory.",
    items: [
      "One written list: drug, dose, times, and what it is for — updated at every change, photographed as backup",
      "Steroid taper sheet on the fridge, doses crossed off day by day — tapers fail by drift, not by intent",
      "A pill organizer or phone alarms for the anchor medicines (anti-seizure medicine first)",
      "Never stop steroids or anti-seizure medicine suddenly unless the team directs it — both can cause harm if stopped abruptly",
      "Tell every prescriber (including dentists) about anti-seizure medicine — it interacts with many other drugs",
      "Keep a few days' buffer of critical medicines; do not let a taper or a refill collide with a holiday weekend",
    ],
  },
  {
    id: "mobility",
    title: "Mobility & fall prevention",
    intro: "Weakness, balance problems, vision-field loss, and sedating medicines stack up. Falls are the most common preventable injury at home in this population.",
    items: [
      "Clear one main path through the house; move trip hazards, cords, and loose rugs",
      "Night lights on the bedroom-to-bathroom route; a shower chair and grab bars if balance is shaky",
      "Sit at the edge of the bed for a full minute before standing — steroids and other medicines can drop blood pressure on standing",
      "Use the walker/cane every time, not just on bad days — and keep it in the same place",
      "Stairs with a handrail and a person nearby until the team or therapy says otherwise",
      "Tell the team about every fall, even without injury — it is information they act on",
    ],
  },
  {
    id: "activity",
    title: "Showering, activity & returning to things",
    intro: "Almost every 'can I…?' has a team-specific answer tied to the operation and healing. These are the questions to ask, with the usual shape of the answers.",
    items: [
      "Showering: often allowed after a few days with the incision kept dry or gently patted — ask your team for your date and method; baths/swimming wait longer",
      "Lifting and straining: usually restricted for the first weeks (often nothing heavy, no straining) — get your person's exact limit in writing",
      "Work and school: phased returns are normal; fatigue, not willingness, is usually the limiting factor",
      "Exercise: walking is the universal first prescription; contact sports, diving, and heavy weights wait for explicit clearance",
      "Alcohol: ask — it interacts with anti-seizure medicine, sedation, and fall risk",
    ],
  },
  {
    id: "driving",
    title: "Driving restrictions — general information",
    intro: "Driving rules after a brain tumor or brain surgery vary by state, by diagnosis, and by whether seizures have occurred — many states have mandatory reporting or a seizure-free waiting period, and insurers have their own rules. There is no single national answer, and this page cannot give you yours.",
    items: [
      "Do not drive after surgery until the care team explicitly clears it — clearance is a decision, not a date on the calendar",
      "Any seizure usually resets the clock: most states require a period without seizures (often months) before driving again",
      "Vision-field loss, weakness, slowed reactions, and sedating medicines can each disqualify driving even without seizures",
      "Ask the team directly: 'Is driving cleared, restricted, or not yet — and is anything reported to the state?' Get the answer documented",
      "Plan the practical side early: a household driving roster for scans, radiation days, and pharmacy runs reduces the sting of not driving",
    ],
  },
  {
    id: "follow-up",
    title: "Follow-up appointments & the between-visit system",
    intro: "Care is a sequence of appointments across several teams. The families who cope best run it like a small, kind project.",
    items: [
      "One calendar (shared with family) holding: staple/suture removal, pathology results visit, radiation planning, MRI dates, and labs",
      "Bring to every visit: the medication list, the home log, and your written questions — the appointment question builder on My Page is built for this",
      "Ask who to call for what: surgeon vs neuro-oncology vs radiation team vs after-hours — write the answers down",
      "Get scan results through the portal when available, and decide as a family who reads them first and when",
      "If a symptom is escalating between visits, call — teams would rather hear early than at the next appointment",
    ],
  },
];

export interface BehaviorCause {
  id: string;
  title: string;
  intro: string;
  looks: string[];
  helps: string[];
}

export const behaviorCauses: BehaviorCause[] = [
  {
    id: "location",
    title: "By tumor location — where it is shapes what changes",
    intro: "Personality, memory, and language changes usually trace back to geography. The Anatomy page maps this part by part; the short version:",
    looks: [
      "Frontal lobe: apathy, bluntness, poor judgment, loss of initiative — the changes families find hardest, because they look voluntary",
      "Temporal lobe: new-memory failures, word-finding trouble, emotional swings, seizure auras",
      "Parietal lobe: one-sided neglect, clumsiness, reading/math slips",
      "Brainstem/cerebellum: slurred speech, unsteadiness — and the exhaustion that comes with compensating for them",
    ],
    helps: [
      "Name the cause out loud in the family: 'this is the tumor's neighborhood, not his attitude'",
      "Externalize what the brain is dropping: lists, labels, one calendar, alarms",
      "One instruction at a time, written down — multi-step verbal chains are the first casualty",
      "Tell the care team which changes are new or accelerating — change over time is clinical information",
    ],
  },
  {
    id: "steroids",
    title: "Steroids (dexamethasone) — the mood medicine nobody warns you enough about",
    intro: "Steroids control brain swelling and are often indispensable — and they are famous in family groups for a reason. Effects are dose-related and usually ease as the dose tapers.",
    looks: [
      "Agitation, irritability, and a shorter fuse; occasionally euphoria or racing thoughts",
      "Insomnia — wired at night, crashed later",
      "Big appetite and weight gain; blood sugar rises (steroids push glucose up, sometimes dramatically)",
      "Restlessness, anxiety, and in higher doses confusion",
    ],
    helps: [
      "Take doses earlier in the day when the team allows timing flexibility — ask before adjusting",
      "Warn the household: a steroid week is a known weather pattern, not a relationship verdict",
      "Track sleep, mood, and blood sugar (if monitored) in the home log — patterns help the team tune the dose",
      "Never stop steroids suddenly; tapers exist because abrupt stops are dangerous",
      "Severe agitation, not sleeping for days, paranoia, or confusion: same-day call — these are medical, not 'just mood'",
    ],
  },
  {
    id: "radiation-chemo",
    title: "Radiation fatigue & chemotherapy (temozolomide)",
    intro: "Radiation fatigue builds over the course of treatment and can peak after it ends. Temozolomide (TMZ) commonly adds nausea, constipation, and its own fatigue. Thinking can feel slower during treatment — families often call it fog.",
    looks: [
      "Sleeping much more, with energy that does not fully recharge",
      "Slower processing: conversations and paperwork take longer",
      "Appetite changes, nausea on chemo days, taste changes",
      "Low mood that tracks with exhaustion rather than with news",
    ],
    helps: [
      "Schedule demanding things (paperwork, big conversations) at the person's best hour, which is often late morning",
      "Short, regular walks genuinely help radiation fatigue more than full rest — as the team advises",
      "Anti-nausea medicine works best taken ahead of nausea, on the schedule given",
      "Expect the fog to lift gradually after treatment blocks end — and report it if it does not",
    ],
  },
  {
    id: "seizure-after",
    title: "After a seizure — the post-ictal period",
    intro: "After many seizures there is a recovery period (post-ictal) that can look alarming and is usually temporary: minutes to hours of confusion, sleepiness, weakness, or not making sense.",
    looks: [
      "Confusion, repeating questions, or not recognizing where they are",
      "Deep sleep after the event",
      "Temporary weakness on one side (Todd's paresis) that resolves",
      "Headache, sore muscles, a bitten tongue",
    ],
    helps: [
      "Stay calm and stay near; re-orient gently ('you had a seizure, you're home, it's Tuesday')",
      "Write down duration and what the recovery looked like — the team uses it",
      "Not waking, repeated seizures, or weakness that does not resolve: emergency call, every time",
      "Review triggers with the team afterward: missed anti-seizure doses, illness, poor sleep",
    ],
  },
];
