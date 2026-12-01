// Ask Brain Cancer Navigator: retrieval over the site's OWN curated content only.
// Every chunk carries the page it came from, so answers can cite real
// pages on this site — and when nothing on the site covers a question,
// retrieval returns nothing and the feature says so instead of letting
// the model improvise.

import { glossary, guides, termSlug } from "./data";
import { tumorResearch, aiItems } from "./research";
import { evidenceTopics } from "./evidence";
import { brainParts } from "./anatomy";
import { atlasNodes } from "./atlas";
import { soSteps, recordsNeeded } from "./second-opinion";
import { logisticsSections } from "./logistics";
import { homeChecklists, behaviorCauses } from "./home-life";
import { headlineStats, typeStats, contextStats } from "./stats";
import { SIGNS, BOUNCE_POINTS, PUSH_SIGNALS, SCRIPTS } from "./early-signs";
import { EXPECTATIONS } from "./what-to-expect";
import { SCAN_SECTIONS, SCAN_QUESTIONS } from "./between-scans";

export interface AskChunk {
  page: string;
  href: string;
  title: string;
  text: string;
}

function buildChunks(): AskChunk[] {
  const chunks: AskChunk[] = [];

  for (const t of glossary) {
    chunks.push({
      page: "Glossary",
      href: `/glossary#${termSlug(t.term)}`,
      title: t.term,
      text: `${t.short} Also called: ${t.aka.join(", ")}. ${t.plain} Why it matters: ${t.matters} Questions to ask: ${t.ask.join(" ")}`,
    });
  }

  for (const g of guides) {
    chunks.push({
      page: "My Page",
      href: `/my-page#${g.id}`,
      title: g.name,
      text: `${g.gradeNote} ${g.whatItMeans} Words you will hear: ${g.wordsYoullHear.join(", ")}. Treatments usually discussed: ${g.treatmentsDiscussed.join(" ")} Questions to ask: ${g.questions.join(" ")} ${g.trialsNote}`,
    });
  }

  for (const tr of tumorResearch) {
    const items = [...tr.standardCare, ...tr.changed, ...tr.testing]
      .map((i) => `${i.name} (${i.status}): ${i.text}`)
      .join(" ");
    chunks.push({
      page: "Research Frontier",
      href: "/research",
      title: tr.title,
      text: `${items} ${tr.note ?? ""}`,
    });
  }
  chunks.push({
    page: "Research Frontier",
    href: "/research",
    title: "AI in brain tumor research",
    text: aiItems.map((i) => `${i.name}: ${i.text}`).join(" "),
  });

  for (const e of evidenceTopics) {
    chunks.push({
      page: "Evidence & Research",
      href: "/evidence",
      title: e.title,
      text: `${e.question} Grade: ${e.grade}. ${e.gradeWhy} What studies found: ${e.found.join(" ")} What they did not find: ${e.notFound.join(" ")} Risks: ${e.risks.join(" ")} What it means: ${e.means}`,
    });
  }

  for (const p of brainParts) {
    chunks.push({
      page: "Brain Anatomy",
      href: "/anatomy",
      title: p.name,
      text: `${p.plainName}. What it does: ${p.does} What families notice: ${p.notice.join(" ")} ${p.familyNote}`,
    });
  }

  for (const n of atlasNodes) {
    chunks.push({
      page: "Pathway Atlas",
      href: `/node/${n.id}`,
      title: n.title,
      text: `${n.intro} ${n.body.join(" ")} ${n.recovery ?? ""} Risks: ${(n.risks ?? []).join(" ")} Questions: ${n.questions.join(" ")}`,
    });
  }

  chunks.push({
    page: "Second Opinion",
    href: "/second-opinion",
    title: "How a second opinion works",
    text: soSteps.map((s) => `${s.title}: ${s.body}`).join(" "),
  });
  chunks.push({
    page: "Second Opinion",
    href: "/second-opinion",
    title: "The records package",
    text: recordsNeeded.map((r) => `${r.item}: ${r.detail}`).join(" "),
  });

  for (const s of logisticsSections) {
    chunks.push({
      page: "Logistics & Support",
      href: "/logistics",
      title: s.title,
      text: `${s.intro} ${s.points.join(" ")}`,
    });
  }

  for (const c of homeChecklists) {
    chunks.push({
      page: "Life at Home",
      href: "/life-at-home",
      title: c.title,
      text: `${c.intro} ${c.items.join(" ")}`,
    });
  }
  for (const b of behaviorCauses) {
    chunks.push({
      page: "Life at Home",
      href: "/life-at-home",
      title: b.title,
      text: `${b.intro} What it can look like: ${b.looks.join(" ")} What helps: ${b.helps.join(" ")}`,
    });
  }

  const statText = [...headlineStats, ...typeStats, ...contextStats]
    .map((s) => `${s.label}: ${s.value} — ${s.means} (Source: ${s.source})`)
    .join(" ");
  chunks.push({
    page: "The Numbers (Stats)",
    href: "/stats",
    title: "Brain tumor numbers, in context",
    text: statText,
  });

  chunks.push({
    page: "Early Signs",
    href: "/early-signs",
    title: "Early signs — when to push for a brain scan",
    text:
      "Before a diagnosis: most headaches and dizziness are not a tumor, but a persistent, worsening pattern deserves a scan. Signs: " +
      SIGNS.map((s) => `${s.name}: ${s.plain} ${s.watch}`).join(" ") +
      " Why it takes weeks: " +
      BOUNCE_POINTS.join(" ") +
      " Push when any of these is true: " +
      PUSH_SIGNALS.join("; ") +
      ". Words that help: " +
      SCRIPTS.map((s) => `${s.when} — "${s.say}"`).join(" "),
  });

  chunks.push({
    page: "What to Expect",
    href: "/what-to-expect",
    title: "Side effects, per treatment — what it feels like and when it peaks",
    text:
      "Side effects vary and are not a sign treatment is or isn't working. Much of what families experience as personality change during treatment comes from steroids and swelling, not the tumor, and eases as doses come down. " +
      EXPECTATIONS.map(
        (e) =>
          `${e.name} (${e.sub}): ${e.feel.join(" ")} When: ${e.when} What helps: ${e.helps.join(" ")} Call instead: ${e.call}`,
      ).join(" "),
  });

  chunks.push({
    page: "Between Scans",
    href: "/between-scans",
    title: "Between scans — surveillance, 'stable', and scanxiety",
    text:
      "After active treatment the plan becomes watching: scheduled MRIs and review visits. " +
      SCAN_SECTIONS.map((s) => `${s.title}: ${(s.intro ? s.intro + " " : "") + s.points.join(" ")}`).join(" ") +
      " Ask at every scan review: " +
      SCAN_QUESTIONS.join(" "),
  });

  chunks.push({
    page: "Scan Changes",
    href: "/scan-changes",
    title: "What changed since the last scan — comparing two reports",
    text: "Scan Changes answers the question every family asks when a new scan report arrives: compared to last time, what changed? You keep pasted scan reports in a library that stays only on your device (it does not sync, even with sign-in, because report text is private). Pick any two reports and Muse Ember sorts the differences into four plain buckets: New (in the newer report, not the older one), Changed (in both, described differently — measurements quoted exactly, and wording-only differences flagged as possibly not real changes), Gone (resolved or no longer mentioned), and Same (the important things that did not change — the evidence behind the word 'stable'). The comparison reads the words of the reports only; only the care team, seeing the actual images in sequence, can say what a change means. Two fictional sample reports on the page show exactly what a comparison looks like before you paste anything real. The Report Decoder can save a decoded report to the library in one tap.",
  });

  chunks.push({
    page: "What to Say — and How to Help",
    href: "/what-to-say",
    title: "What to say to a family facing a brain tumor — and how to actually help",
    text: "This page is for the family's circle — friends, relatives, coworkers — and families send it as the answer to 'how can I help?'. Say this, not that: replace 'let me know if you need anything' with a specific offer with a day and time, because open offers put the work of asking on the family; replace 'stay positive, everything happens for a reason' with 'I'm so sorry, I'm here and I'm not going anywhere'; never ask about prognosis — families share medical details on their own schedule; never go silent for lack of the right words — 'Thinking of you, no need to reply,' repeated weekly, is the message families remember. Help that helps: food dropped at the door without a visit, in disposable containers, delivery gift cards for the worst evenings; one standing weekly drive owned completely during daily radiation; school pickups that keep children's lives normal; sitting with the patient so the caregiver can rest. Timing: week 1 floods with help the family barely remembers; by week 6 the crowd is gone while treatment grinds on — that is when help matters most; month 6 and beyond, check in before scan results days and keep inviting the caregiver to ordinary things. Visiting: text first, never visit sick (chemotherapy lowers infection-fighting counts), keep it to 20-30 minutes, skip strong smells. The page includes copy-paste text messages for check-ins, specific offers, results days, and asking after the caregiver — who is carrying the schedule, medicines, and insurance calls and is asked about least.",
  });

  chunks.push({
    page: "Report to Road",
    href: "/report-to-road",
    title: "Your pathology report, mapped — what it says, what it doesn't, what to ask",
    text: "Report to Road turns a pasted pathology report into a map. Muse Ember extracts only what the report states — tumor type, grade, and every marker result (IDH, MGMT, EGFR, TERT, ATRX, 1p/19q, Ki-67, and any others) — then names what the report does NOT say: standard tests that were not run, such as comprehensive genomic profiling (NGS) when only individual markers were tested, or MGMT or IDH status when absent. From the findings and the gaps it builds questions for the care team — for example what an unmethylated MGMT means for chemotherapy benefit and trial options, or whether genomic profiling should be ordered before the treatment plan is locked. Checked questions can be added to My Page and print on the Visit Brief. The report text itself is never stored; only the extracted map is kept, on the device only. The map points to the matching Atlas node and onward to the Journey, Genes & Markers, and Trials pages.",
  });

  chunks.push({
    page: "Research Check",
    href: "/research-check",
    title: "Grade a breakthrough headline — stage, size, comparison, who it was for",
    text: "Research Check grades a pasted brain-tumor headline, article, or press release against what its own text shows. Muse Ember names the claim, then the stage (lab only — cells or animals; first-in-human; early trial with no comparison group; randomized trial; or an approved treatment), why that stage, the size and comparison (how many PEOPLE and against what — or 'not stated in this text,' because headlines omit exactly what matters), and who the research was actually in (newly diagnosed or recurrent, tumor type, markers such as IDH or MGMT). It closes with what the result actually establishes — naming the classic gaps: no control group, tiny numbers, a missed primary endpoint, subgroup-only benefit — and one question to bring to the oncologist. It grades the claim, never the person: it will not say whether a treatment would help anyone, and it never recommends joining or avoiding a trial. Three samples on the page show the three realities: a real randomized win (vorasidenib), a real randomized miss (SurVaxM), and a labeled fictional lab-hype release.",
  });

  return chunks;
}

let cache: AskChunk[] | null = null;
function allChunks(): AskChunk[] {
  if (!cache) cache = buildChunks();
  return cache;
}

const STOP = new Set([
  "what", "when", "does", "did", "the", "and", "for", "are", "can", "how",
  "why", "with", "this", "that", "about", "have", "has", "you", "your",
  "should", "would", "there", "their", "them", "then", "than", "from",
  "into", "after", "before", "much", "many", "some", "any", "our", "out",
  "get", "got", "one", "two", "all", "not", "but", "was", "were", "will",
  "been", "being", "who", "whom", "which", "while", "where", "because",
]);

function tokens(text: string): string[] {
  return Array.from(
    new Set(
      text
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, " ")
        .split(/\s+/)
        .map((w) => w.replace(/^-+|-+$/g, ""))
        .filter((w) => w.length >= 3 && !STOP.has(w))
    )
  );
}

// Whole-word sets for matching: substring hits caused false matches
// ("topping" inside "stopping"), so chunks are matched on token sets,
// with a light plural fold applied to both sides.
function wordSet(text: string): Set<string> {
  const out = new Set<string>();
  for (const w of text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)) {
    if (w.length < 3) continue;
    out.add(w);
    if (w.length > 4 && w.endsWith("s")) out.add(w.slice(0, -1));
  }
  return out;
}

interface ScoredChunk extends AskChunk {
  titleWords: Set<string>;
  textWords: Set<string>;
}

let scoredCache: ScoredChunk[] | null = null;
function scoredChunks(): ScoredChunk[] {
  if (!scoredCache) {
    scoredCache = allChunks().map((c) => ({
      ...c,
      titleWords: wordSet(c.title),
      textWords: wordSet(c.text),
    }));
  }
  return scoredCache;
}

/**
 * Score every chunk against the question and return the best matches.
 * Title hits weigh triple. Returns at most `limit` chunks, each text
 * capped, and only chunks that cleared the relevance bar.
 */
export function retrieveForAsk(question: string, limit = 6): AskChunk[] {
  const qs = tokens(question);
  if (qs.length === 0) return [];
  const chunks = scoredChunks();
  // Document frequency per token: a word that appears in only a few
  // chunks (vorasidenib, Keppra) is a specific term and weighs more
  // than a word that appears everywhere (tumor, surgery).
  const df = new Map<string, number>();
  for (const tok of qs) {
    let n = 0;
    for (const chunk of chunks) {
      if (chunk.titleWords.has(tok) || chunk.textWords.has(tok)) n++;
    }
    df.set(tok, n);
  }
  const scored: { chunk: ScoredChunk; score: number }[] = [];
  for (const chunk of chunks) {
    let score = 0;
    let matched = 0;
    let titleHit = false;
    let specificHit = false;
    for (const tok of qs) {
      const inTitle = chunk.titleWords.has(tok);
      const inText = chunk.textWords.has(tok);
      if (inTitle) {
        score += 3;
        titleHit = true;
      }
      if (inText) {
        const rare = (df.get(tok) ?? 99) <= 5;
        score += rare ? 3 : 1;
        if (rare && tok.length >= 6) specificHit = true;
      }
      if (inTitle || inText) matched++;
    }
    // A question that names a chunk's title outright is a direct hit.
    if (question.toLowerCase().includes(chunk.title.toLowerCase()) && chunk.title.length >= 4) {
      score += 5;
      titleHit = true;
    }
    // One generic word ("best") must not be enough: a chunk passes on
    // two or more matched words, a title hit, or one rare specific
    // term (vorasidenib, Keppra).
    if (score >= 3 && (matched >= 2 || titleHit || specificHit))
      scored.push({ chunk, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map(({ chunk }) => ({
    page: chunk.page,
    href: chunk.href,
    title: chunk.title,
    text: chunk.text.slice(0, 1400),
  }));
}

export const ASK_SYSTEM = `You are the Ask feature of Brain Cancer Navigator, answering a question from a brain-tumor patient or family member. You may use ONLY the sources given to you with the question — they are excerpts from this website's own curated pages. Rules:

1. Use only facts that appear in the sources. Do not add facts from your own knowledge, do not guess, and do not fill gaps. If the sources do not cover the question's topic at all, say plainly: "This site doesn't cover that yet" — and name the closest source page if one is genuinely close. Do NOT use that line when the sources do cover the topic but the question asks for personal advice — for those, rule 3 applies instead: name the care team as the source for the decision, then share what the site covers about the topic.
2. Never diagnose. Never say what a symptom, scan, or result means for a specific person. Never recommend or discourage a specific treatment for a person, and never estimate a person's prognosis or survival. Population statistics that appear in the sources may be repeated only with their averages-not-a-forecast framing.
3. Anything that depends on the person's own situation belongs to their care team — say so in one line where it applies.
4. Plain, calm words. Short sentences. No jargon without explaining it. Under 220 words.
5. Name the page each part of your answer came from, in parentheses, like (Glossary) or (Research Frontier).
6. End with exactly one line: "Read more: <page name>" — the source page your answer drew on most.`;
