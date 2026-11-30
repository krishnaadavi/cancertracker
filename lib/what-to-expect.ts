// What to Expect — side effects per treatment, in plain words, written
// for the night before treatment starts. Curated from the American Brain
// Tumor Association, the National Cancer Institute, and ASCO's
// Cancer.Net side-effect pages (linked on the page). General information
// only: the care team's own instructions always win, and the page says so.

export interface Expectation {
  name: string;
  sub: string;
  feel: string[];
  when: string;
  helps: string[];
  call: string;
}

export const EXPECTATIONS: Expectation[] = [
  {
    name: "Radiation",
    sub: "Daily treatments, usually about six weeks",
    feel: [
      "Fatigue that builds week by week — not ordinary tiredness; a heaviness that sleep doesn't fully fix",
      "Hair loss where the beams enter — usually temporary, sometimes slow or changed when it grows back",
      "Scalp redness and soreness, like a sunburn, in the treatment area",
      "Headaches or nausea when there is swelling — the reason steroids are often prescribed alongside",
      "Foggy thinking, irritability, and personality shifts. Families are often warned about this by the care team, and they are right to warn: it comes from the combination of treatment, swelling, fatigue, and steroids — and it usually eases as treatment ends and steroids taper",
    ],
    when: "Fatigue typically peaks one to two weeks AFTER the last session, then improves over the following weeks. Weeks to a few months later, a follow-up scan can look worse when it is actually treatment effect — it has a name, pseudoprogression, and its own page in the Atlas.",
    helps: [
      "Protect the treated scalp — gentle washing, no harsh products, cover it from sun",
      "Plan the day around one real rest; short walks genuinely help the fatigue more than full bed rest",
      "Tell the team early about headaches or nausea — swelling has counter-moves, and sooner is easier",
      "Warn the family, kindly and in advance: mood and personality changes during these weeks are the treatment talking, not the person disappearing",
    ],
    call: "A headache that keeps getting worse, repeated vomiting, new weakness, confusion, or a seizure — that's Red Flags territory, not wait-and-see.",
  },
  {
    name: "TMZ (temozolomide)",
    sub: "The chemotherapy pill taken with radiation, then in monthly cycles",
    feel: [
      "Nausea and sometimes vomiting — an anti-nausea medicine is prescribed with it, and timing it right matters",
      "Fatigue, often worst in the days right after the five pill days of each cycle",
      "Constipation — very common, and worth planning for before it becomes a problem",
      "Low blood counts: white cells (infection risk), platelets (bruising and bleeding), red cells (tiredness). Blood is checked before every cycle, and a low count can delay or reduce the next dose — that is the system working, not a failure",
      "During the radiation weeks, some teams add a preventive antibiotic, because TMZ plus radiation can lower a specific immune cell",
    ],
    when: "Counts usually dip in the weeks between cycles and recover before the next one — which is why the blood test gates each cycle.",
    helps: [
      "Take the anti-nausea medicine on schedule, not after nausea starts",
      "Start the constipation plan (fluids, fiber as tolerated, the softener the team suggests) on day one of a cycle, not day four",
      "Treat a fever during chemo as a same-day phone call, every time",
      "Keep a simple list of pill days — the Tracker on this site was built for exactly this",
    ],
    call: "Fever of 100.4°F (38°C) or higher, chills, unusual bruising or bleeding, or vomiting that keeps fluids down impossible — call the same day.",
  },
  {
    name: "Steroids (dexamethasone)",
    sub: "The swelling medicine — and the hidden driver of behavior change",
    feel: [
      "Mood swings, irritability, racing thoughts, and a wired feeling — families often notice this before the patient does",
      "Trouble sleeping, especially if a dose lands late in the day",
      "A big appetite and weight gain; a rounder face over weeks",
      "Blood sugar rises — important for anyone with diabetes, and a reason the team may check sugar even without it",
      "Stomach irritation; over longer use, muscle weakness in the hips and thighs",
      "The taper itself: as the dose comes down, fatigue, low mood, and achiness can appear — which is why steroids are never stopped suddenly",
    ],
    when: "Effects track the dose: strongest at high doses and in the first days of a change, easing as the taper descends. The Tracker on this site includes a steroid taper log for exactly this pattern.",
    helps: [
      "Take doses in the morning when the schedule allows — it protects sleep",
      "Take with food, and ask about stomach protection if one wasn't prescribed",
      "Name it in the family, out loud and early: 'the steroids may make him snappy — it's the medicine, not him.' That sentence prevents real wounds",
      "Never stop or change the dose on your own — the taper is a medical plan, not a suggestion",
    ],
    call: "Severe agitation, confusion, black or bloody stools, or blood sugar readings far outside the range the team set — call promptly.",
  },
  {
    name: "Surgery — the first weeks home",
    sub: "Recovery after biopsy or resection",
    feel: [
      "Deep fatigue — the body and brain both healing; naps are medicine, not laziness",
      "Headaches that should slowly improve rather than worsen",
      "Mood dips, tearfulness, or flatness in the first weeks — common, and worth mentioning if they deepen or stay",
      "Rules that feel strict but are temporary: lifting limits, driving restrictions, wound checks, seizure precautions",
    ],
    when: "Most people turn a corner across the first two to six weeks, unevenly — good days and flat days alternate.",
    helps: [
      "Walk a little every day, as the team allows — it speeds everything",
      "Keep the wound dry and checked; photograph anything that looks angry and send it to the team rather than wondering",
      "Use the Life at Home checklists on this site — they were written for these exact weeks",
    ],
    call: "Fever, wound redness or drainage, a headache that worsens instead of easing, new weakness, or a seizure — call now (see Red Flags).",
  },
  {
    name: "Seizure medicines (like Keppra)",
    sub: "Taken daily, often long-term",
    feel: [
      "Sleepiness and slowed thinking, especially in the first weeks or after dose changes",
      "With Keppra (levetiracetam) specifically: irritability and mood change are common enough that families have a nickname for it. If the person becomes someone harder to live with, tell the team — other medicines exist, and switching is routine",
      "Dizziness or unsteadiness with several of these medicines",
    ],
    when: "Early effects often settle within a few weeks. Mood effects that don't settle are a reason to call, not to endure.",
    helps: [
      "Never stop suddenly — stopping can trigger the seizure the medicine was preventing",
      "Take doses at the same times daily; a pill organizer earns its keep",
      "Log seizures and mood in the Tracker — the pattern is what the neurologist adjusts from",
    ],
    call: "A seizure longer than five minutes, repeated seizures, or one in water — emergency services. Any seizure at all gets reported to the team the same day.",
  },
  {
    name: "TTFields (Optune)",
    sub: "The wearable array treatment for glioblastoma",
    feel: [
      "Scalp skin irritation under the arrays — the main side effect: redness, itching, sometimes sores if skin care slips",
      "The daily logistics themselves: a shaved scalp, arrays changed every few days, a device carried most of the day (the target is 18+ hours)",
      "Warmth or tingling under the arrays; headaches are reported by some",
    ],
    when: "Skin issues can appear at any point and are managed, not endured — the support team adjusts the routine and products.",
    helps: [
      "Follow the skin-care routine exactly — gentle products, arrays shifted slightly at each change so the same spots rest",
      "Report early skin breakdown; small problems are easy, neglected ones pause treatment",
      "Plan the day around the device — bags, batteries, and a charging spot by the bed become routine fast",
    ],
    call: "Skin that is broken, weeping, or infected-looking — call the team or the device support line promptly.",
  },
];

export const EXPECT_SOURCES: { name: string; href: string; note: string }[] = [
  {
    name: "American Brain Tumor Association — Treatment & Side Effects",
    href: "https://www.abta.org/brain-tumor-treatment/",
    note: "Side effects by treatment type, in patient language.",
  },
  {
    name: "National Cancer Institute — Radiation Therapy Side Effects",
    href: "https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy/side-effects",
    note: "Why fatigue builds and peaks after treatment ends.",
  },
  {
    name: "Cancer.Net (ASCO) — Side Effects of Chemotherapy",
    href: "https://www.cancer.net/navigating-cancer-care/how-cancer-treated/chemotherapy/side-effects-chemotherapy",
    note: "Blood counts, nausea, and fever rules during chemotherapy.",
  },
];
