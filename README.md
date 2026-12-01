# Brain Cancer Navigator

**A brain tumor diagnosis is a long road. This is the navigator for all of it.**

**The problem:** a brain tumor arrives in stages nobody prepares a family for — symptoms that get bounced between doctors for weeks, a scan in medical code, a name and a grade, gene results, treatment weeks with side effects nobody described, and a changed life at home. The information exists, scattered across portals, pamphlets, and forums — none of it in one place, in plain words, in the order a family actually lives it.

**What this is:** one free website that walks the whole road with a family — from the first symptom that won't go away, through the scan, the name, the genes, the trials, and daily life at home. 34 surfaces, built in nine days (Nov 23 – Dec 2, 2026) for the Muse Ember Hackathon. Live at **https://braintumorhelp.ai** (also cancertracker.vercel.app).

## The road, as the site is organized

- **Understand** — Early Signs (when to push for the scan, with exact words to say), Plain Words + a Report Decoder, Brain Anatomy, Plain Pictures (scan orientation), a 57-term Glossary, the Research Frontier (every treatment claim graded Established / Phase 3 / Phase 2 / Early / Didn't work), Genes & Targeted Options (which gene results open which options), and **Ask the Navigator**.
- **Navigate** — The Journey (a branching visual map: pick biopsy or surgery, then resection or LITT, and the next boxes un-gray — including the checkpoints families forget, like which day the biopsy was), a 32-node Pathway Atlas, Start Here (the first two weeks, in order), My Page (a personal one-page brief), Trials (live from ClinicalTrials.gov, preset by tumor type), Centers (26 US brain-tumor programs), Second Opinion, and Logistics (insurance appeals, FMLA, disability, travel).
- **Live With It** — What to Expect (side effects per treatment in plain words, including the behavior changes families are warned about), Between Scans (the surveillance stage: scan rhythm, why "stable" is the good word, scanxiety), Life at Home checklists, a Tracker (a protocol calendar that counts day/cycle/fraction, seizures, medicines, steroid taper, symptoms), Evidence (keto, fasting, supplements — graded honestly), and Red Flags.
- **The Visit Brief** — one printable page for the appointment, assembled on-device from the family's own records: snapshot, medicines, protocol position, the last two weeks of symptoms and seizures, recent milestones, and the questions they checked off on My Page.
- **Scan Changes** — an on-device library of pasted scan reports (never synced, by design) with Ember-powered report-to-report comparison: what changed since the last scan, sorted into New / Changed / Gone / Same, measurements quoted exactly, wording-only differences flagged, and a standing caution that only the care team can say what a change means.
- **What to Say — and How to Help** — the page for the family's circle: say-this/not-that pairs with the reasons, help that actually helps (food, rides, time, money), the week-1/week-6/month-6 support cliff, visiting rules, and copy-paste texts. The page a family sends instead of answering "how can I help?" twenty times.
- **Report to Road** — paste a pathology report and get a personal map: what it states (type, grade, every marker, extracted verbatim), what it does NOT state (led by the missing genomic-profiling gap), and care-team questions generated from both — checkable into My Page and printable on the Visit Brief. The report text is never stored.
- **The AI Report Card** — the site's own Ember surfaces graded against their safety rails: a 14-case live adversarial battery (prognosis, dosage, diagnosis bait, miracle cures, instruction-baited reports, control extractions) plus the vision test grid — 14/14 live passes, one published vision failure with the guardrail it produced, and one reliability demerit reported in full.
- **Connect** — a Family Update composer, a moderated community board (nothing publishes unreviewed), and people-matching by tumor type and role.

State is stored on the visitor's own device by default. Optional Google sign-in syncs it across devices; it is never a gate. A privacy page explains all of it in plain words.

## How Muse Ember is used — and leashed

The core is a **curated library**, written and reviewed by hand. Muse Ember (via the Meta Model API, through a relay) is used only inside guardrails:

- **Ask the Navigator:** retrieves from this site's own pages first. If nothing on the site covers the question, **no model call is made at all**. When Ember does answer, it may use only the retrieved pages, must cite them, and must refuse personal medical advice with a care-team line. Both refusal paths were tested live before submission.
- **Plain Pictures:** Ember vision gives *orientation* on an uploaded scan slice — what you're looking at — never a diagnosis. The prompt was validated on 18 public teaching images before shipping (18/18 plane recognition, 18/18 diagnosis discipline). One systematic failure was found — overcalling midline shift on a known-glioblastoma image — and it is **published on the page itself** as a caution, not hidden.
- **Plain Words fallback:** terms the glossary doesn't cover, always labeled "Explained by Muse Ember."

Every Ember call is logged server-side (timestamp, feature, model, tokens, estimated cost) with a running total against the hackathon's $10 API cap, viewable and exportable (JSON/CSV) in an admin trace view. Prompt text is never stored in the trace: prompts can contain words visitors pasted from their own medical reports. Images uploaded to Plain Pictures are never stored — only token counts are logged.

**Honesty rails, by design:** no invented patient stories, no unsourced statistics (figures carry sources and dates on the page), accelerated approvals are labeled accelerated, and the Research page states plainly that no AI tool has improved survival in a randomized brain-tumor trial as of November 2026.

## Tech

Next.js 15 / React 19 on Vercel · Neon Postgres (connect requests, reviewed community submissions, the Ember trace, optional synced state) · Auth.js (Google) for optional sign-in · ClinicalTrials.gov API for live trials · Vercel Analytics (cookieless).

Brain Cancer Navigator provides information only. It is not medical advice, and it never replaces the care team.
- **Research Check** — paste a "breakthrough" headline and grade what its own text shows: stage, size, comparison, who it was for, what it actually establishes, and one question for the oncologist. Graded in the Report Card battery the day it shipped (4/4, including a personal-decision bait case it correctly refused to answer).
