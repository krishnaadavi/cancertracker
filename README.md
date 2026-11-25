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
- `content/glossary.json` — the curated 52-term glossary (the app adds 5 atlas terms defined in the pathway spec, serving 57)
- `content/guides.json` — the curated brain-tumor guides and the 35-question appointment bank
- `docs/` — the demo script and the submission checklist
- `app/`, `lib/`, `components/` — the CancerTracker website (Next.js, below)

## The website

This repo is now the full, deployable CancerTracker website (Next.js App
Router + TypeScript): the Pathway Atlas (32 curated nodes), My Page with the
guides and appointment question builder, Plain Words + Report Decoder,
Glossary, live ClinicalTrials.gov trials, device-local Saved favorites and
preferences, Connect peer profiles (Neon Postgres), the Family Update
composer, the Red Flags page, and a password-gated `/admin` Ember trace.

Curated content always answers first. Muse Ember (via the Meta Model API,
reached through the project relay at
`https://cancertracker-relay.vercel.app/api/ember`) covers only what the
library does not reach: unmatched Plain Words terms, full report decoding,
and plain-language trial eligibility. Every Ember call is logged to the
database trace with token counts and estimated cost against the $10 cap;
prompts are stored in the database only and never appear in the admin view
or exports.

### Run locally

```bash
npm install
cp .env.example .env.local   # fill in the values you have; all are optional
npm run dev
```

Without any environment variables the site still runs: curated content,
atlas, trials, saved, family update, and red flags all work; Connect and
the trace show "not configured" states, and Ember features fall back to
the library.

### Environment variables

| Variable | What it is | Where it comes from |
| --- | --- | --- |
| `DATABASE_URL` | Neon Postgres connection string (peer profiles, connection requests, Ember trace) | Vercel: Storage → Create Database → Neon, connected to this project |
| `RELAY_SECRET` | Shared secret the site presents to the Ember relay | Must match `RELAY_SECRET` on the `cancertracker-relay` Vercel project |
| `ADMIN_PASSWORD` | Password for the `/admin` trace page | Chosen by the site owner |

### Deploy on Vercel

1. Import this repo as a new Vercel project (framework: Next.js, defaults are fine).
2. In the project: Storage → Create Database → Neon → connect it to the project (sets `DATABASE_URL`).
3. In Settings → Environment Variables, set `RELAY_SECRET` (same value as the relay project) and `ADMIN_PASSWORD`.
4. Deploy. Tables are created automatically on first use.

## Status

Built for the **Muse Ember Hackathon** (Cerebral Valley), build window November 23 – December 2, 2026. Solo build by Krish Adavi.
