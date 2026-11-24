# CancerTracker — 3-minute demo script + Dec 2 submission checklist

Drafted 2026-11-20 for Krish's review. Updated 2026-11-23: scope narrowed to brain cancer only (Krish's decision Nov 22 — "keep problem space small but solution impactful"), and the Ember application was re-submitted Nov 22 with the CancerTracker text and verified Pending under his account. Public-copy rule applied throughout: "a close family member," never the specific relation. Register: dry, direct — what it does, what was tested, what it cost.

## Demo script (target 3:00, cold-reader order: problem → product → proof → cost)

**0:00–0:25 — The problem**
"Last week a close family member was diagnosed with brain cancer. In one week our family had to learn a new language — grades, mutations, procedures, drug names — in a hospital, thirteen hours a day. Search gives you articles. It does not give you one page that says what this diagnosis means, what happens next, and what to ask the doctor tomorrow morning."

**0:25–1:10 — My Page (the core)**
Screen: pick brain tumor type + grade → the one page builds.
"CancerTracker takes the brain tumor type and grade and builds one page: what this means in plain words, what the grade means, the words you will keep hearing, the treatments usually discussed, what happens next, and the questions worth asking. The content is curated and written — 4 brain-tumor guides (glioblastoma, glioma, meningioma, brain mets), a 52-term neuro-oncology glossary, a 35-question bank across 7 topics. Nothing important on this page is generated filler. Brain cancer only — small problem space, deep solution."

**1:10–1:40 — Plain Words + Glossary**
Screen: paste "LITT" → plain explanation + "From the glossary" card. Search "TMZ" → temozolomide.
"Paste any term or any line from a report and get it back in plain English, with the questions it raises for the doctor. The glossary search works the way a tired brain types — brand names and abbreviations resolve."

**1:40–2:10 — Trials**
Screen: live ClinicalTrials.gov search, eligibility in plain words.
"Trials are pulled live from ClinicalTrials.gov, with eligibility translated out of protocol-speak, and the official study link on every result."

**2:10–2:40 — Connect**
Screen: profile by role + brain tumor type + grade; connection request with private note.
"What helped our family most was not information. It was another couple who had been through it. Connect is matching, not a forum: you list yourself by role, tumor type, and grade, and people request an introduction. Contact details never leave the server — that was audited and fixed before launch."

**2:40–3:00 — Cost + close**
Screen: Ember cost/token trace.
"Built solo on Muse Ember. Ember's low-cost summarization is what makes it possible to keep this free for every family that gets this news. The full token and cost trace for this build is in the submission. One page, plain words, and someone who knows — that is the product."

## Submission checklist (due Wed Dec 2, 2026, 8:00 PM CT)

- [x] Application — re-submitted Nov 22 with the CancerTracker (brain-cancer-only) text and verified Pending under Krish's own account; the old Lab-concept application was unregistered first, no duplicate
- [ ] Public GitHub repo created and linked (app code; no credentials, no personal data)
- [ ] Ember layer live — build window opened Mon Nov 23; DAY ONE (today): verify Ember access / the Meta API run route on Krish's account before anything depends on it, and log the first spend against the $10 cap
- [ ] Scope pass — My Page offers brain tumors only (the 4 curated guides), Trials defaults to brain-tumor trials, Connect matches by tumor type + grade; remove/disable the generated briefs for other cancers (the weakest, least-verified surface)
- [ ] Prompt/token/cost trace exported for the submission (proof of spend under the $10 cap)
- [ ] 3-minute demo recorded from the script above; Krish reviews final cut before upload
- [ ] Submission form copy = the CancerTracker statement as revised Nov 19 ("a close family member" version, already in chat)
- [ ] Name decision still open (Krish's call): CancerTracker vs Plain Words vs Second Chair — renaming is a 2-minute change, does not affect the already-submitted application
- [ ] Eligibility: application is in and Pending; first approvals Nov 23. (No further action prepared here — a draft eligibility question was dropped by selection on Nov 20; do not revive without a new fact.)

## Not in scope / honest limits
- Connect starts empty by design; the demo must say "matching" and show the request flow, not imply an existing community.
- Medical content is the curated library only; no generated medical advice claims in the demo or submission copy.
