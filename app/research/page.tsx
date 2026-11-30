import Link from "next/link";
import {
  aiItems,
  mustKnowTrials,
  pipelineStats,
  researchSources,
  tumorResearch,
  type ResearchItem,
  type ResearchStatus,
} from "@/lib/research";
import { ShareButton } from "@/components/ShareButton";

export const metadata = {
  title: "The Research Frontier — Brain Tumor Research by Type",
  description:
    "The state of research for each brain tumor type, in plain words: what standard care is, what changed in 2023–2026, and what is being tested — with an honest status and a source for every claim. Current as of November 2026.",
};

const STATUS_CLASS: Record<ResearchStatus, string> = {
  Established: "grade grade-established",
  "Phase 3": "grade grade-phase3",
  "Phase 2": "grade grade-phase2",
  Early: "grade grade-emerging",
  "Didn't work": "grade grade-unproven",
};

function NctLinks({ ncts }: { ncts?: string[] }) {
  if (!ncts || ncts.length === 0) return null;
  return (
    <>
      {" "}
      {ncts.map((nct) => (
        <a
          key={nct}
          href={`https://clinicaltrials.gov/study/${nct}`}
          target="_blank"
          rel="noreferrer"
        >
          {nct}
        </a>
      )).reduce<React.ReactNode[]>(
        (acc, el, i) => (i === 0 ? [el] : [...acc, " · ", el]),
        []
      )}
    </>
  );
}

function ItemList({ items }: { items: ResearchItem[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.name} style={{ marginBottom: "0.55rem" }}>
          <span className={STATUS_CLASS[item.status]}>{item.status}</span>{" "}
          <strong>{item.name}.</strong> {item.text}
          <NctLinks ncts={item.ncts} />
        </li>
      ))}
    </ul>
  );
}

export default function ResearchPage() {
  return (
    <div>
      <h1>The research frontier</h1>
      <p className="lede">
        Problem: research news is scattered across journals, registries, and
        press releases no family can track — and headlines routinely
        oversell early results, so a phase 1 experiment reads like a cure.
        This page is the state of research for each brain tumor type, in
        plain words: what standard care actually is, what changed in
        2023–2026, and what is being tested now — with an honest status on
        every item and a source for every claim.
      </p>
      <p>
        <ShareButton title="The Research Frontier — Brain Cancer Navigator" />
      </p>
      <p className="small">
        Research by <em>gene</em> rather than by tumor type — what deeper
        profiling (NGS) can unlock, alteration by alteration:{" "}
        <Link href="/genes">Genes &amp; Targeted Options</Link>.
      </p>
      <p className="small">
        <strong>Current as of November 2026.</strong> Statuses:{" "}
        <strong>Established</strong> = approved or guideline standard care;{" "}
        <strong>Phase 3 / Phase 2</strong> = being tested in trials of that
        size; <strong>Early</strong> = phase 1, pilot, or preclinical;{" "}
        <strong>Didn&apos;t work</strong> = missed its endpoint or was
        dropped. “Accelerated approval” is flagged wherever it appears: it
        rests on early evidence and a confirmatory trial is still running.
      </p>
      <p className="notice">
        This page summarizes research. It is not medical advice, and it is
        not a recommendation to seek or avoid any treatment or trial.
        Eligibility for a trial is individual — tumor markers, prior
        treatment, age, and overall health all count — and only the trial
        team can say. Bring anything here to your care team. To search
        trials that are recruiting now: <Link href="/trials">Trials</Link>.
        To weigh a new path with fresh eyes:{" "}
        <Link href="/second-opinion">Second Opinion</Link>.
      </p>

      <div className="chips">
        {tumorResearch.map((t) => (
          <a className="chip" key={t.id} href={`#${t.id}`}>
            {t.title.split("(")[0].trim()}
          </a>
        ))}
        <a className="chip" href="#ai">
          How AI is speeding this up
        </a>
        <a className="chip" href="#pipeline">
          The pipeline in numbers
        </a>
      </div>

      {tumorResearch.map((t) => (
        <div className="card" key={t.id} id={t.id}>
          <h2 style={{ marginTop: "0.2rem" }}>{t.title}</h2>

          <h3>Standard care now</h3>
          <ItemList items={t.standardCare} />

          <h3>What changed recently</h3>
          <ItemList items={t.changed} />

          <h3>Being tested now</h3>
          <ItemList items={t.testing} />

          {t.note && (
            <p className="notice">
              <strong>Honest note:</strong> {t.note}
            </p>
          )}
        </div>
      ))}

      <div className="card" id="ai">
        <h2 style={{ marginTop: "0.2rem" }}>How AI is speeding this up</h2>
        <p>
          AI is genuinely changing parts of this field — mostly diagnosis,
          scan measurement, and research speed, not yet treatment outcomes.
          Item by item, with the same honest statuses:
        </p>
        <ItemList items={aiItems} />
        <p>
          Two more, kept in proportion. Trial platforms like GBM AGILE use
          adaptive statistics — dropping drugs that are not helping, faster
          and with fewer patients — which is modern trial design more than
          “AI.” And AI trial-matching tools can miss eligibility details and
          even invent trial numbers, so every trial number on this page was
          checked against ClinicalTrials.gov directly — a habit worth
          copying for anything a chatbot tells you.
        </p>
        <p className="notice">
          <strong>The honest limit:</strong> as of November 2026, no AI tool
          — and no AI-discovered drug — has been shown to improve survival
          for brain-tumor patients in a randomized trial. What AI has
          changed so far is how tumors get diagnosed, how scans get
          measured, and how fast research moves.
        </p>
      </div>

      <div className="card" id="pipeline">
        <h2 style={{ marginTop: "0.2rem" }}>The pipeline in numbers</h2>
        <p>
          How much research is actually running, by tumor type — counts of
          studies listed on ClinicalTrials.gov in November 2026:
        </p>
        <div className="grid">
          {pipelineStats.map((s) => (
            <div className="card" key={s.label}>
              <p
                style={{
                  fontSize: "1.35rem",
                  fontWeight: "bold",
                  margin: "0.1rem 0",
                  color: "var(--green-800)",
                }}
              >
                {s.value}
              </p>
              <p>
                <strong>{s.label}</strong>
              </p>
              <p>{s.means}</p>
            </div>
          ))}
        </div>
        <p className="small">
          How to read these counts: they come from ClinicalTrials.gov
          condition searches (November 2026) and count every study filed
          under that word — drug trials, but also imaging, supportive-care,
          and registry studies. One study can appear under more than one
          condition, so the rows overlap. “Recruiting” on the registry does
          not mean a spot is open for a specific person, at a specific site,
          right now. And counts move as trials open and close — for live
          numbers, search <Link href="/trials">Trials</Link>.
        </p>

        <h3>The trials a family should know exist</h3>
        <ul>
          {mustKnowTrials.map((t) => (
            <li key={t.name} style={{ marginBottom: "0.55rem" }}>
              <strong>{t.name}</strong> — {t.phase}
              {t.honor ? " (honorable mention)" : ""}.{" "}
              <em>Who it is for:</em> {t.who}. <em>Why it matters:</em>{" "}
              {t.why}
              <NctLinks ncts={t.ncts} />
            </li>
          ))}
        </ul>
      </div>

      <h2>Sources</h2>
      <div className="grid">
        {researchSources.map((s) => (
          <div className="card" key={s.name}>
            <h3>{s.name}</h3>
            <p>{s.note}</p>
            <p>
              <a href={s.url} target="_blank" rel="noreferrer">
                Source →
              </a>
            </p>
          </div>
        ))}
      </div>
      <p className="small">
        Content checked November 26–27, 2026, against the sources above and
        the trial registry. Research moves: if a trial has reported since,
        the newer result supersedes what is quoted here. For diet, device,
        and supplement claims graded the same honest way:{" "}
        <Link href="/evidence">Evidence &amp; Research</Link>. For trials
        recruiting now: <Link href="/trials">Trials</Link>.
      </p>
    </div>
  );
}
