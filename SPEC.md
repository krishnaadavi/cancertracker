# CancerTracker — one page for your cancer, and people who've been through it

Name chosen by Krish, Nov 19, 2026: **CancerTracker**.
(Muse's reservation, logged once: "Tracker" promises clinical tracking;
the product's heart is understanding + connection. Krish's call stands.)

## The problem (stated plainly)
When someone you love is diagnosed with cancer, you are handed a new
language overnight — types, grades, mutations, procedures, drug names —
at the exact moment you are least able to learn it. And the thing that
helps most, talking to someone who has been through the same cancer,
is left to luck and Facebook groups.

## The value (stated plainly)
Enter the cancer type and grade/stage, and get ONE page: what this means
in plain words, the terms you will hear, the treatments usually discussed,
the questions to ask, and the trials that exist. Then get matched with
people who have stood where you are standing — same cancer, same role
(spouse, sibling, caregiver) — because families don't just need
information. They need someone who knows.

Built from lived experience: Krish spent Nov 14–19, 2026 at a close
family member's hospital bedside learning brain-cancer vocabulary the
hard way, and his family found and talked to another couple who had been
through it. That couple is the second feature.
PUBLIC-COPY RULE (Krish, Nov 19, 2026): in anything public-facing, the
relative is "a close family member" — never "brother-in-law" or any
identifiable relation.

## The product (solo, small, striking)
1. **Your Page** — pick the cancer type (+ grade or stage where it
   applies) and the app assembles one calm page: what this means, words
   you'll hear (each explained inline), treatments usually discussed,
   questions to ask, live trials. Launch content is deepest for brain
   tumors (glioblastoma, glioma/astrocytoma, meningioma, brain mets);
   brain tumors use grade, not stage — the page says so plainly, because
   that is itself one of the first confusing things families hit.
2. **Plain Words** — the glossary engine under the page: ~60 curated
   terms in plain language (meaning / why it matters / what to ask),
   searchable, browsable, works offline. Plus a paste-anything explainer:
   known terms in pasted text are explained instantly by local matching;
   an AI layer (Muse Ember, Meta Model API, key in Settings) rewrites
   whole passages in plain words when available.
3. **What to Ask** — a question checklist for the next doctor round,
   by topic, checkable, extendable, saved.
4. **Trials** — live ClinicalTrials.gov search, recruiting-first,
   eligibility basics in plain form, link to the full listing.
5. **Find Your People** — structured matching, NOT an open forum:
   a profile is role + cancer type + grade/stage + what you're open to
   (talk, listen, both). Members see matched profiles and send an intro
   request. Seeded example profiles are badged as examples — the
   community is just starting, and the app says so honestly.

## Guardrails (non-negotiable)
- Information only. Not medical advice, never a diagnosis, prognosis,
  or treatment recommendation. Standing line on every screen:
  "CancerTracker explains language and connects people. Your care team
  makes medical decisions."
- Peer matching is introductions between adults who opt in; no medical
  advice exchange is facilitated or endorsed by the app.
- Privacy: pasted text is processed per request, not stored. Profiles
  share only what the member chooses to show.

## Why Ember
The AI layer is plain-language rewriting and summarization at family
scale — thousands of small, cheap calls. That is Muse Ember's design
point, and it is what makes a free app for families economically
possible. The curated core carries the value with no API at all.

## Hackathon frame (Cerebral Valley Muse Ember, Nov 23 – Dec 2, 2026)
- Application SUBMITTED Nov 19, 2026 with the A2ZAI Lab concept; it
  cannot be edited (checked Nov 19: View Application is read-only;
  unregistering risks the spot with no re-apply guarantee). Decision:
  leave it. The Dec 2 submission carries CancerTracker with the
  impactful statement drafted Nov 19 (in the conversation record).
- ELIGIBILITY still unresolved: the waiver bars Meta employees' spouses
  (Sowji is a Meta EM). Building anyway, for the product itself.
- Submission needs: public GitHub repo, 3-minute demo video, prompt/token
  trace. Deadline Dec 2, 2026, 9 PM ET (8 PM CT).

## Build status (Nov 19, 2026)
- ClinicalTrials.gov API: reachable and verified from Muse's machine.
- Meta Model API: NOT reachable from Muse's machine (egress proxy 403
  on api.meta.ai, hand-rolled and Lab-driver routes both). Ember model
  ID unconfirmed. The AI layer takes a key + model ID in Settings and
  activates wherever Meta API access works; expected to resolve with
  the Nov 23 hackathon issuance.
