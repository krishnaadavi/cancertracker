# CancerTracker

Brain cancer, explained plainly, on one page.

**The problem:** a brain cancer diagnosis arrives as jargon — tumor types, grades, drug names, scan language — at the exact moment a family is least able to absorb it. The information exists, but it is scattered across portals, pamphlets, and search results, and none of it is written for the family sitting in the waiting room.

**What this does:** pick the tumor type and grade, and CancerTracker assembles one plain-language page — what this diagnosis means, the words you will hear (each linked to a plain explanation), the treatments usually discussed, the questions worth asking, and matching clinical trials. It also connects people going through the same tumor type, by type, grade, and role — a patient or caregiver can find someone a few steps ahead of them on the same road.

## How Muse Ember is used

The core content is a curated library, written and reviewed by hand: 4 brain-tumor guides, a 52-term glossary, and a 35-question appointment bank. Curated content always answers first.

Muse Ember (via the Meta Model API) covers only what the library does not reach:

- **Plain Words:** paste a term or a line from a report; if the glossary has no match, Ember explains it in plain language. Ember answers are labeled "Explained by Muse Ember"; library answers are labeled as the curated library.
- **Trials:** plain-language translation of a trial's eligibility criteria.

Every Ember call is logged server-side — timestamp, feature, model, prompt and completion tokens, estimated cost — with running totals against the hackathon's $10 API cap, exportable as JSON/CSV as the submission's prompt/token trace. Prompt text itself is kept in the server-side log only: prompts contain words visitors pasted from their own medical reports, so prompts never appear in the in-app trace view or the exports.

CancerTracker provides information only. It is not medical advice.

## Repository contents

- `SPEC.md` — the product spec
- `content/glossary.json` — the curated 52-term glossary
- `content/guides.json` — the curated brain-tumor guides
- `docs/` — the demo script and the submission checklist

The app itself runs as a hosted web application; the live demonstration is the 3-minute demo video filed with the submission.

## Status

Built for the **Muse Ember Hackathon** (Cerebral Valley), build window November 23 – December 2, 2026. Solo build by Krish Adavi.
