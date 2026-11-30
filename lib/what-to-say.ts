// What to Say — and How to Help: the page for the family's circle.
// Every family gets asked "how can I help?" when they have the least
// capacity to answer, and well-meant words land wrong every day. This
// page is the answer a family can send as a single link. Guidance
// follows the supporter resources of the American Cancer Society,
// Cancer.Net (ASCO), and the American Brain Tumor Association — no
// invented stories, no miracle language, nothing a family would have
// to apologize for.

export interface SayPair {
  instead: string;
  say: string;
  why: string;
}

export const SAY_PAIRS: SayPair[] = [
  {
    instead: "\u201CLet me know if you need anything.\u201D",
    say: "\u201CI'm dropping groceries at your door Thursday around 6 — any allergies or aversions this week?\u201D",
    why: "An open offer puts the work of asking on the family, and most families never ask. A specific offer with a day and a time is help they can accept in one word: yes.",
  },
  {
    instead: "\u201CStay positive. Everything happens for a reason.\u201D",
    say: "\u201CI'm so sorry. I'm here, and I'm not going anywhere.\u201D",
    why: "Reasons and silver linings ask the family to perform optimism on the worst week of their lives. Presence is the whole message — and the second sentence is the one they'll remember.",
  },
  {
    instead: "\u201CMy coworker's aunt had cancer and she tried…\u201D (or any cure, diet, or clinic recommendation)",
    say: "\u201CHow did this week's appointment go? How are YOU holding up?\u201D",
    why: "Stories about other people's cancer — especially cures — land as noise and sometimes as pressure. The family's own week is the topic that helps.",
  },
  {
    instead: "\u201CWhat's the prognosis? How long do they have?\u201D",
    say: "Nothing. Wait to be told.",
    why: "Families share medical details on their own schedule, and many are still absorbing the answer themselves. Asking makes them deliver hard news on demand. If they want you to know, they will tell you.",
  },
  {
    instead: "Going quiet because you don't know what to say",
    say: "\u201CThinking of you. No need to reply.\u201D — sent again next week, and the week after.",
    why: "Silence is the most common response and the one families feel most. The six words above, repeated, beat one perfect message. 'No need to reply' removes the debt of answering.",
  },
  {
    instead: "\u201CYou're so strong. I could never do what you're doing.\u201D",
    say: "\u201CYou don't have to be strong with me. Rough day? I can just listen.\u201D",
    why: "'Strong' can become a role the caregiver feels trapped performing. Permission to fall apart, with one safe person, is worth more than admiration.",
  },
  {
    instead: "\u201CHe looks great!\u201D (when the family just told you he's struggling)",
    say: "\u201CThanks for telling me straight. What does a hard day look like right now?\u201D",
    why: "Cheerful denial tells the family their reality is too much for you. Believing what they report — even when it's hard to hear — is how you stay in the circle that gets told the truth.",
  },
];

export interface HelpGroup {
  title: string;
  points: string[];
}

export const HELP_GROUPS: HelpGroup[] = [
  {
    title: "Food",
    points: [
      "Drop off, don't come in: a cooler at the door, a text that says 'food's outside, no need to answer the door.' Visits cost the family energy even when they're welcome.",
      "Disposable containers (nothing to wash or return), portions that freeze, and one thing the kids will reliably eat.",
      "Gift cards for delivery apps beat a sixth casserole in week three — they get spent on the family's worst evenings, which is exactly when they're needed.",
      "Ask once about allergies and treatment aversions (radiation and chemo change tastes; some foods become impossible) — then remember the answer.",
    ],
  },
  {
    title: "Rides, kids, and the house",
    points: [
      "Treatment is a logistics marathon: radiation can mean a drive every weekday for six weeks. One standing weekly drive you own completely — 'Tuesdays are mine' — is worth more than ten offers.",
      "School pickups, homework hour, and rides to practice keep the children's lives normal, which is the thing parents grieve losing.",
      "The invisible list: mowing, trash bins, packages, mail, a car that needs gas. Doing these without being asked is the help families describe years later.",
    ],
  },
  {
    title: "Time and presence",
    points: [
      "Sit with the patient so the caregiver can nap, shower, or leave the house — offered as a fixed shift, not a favor to request.",
      "Sit WITH the caregiver, doing nothing medical: a walk, a coffee, twenty minutes of talking about anything else.",
      "For far-away friends: scheduled video calls the patient can end without guilt, and cards — real mail arrives on no one's schedule and asks for nothing back.",
    ],
  },
  {
    title: "Money and paperwork",
    points: [
      "Ask before fundraising in the family's name or posting about them — public campaigns and posts are theirs to approve, always.",
      "One trusted, organized person can be gold: tracking bills, appeal deadlines, and forms is real work that lands on an exhausted caregiver.",
      "If you give money, give it without a story attached — no check-ins on how it was spent.",
    ],
  },
];

export interface Phase {
  title: string;
  text: string;
}

export const PHASES: Phase[] = [
  {
    title: "Week 1 — the flood",
    text: "Everyone arrives at once: food, flowers, offers, questions. The family is in shock and remembers almost none of it. Your job this week is small and concrete — one specific offer, no questions that need answers, and no request for updates. You'll be remembered for week six, not week one.",
  },
  {
    title: "Week 6 — the cliff",
    text: "The crowd is gone and the grind is not: daily radiation, chemo cycles, steroids, scans. This is when help actually changes outcomes for a family's stamina. Put a recurring reminder in your own calendar — a text every Tuesday, a meal every other Friday — and keep it without being thanked perfectly or answered promptly.",
  },
  {
    title: "Month 6 and after — the long road",
    text: "Surveillance scans, scanxiety before each result, a life reorganized around appointments. Friends who still show up now are rare and unforgettable. Check in before scan results days. Keep inviting the caregiver to ordinary things, and accept 'not this time' without making it the last invitation.",
  },
];

export const VISIT_RULES: string[] = [
  "Text first, every time — never drop by. 'Thinking of a 20-minute visit Thursday — only if it's a good day, and no is a complete answer.'",
  "Never visit sick, or after being around someone sick. Chemotherapy lowers the blood counts that fight infection; a cold that costs you a weekend can cost the patient a hospital stay.",
  "Short is kind: 20–30 minutes, and leave while it's still going well. Watch the patient's energy, not the clock you hoped for.",
  "Skip perfume and strong food smells — treatment makes smells intense and nausea fast.",
  "Don't bring medical news, articles, or miracle stories unless the family asks. Bring normal life instead: neighborhood news, a game, a show you both watch.",
  "If the patient falls asleep, that's not a failed visit — the caregiver got a break, which was also the point.",
];

export interface ReadyText {
  label: string;
  text: string;
}

export const READY_TEXTS: ReadyText[] = [
  {
    label: "The standing check-in (weekly, forever)",
    text: "Thinking of you both. No need to reply — just wanted you to know you're not doing this alone.",
  },
  {
    label: "The specific offer",
    text: "I'm going to the store Saturday morning — send me your list by Friday night and I'll drop it at the door. No list is fine too; I'll bring the basics.",
  },
  {
    label: "Before a scan or results day",
    text: "I know tomorrow is results day. I'll be thinking of you. Tell me when you're ready — no rush, and I'm here either way.",
  },
  {
    label: "The month-three text (the one that matters most)",
    text: "Still here. I know the flood of help has slowed down — mine hasn't. This week's offer: a drive, a meal, or an hour so you can get out. Pick one, no expiry date.",
  },
  {
    label: "When you don't know what to say",
    text: "I don't know the right words, and I didn't want that to make me silent. I'm sorry you're facing this. I love you and I'm here.",
  },
  {
    label: "To the caregiver, about the caregiver",
    text: "Everyone asks about him, so I'm asking about you: how are YOU sleeping? When did you last leave the house for something that wasn't an errand? Let's fix one of those this week.",
  },
];

export const SAY_SOURCES: { label: string; href: string }[] = [
  {
    label: "Cancer.Net (ASCO) — Supporting a friend or family member with cancer",
    href: "https://www.cancer.net/coping-with-cancer/talking-with-family-and-friends/supporting-friend-who-has-cancer",
  },
  {
    label: "American Cancer Society — When someone you know has cancer",
    href: "https://www.cancer.org/cancer/coping/caregiver-resources.html",
  },
  {
    label: "American Brain Tumor Association — Caregiver resources",
    href: "https://www.abta.org/brain-tumor-caregivers/",
  },
];
