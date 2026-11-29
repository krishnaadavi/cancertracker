import Link from "next/link";
import { ACTION_STEP, geneRows, geneSources, type GeneStatus } from "@/lib/genes";
import { ShareButton } from "@/components/ShareButton";

const STATUS_CLASS: Record<GeneStatus, string> = {
  "FDA-approved": "grade grade-established",
  "Accelerated approval": "grade grade-phase3",
  "Trials / emerging": "grade grade-emerging",
  "Predictor — not a target": "grade grade-phase2",
  "Tried — little proven": "grade grade-unproven",
};

export default function GenesPage() {
  return (
    <div>
      <h1>Genes &amp; targeted options</h1>
      <p className="lede">
        The first pathology report checks only the core markers — IDH, MGMT,
        a short list. That is enough to name the tumor. It is not the whole
        scan of what the tumor carries. Deeper testing — comprehensive
        genomic profiling, usually called NGS — reads hundreds of genes at
        once, and for a minority of tumors it finds a change that opens a
        completely different treatment path.
      </p>
      <p>
        This matters most when the core markers point the standard way. When
        MGMT is <em>unmethylated</em>, standard chemotherapy (temozolomide)
        is expected to help less — so locking into the standard plan before
        anyone has looked deeper can close doors that were never checked.
      </p>

      <div className="notice">
        <strong>The one question to ask:</strong> {ACTION_STEP}
      </div>

      <h2>Alteration → what it can unlock → honest status</h2>
      <div style={{ overflowX: "auto" }}>
        <table className="trace">
          <thead>
            <tr>
              <th>Alteration</th>
              <th>What it can unlock</th>
              <th>Honest status</th>
            </tr>
          </thead>
          <tbody>
            {geneRows.map((r) => (
              <tr key={r.alteration}>
                <td>
                  <strong>{r.alteration}</strong>
                  <br />
                  <span className="small">{r.plain}</span>
                </td>
                <td>{r.unlocks}</td>
                <td>
                  <span className={STATUS_CLASS[r.status]}>{r.status}</span>
                  <br />
                  {r.statusText}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>The honest part</h2>
      <ul>
        <li>
          <strong>Most profiling in glioblastoma comes back with no
          actionable hit.</strong> That is the common result, and this page
          is not promising otherwise. The test is still worth asking for:
          the minority it catches can change the treatment path entirely.
        </li>
        <li>
          <strong>The profile is also the trial key.</strong> Many trials
          now enroll by alteration, not just by tumor name. Without the full
          profile, a person cannot be matched to them — see{" "}
          <Link href="/trials">Trials by tumor type</Link>.
        </li>
        <li>
          <strong>Approvals carry conditions.</strong> Where a drug above
          was approved after prior treatment, for a certain grade, or from
          age 12 or age 1, the row says so. &ldquo;Accelerated
          approval&rdquo; means the FDA acted on early evidence while a
          confirmatory trial runs — it is not the same as a traditional
          approval, and it is not written as one here.
        </li>
        <li>
          <strong>Nothing here is a recommendation for any one
          person.</strong> This is a map of what to ask about. Whether a
          drug fits a specific tumor, body, and moment belongs to the care
          team — and a{" "}
          <Link href="/second-opinion">second opinion</Link> is a normal
          way to test the answer.
        </li>
      </ul>

      <div className="notice">
        <strong>Before the plan locks:</strong> {ACTION_STEP}
      </div>

      <p className="small">
        Related: <Link href="/research">The Research Frontier</Link> (the
        state of research for each tumor type) ·{" "}
        <Link href="/trials">Clinical Trials</Link> ·{" "}
        <Link href="/ask">Ask CancerTracker</Link>
      </p>
      <p className="small">Current as of November 2026. Sources:</p>
      <ul className="small">
        {geneSources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
      <ShareButton />
    </div>
  );
}
