// Logistics & Support content. US-focused general information — not legal
// advice. Factual claims (FMLA, SSDI, insurance appeals) were verified on
// official sources Nov 25, 2026; each section carries its sources.

export interface LogisticsSource {
  name: string;
  url: string;
  note: string;
}

export interface LogisticsSection {
  id: string;
  title: string;
  intro: string;
  points: string[];
  script?: { label: string; text: string };
  sources: LogisticsSource[];
}

export const logisticsSections: LogisticsSection[] = [
  {
    id: "social-worker",
    title: "First call: the hospital social worker",
    intro:
      "Before you fight any of the battles below on your own, make this call. Every hospital has social workers (and often nurse navigators / case managers), and connecting families to exactly these resources — money, lodging, transport, insurance, community help — is their job, not a favor. Ask your care team or the hospital operator: “Can you connect us with the oncology social worker?” If there is no dedicated oncology social worker, a general hospital social worker or case manager fills the same role.",
    points: [
      "They know the local help you cannot Google: hospital financial assistance, hospitality lodging, gas and meal help, and foundations for your exact diagnosis.",
      "They can often make the call or file the form with you — appeals, assistance applications, FMLA paperwork routing.",
      "National Brain Tumor Society's support team and the American Brain Tumor Association's CareLine (800-886-ABTA) do a version of the same job nationally, free — use them when the hospital route stalls.",
      "Go back more than once. Needs change at surgery, at discharge, at recurrence — each is a new reason to call.",
    ],
    sources: [
      {
        name: "National Brain Tumor Society — 13 ways an oncology social worker can support the brain tumor community",
        url: "https://braintumor.org/news/13-ways-an-oncology-social-worker-can-support-the-brain-tumor-community/",
        note: "What social workers actually do for brain tumor families, from finding financial assistance to navigating insurance.",
      },
      {
        name: "National Brain Tumor Society — Financial Assistance resources",
        url: "https://braintumor.org/support-services/toolkit/patient-and-care-partner-resources/financial-assistance/",
        note: "A maintained list of foundations and programs that help with treatment, travel, and household costs.",
      },
    ],
  },
  {
    id: "insurance-appeals",
    title: "Insurance appeals — the denial is a step, not the answer",
    intro:
      "A denial letter feels final. It is the start of a defined process, and for medically necessary care it is worth working — especially in brain tumors, where the disputed item is often a scan, a drug, or a procedure the team considers standard. Keep copies of everything, and write down the name of every person you speak to.",
    points: [
      "Read the denial letter closely: it must say why, and how to appeal. Note the deadline on it — appeals are time-limited.",
      "Ask your doctor's office about a peer-to-peer: a direct doctor-to-doctor review call between your physician and the insurer's medical reviewer. Many denials end here, and it is the care team's move to make — ask them to schedule it.",
      "File the internal appeal: you generally have 180 days (6 months) from the denial notice. Send the insurer's forms (or a letter with name, claim number, and member ID) plus anything that strengthens the case — a letter from your doctor explaining medical necessity is the key document. Insurers must generally decide within 30 days for care you have not yet received, 60 days for care already received.",
      "If the internal appeal is denied, you have the right to external review — an independent third party the insurer does not control, whose decision the insurer must accept. You generally have 4 months from the final denial to request it; the denial letter explains how, and your state insurance department can help.",
      "Urgent situations move faster: if waiting would seriously endanger health, ask for an expedited appeal / external review — decisions can be required within 72 hours.",
      "Your hospital social worker and your state's Consumer Assistance Program can help file — you do not have to do this alone or perfectly.",
    ],
    sources: [
      {
        name: "HealthCare.gov — How to appeal an insurance company decision",
        url: "https://www.healthcare.gov/appeal-insurance-company-decision/",
        note: "Official overview of internal appeals and external review rights.",
      },
      {
        name: "HealthCare.gov — Internal appeals",
        url: "https://www.healthcare.gov/appeal-insurance-company-decision/internal-appeals/",
        note: "Official: the 180-day filing window and the 30 / 60-day decision timelines.",
      },
      {
        name: "HealthCare.gov — External review",
        url: "https://www.healthcare.gov/appeal-insurance-company-decision/external-review/?ref=pressrex.com",
        note: "Official: the 4-month window to request external review, and that the insurer must accept the reviewer's decision.",
      },
    ],
  },
  {
    id: "fmla",
    title: "FMLA — protected time off work",
    intro:
      "The Family and Medical Leave Act (FMLA) is the federal floor for job-protected leave. It is unpaid — its value is that your job (or an equivalent one) and your group health coverage are protected while you are out. Some states add paid family/medical leave programs on top, and many employers offer paid leave of their own — check both; FMLA is the minimum, not the whole picture.",
    points: [
      "Eligible employees can take up to 12 workweeks of unpaid, job-protected leave in a 12-month period — for their own serious health condition, or to care for a spouse, child, or parent with a serious health condition. A brain tumor is squarely the kind of condition this covers.",
      "Eligibility in general terms: you have worked for your employer at least 12 months, worked at least 1,250 hours in the last 12 months, and work at a location where the employer has at least 50 employees within 75 miles. Public agencies and schools are covered regardless of size.",
      "Leave does not have to be one block: when medically necessary it can be taken intermittently — treatment days, scan days, the bad weeks — which is how most brain tumor families actually use it.",
      "Caregivers are covered in their own right: a spouse, adult child, or parent caring for the patient can use their own FMLA at their own employer.",
      "How to start: tell HR you need leave for a family medical reason and ask for the FMLA paperwork. Expect a medical certification form your care team completes. Give notice as early as you honestly can — 30 days when foreseeable, as soon as practical when it is not.",
      "Group health benefits must be maintained during FMLA leave on the same terms as if you were working.",
    ],
    script: {
      label: "Asking HR, in one breath",
      text: "“I need to request FMLA leave. My [spouse / parent / child] has a brain tumor — and I may also need time for my own appointments. Can you send me the eligibility notice and the medical certification form, and tell me how intermittent leave is logged here?”",
    },
    sources: [
      {
        name: "U.S. Department of Labor — Family and Medical Leave Act",
        url: "https://www.dol.gov/agencies/whd/fmla",
        note: "Official FMLA page: the 12-workweek entitlement, who counts as family, eligibility rules, and intermittent leave.",
      },
    ],
  },
  {
    id: "disability",
    title: "Disability benefits — slow systems, so start early",
    intro:
      "Disability money comes from three different places, on three different clocks. The common mistake is waiting: applications and waiting periods run for months, so the time to start is when work first becomes impossible or clearly will — not when savings run out.",
    points: [
      "Employer short-term disability (STD): if your employer offers it, this is usually the first payer — often a percentage of salary for weeks to a few months, after a short waiting period (often about a week). Check the benefits booklet or ask HR; enrollment is usually automatic or chosen at open enrollment.",
      "Employer long-term disability (LTD): typically begins after STD ends (often around 90–180 days out) and can continue much longer. The definition of “disabled” in these policies often tightens after a period (commonly two years) from “can't do your job” to “can't do any job” — read your own policy; the booklet is the contract.",
      "Social Security Disability Insurance (SSDI): the federal program, based on your work history. Social Security's definition is strict — it pays only for total disability expected to last at least a year or result in death; there are no partial or short-term benefits. In general you need work credits (commonly 40, with 20 in the last 10 years, fewer for younger workers).",
      "SSDI has a built-in wait: benefits are first payable for the sixth full month after the date Social Security finds the disability began — on top of processing time. Apply as soon as the disability prevents work; Social Security itself says not to wait. Medicare coverage generally follows after two years on SSDI.",
      "Caregivers: disability programs cover the person who cannot work — there is no SSDI for caregiving itself, which is why FMLA (job protection) and employer leave are the caregiver's tools. The hospital social worker can map what exists locally.",
      "Denials are common on first application to SSDI and there is an appeals process — a denial is not the end. Disability attorneys typically work on contingency for SSDI appeals; a consultation is usually free.",
    ],
    sources: [
      {
        name: "Social Security Administration — How does someone become eligible for SSDI?",
        url: "https://www.ssa.gov/benefits/disability/qualify.html?src=org_fb_do50",
        note: "Official: work credits, the strict definition of disability, and the five-month waiting period.",
      },
      {
        name: "Social Security Administration — SSDI approval process & when benefits begin",
        url: "https://www.ssa.gov/benefits/disability/approval.html?utm_source=google&utm_medium=ppc&utm_term=120208468118340581&utm_content=120208468118390581&utm_campaign=KY_WorkComp&gclid=Cj0KCQjwudexBhDKARIsAI-GWYWg-XfJD00W9Ofs2MCcK4dMERtwl3e_t5C_tnuhFdbRz63bAQ5SuwkaAlOhEALw_wcB",
        note: "Official: entitlement begins in the sixth full month after the disability onset date Social Security establishes.",
      },
    ],
  },
  {
    id: "travel-lodging",
    title: "Travel & lodging for treatment",
    intro:
      "Brain tumor care often means a center hours from home — for surgery, for a trial, for daily radiation over weeks. The travel costs are real, they are rarely billed by anyone, and there is more help for them than families expect — if they ask the right desk.",
    points: [
      "Start with the treating hospital's social work / patient services team: many centers keep lists of nearby lodging with medical rates, hospitality houses, and apartment-style stays for long treatment courses, and some have their own discounted arrangements.",
      "Ask specifically about hospitality houses and hospital-affiliated lodging near the center, and about Ronald McDonald House for pediatric care — availability is limited, so ask the day treatment away from home is mentioned, not the week before.",
      "Ask about medical-rate and long-stay rates at hotels near the center, parking validation, and shuttle services — small per-day savings matter over a six-week radiation course.",
      "Foundations help with travel and household costs: the National Brain Tumor Society maintains a financial assistance resource list (transportation, co-pays, household bills), and the American Brain Tumor Association's CareLine can point to financial resources — see the social worker section above.",
      "Keep every receipt — mileage, tolls, parking, lodging. Medical travel expenses can matter at tax time and for some assistance programs; your records are the proof.",
      "For daily radiation far from home, ask the center honestly about logistics: hypofractionated (shorter) schedules exist for some situations, and some care can be shared with a local team — the question is worth asking before you book a month away.",
    ],
    sources: [
      {
        name: "National Brain Tumor Society — Financial Assistance resources",
        url: "https://braintumor.org/support-services/toolkit/patient-and-care-partner-resources/financial-assistance/",
        note: "Includes organizations that help with travel and treatment-related costs.",
      },
      {
        name: "American Brain Tumor Association — Newly Diagnosed",
        url: "https://www.abta.org/about-brain-tumors/newly-diagnosed/",
        note: "ABTA's CareLine helps with finding treatment centers, financial assistance resources, and clinical trials — free for patients and caregivers.",
      },
    ],
  },
  {
    id: "telling-kids",
    title: "Telling the kids",
    intro:
      "Children usually know something is wrong before they are told — what they imagine is often scarier than the truth, told plainly. There is no perfect script; there are principles that child-life specialists and family counselors return to, and they are simpler than parents fear.",
    points: [
      "Be honest, early, and in words matched to age: young children need concrete and short (“Dad has a growth in his brain that shouldn't be there. The doctors are working to treat it. He will be tired and may act different sometimes.”); older children and teens can handle the real name of the tumor and the real plan.",
      "Name what will change and what will not: who picks them up, where bedtime happens, that they are loved and cared for no matter what. Routine is the reassurance.",
      "Say what caused it — nothing they did, said, or wished. Children, especially young ones, quietly assign themselves blame unless it is taken off the table out loud.",
      "Expect the same questions repeatedly, and short conversations rather than one big one. Answer the question asked, not the ten behind it; they will ask the next one when they are ready.",
      "Tell the school: a note to the teacher and school counselor (“our family is dealing with a serious illness at home”) buys understanding for the rough weeks without a public announcement. Schools have counselors precisely for this.",
      "Let them see feelings — yours and theirs — without making them responsible for yours. “I'm sad today, and it's okay to be sad” teaches more than a brave face held for months.",
      "Hospital child-life specialists (in children's hospitals, and many adult centers have family support staff) will coach this conversation for free — ask the social worker.",
    ],
    sources: [
      {
        name: "American Brain Tumor Association — Social & Emotional Support",
        url: "https://www.abta.org/about-brain-tumors/social-emotional-support/",
        note: "ABTA's support services for the whole family, including mentor support for patients and caregivers.",
      },
    ],
  },
  {
    id: "telling-employer",
    title: "Telling an employer",
    intro:
      "You owe your employer a workable plan and honest timelines — not your medical file. Knowing which is which protects your privacy and your job at the same time.",
    points: [
      "You generally must share: that you have a serious medical condition (or are caring for a family member who does), the time you need, and the certification paperwork HR requests through the FMLA / leave process, which goes to HR — not to your manager's inbox.",
      "You generally do not have to share: the full diagnosis details, scans, prognosis, or treatment specifics with your direct manager. “A serious medical condition requiring treatment and leave” is a complete sentence. If you choose to share more with people you trust, that is your choice — it cannot be required as the price of leave.",
      "Put requests in writing (email is fine) and keep copies outside work systems you could lose access to.",
      "Ask about the practical stack: FMLA, any employer paid leave, short-term disability if it is your own illness, flexible or remote arrangements for treatment days, and what happens to health coverage during leave.",
      "For caregivers, the same frame applies: “I am requesting FMLA leave to care for my spouse, who has a serious health condition” plus the certification is the whole requirement.",
    ],
    script: {
      label: "The short version, for a manager",
      text: "“I want to let you know early: I have a serious medical condition that needs treatment, and I'll need medical leave — I'll work with HR on the FMLA paperwork and certification. I'll keep you posted on dates as I know them, and I'll hand over my active work before I go. I'd rather keep the medical details private.”",
    },
    sources: [
      {
        name: "U.S. Department of Labor — Family and Medical Leave Act",
        url: "https://www.dol.gov/agencies/whd/fmla",
        note: "Official: what employers may require for certification, and your rights during leave.",
      },
      {
        name: "U.S. Department of Labor — The Employee's Guide to the FMLA (PDF)",
        url: "https://www.dol.gov/WHD/FMLA/EMPLOYEEGUIDE.PDF",
        note: "Plain-language official guide, including communicating with your employer.",
      },
    ],
  },
];
