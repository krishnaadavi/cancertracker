import Link from "next/link";
import { evidenceTopics, type Grade } from "@/lib/evidence";
import { ShareButton } from "@/components/ShareButton";

export const metadata = {
  title: "Evidence & Research — Keto, Fasting, TTFields, Graded",
  description:
    "Keto, fasting, TTFields, supplements and cannabis for brain tumors — graded honestly: established, emerging, or unproven, with sources.",
};

const GRADE_CLASS: Record<Grade, string> = {
  Established: "grade grade-established",
  Emerging: "grade grade-emerging",
  "Unproven / risky": "grade grade-unproven",
};

export default function EvidencePage() {
  return (
    <div>
      <h1>Evidence &amp; research, graded</h1>
      <p className="lede">
        Problem: families research keto, fasting, devices, and supplements
        at midnight, and the internet grades everything “promising.” This
        page grades each topic the same way —{" "}
        <strong>Established</strong> (human evidence supports clinical use),{" "}
        <strong>Emerging</strong> (real research, human proof not there
        yet), or <strong>Unproven / risky</strong> — with the studies named,
        so you can see exactly what the grade rests on.
      </p>
      <p>
        <ShareButton title="Evidence & Research, Graded — Brain Cancer Navigator" />
      </p>
      <p className="notice">
        This page is a research summary, not medical advice, and not a
        recommendation to start or stop any diet, supplement, or therapy.
        Nothing here is proven to slow brain cancer in people unless the
        entry says so with a trial behind it. Every one of these topics
        belongs in a conversation with your neuro-oncology team — ideally
        before anything changes.
      </p>

      <div className="chips">
        {evidenceTopics.map((t) => (
          <a className="chip" key={t.id} href={`#${t.id}`}>
            {t.title.split("—")[0].split("(")[0].trim()}
          </a>
        ))}
      </div>

      {evidenceTopics.map((t) => (
        <div className="card" key={t.id} id={t.id}>
          <span className={GRADE_CLASS[t.grade]}>{t.grade}</span>
          <h2 style={{ marginTop: "0.6rem" }}>{t.title}</h2>
          <p>
            <strong>Why this grade:</strong> {t.gradeWhy}
          </p>
          <p>{t.question}</p>

          <h3>What the research found</h3>
          <ul>
            {t.found.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <h3>What it has not shown</h3>
          <ul>
            {t.notFound.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <h3>Risks &amp; cautions</h3>
          <ul>
            {t.risks.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>

          <p className="notice">
            <strong>What this means:</strong> {t.means}
          </p>

          <h3>Sources</h3>
          <ul className="small">
            {t.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noreferrer">
                  {s.name}
                </a>{" "}
                ({s.year}) — {s.note}
              </li>
            ))}
          </ul>
        </div>
      ))}

      <p className="small">
        Grades checked November 25, 2026, and revisited as trials report.
        The research landscape by tumor type — standard care, what changed,
        what is being tested:{" "}
        <Link href="/research">The Research Frontier</Link>. Looking for
        studies that are recruiting — including diet and device
        trials? <Link href="/trials">Trials</Link>. How treatments fit
        together: <Link href="/">Explore the Atlas</Link>. What daily life
        on treatment is like: <Link href="/life-at-home">Life at Home</Link>.
      </p>
    </div>
  );
}
