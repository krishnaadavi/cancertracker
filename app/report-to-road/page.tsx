"use client";

import { PiiCheck } from "@/components/PiiCheck";

import Link from "next/link";
import { useState } from "react";
import { useStoredState } from "@/lib/local";
import {
  REPORT_ROAD_KEY,
  SAMPLE_PATHOLOGY,
  matchAtlasNode,
  type RoadExtraction,
} from "@/lib/report-road";

// Report to Road: paste a pathology report; Muse Ember extracts what
// it states (type, grade, markers), names what it does not state, and
// turns both into questions for the care team. The report text itself
// is never stored or synced — only the extraction, only on-device.

export default function ReportToRoadPage() {
  const saved = useStoredState<RoadExtraction | null>(REPORT_ROAD_KEY, null);
  const myQuestions = useStoredState<Record<string, boolean>>("ct-my-questions", {});
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [picked, setPicked] = useState<Record<string, boolean>>({});
  const [added, setAdded] = useState(false);

  const x = saved.value;

  async function run(reportText: string) {
    setBusy(true);
    setError("");
    setAdded(false);
    try {
      const res = await fetch("/api/report-road", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: reportText }),
      });
      const data = await res.json();
      if (data?.source === "ember" && data.extraction) {
        saved.save(data.extraction);
        setPicked({});
      } else if (data?.error) {
        setError(data.error);
      } else {
        setError("The map could not be built just now — try again in a moment. Nothing was saved.");
      }
    } catch {
      setError("The map could not be built just now — try again in a moment. Nothing was saved.");
    }
    setBusy(false);
  }

  const pickedCount = x ? x.questions.filter((q) => picked[q]).length : 0;
  const hasCgpGap = x?.missing.some((m) => /genomic|ngs|panel/i.test(m.item));

  return (
    <>
      <h1>Report to Road — your pathology report, mapped</h1>
      <p className="lede">
        The pathology report is the most important document of this whole
        road — and the least readable. Paste it here and get back a map:{" "}
        <strong>what it says</strong> (the tumor, the grade, every marker),{" "}
        <strong>what it doesn't say</strong> (the tests that were not run),
        and <strong>the questions both lists create</strong> for your care
        team.
      </p>
      <p className="notice">
        <strong>How your report is handled:</strong> the text is sent to
        Muse Ember once to build the map, and is <strong>never stored</strong>{" "}
        — only the extracted map is kept, only on this device, and it does
        not sync. The map extracts and organizes; it does not diagnose,
        estimate a prognosis, or advise on treatment. That is the care
        team's work, and the questions below are built for that
        conversation.
      </p>

      <div className="card">
        <label htmlFor="rr-text">Pathology report text</label>
        <textarea
          id="rr-text"
          rows={10}
          placeholder="Paste the pathology report — final diagnosis, molecular studies, and the comment section carry the most…"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <p className="small">
          Remove your name and date of birth before pasting — the map needs
          the medicine, not the identifiers.
        </p>
        <PiiCheck text={text} onScrub={setText} />
        <p>
          <button className="btn" disabled={busy || text.trim().length < 50} onClick={() => run(text)}>
            {busy ? "Building your map…" : "Build my map"}
          </button>{" "}
          <button
            className="btn secondary"
            disabled={busy}
            onClick={() => {
              setText(SAMPLE_PATHOLOGY);
              void run(SAMPLE_PATHOLOGY);
            }}
          >
            Try the sample report (fictional)
          </button>
        </p>
        {error && <p className="small">{error}</p>}
      </div>

      {x && (
        <>
          <h2>The map</h2>
          <div className="card">
            <span className="label-ember">Extracted by Muse Ember</span>
            <h3 style={{ marginTop: "0.4rem" }}>
              {x.tumorType}
              {x.grade && x.grade !== "Not stated in this report" ? ` — ${x.grade}` : ""}
            </h3>
            <p>{x.summary}</p>
          </div>

          <h2>What your report says</h2>
          <div className="card">
            {x.markers.length === 0 && <p>No marker results were stated in this report.</p>}
            <ul>
              {x.markers.map((m) => (
                <li key={m.name}>
                  <strong>{m.name}:</strong> {m.finding}
                </li>
              ))}
            </ul>
            <p className="small">
              Every line above is quoted or closely paraphrased from the
              report itself — nothing inferred. The{" "}
              <Link href="/genes">Genes &amp; Markers page</Link> explains
              what each of these tests is and why teams order them.
            </p>
          </div>

          {x.missing.length > 0 && (
            <>
              <h2>What it doesn't say</h2>
              {hasCgpGap && (
                <p className="notice">
                  <strong>The headline gap:</strong> this report tested
                  individual markers but does not mention comprehensive
                  genomic profiling (NGS) — the wide scan that can find
                  rarer changes and open trial doors. Ask whether it was
                  run on the tumor tissue from surgery — and if not, ask
                  for it before the treatment plan is locked.
                </p>
              )}
              <div className="card">
                <ul>
                  {x.missing.map((m) => (
                    <li key={m.item}>
                      <strong>{m.item}.</strong> {m.why}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          <h2>Questions this report raises</h2>
          <div className="card">
            <p className="small">
              Built from your report's own findings and gaps. Check the
              ones you want, add them to My Page, and they will print on
              your <Link href="/visit-brief">Visit Brief</Link>.
            </p>
            {x.questions.map((q) => (
              <p key={q}>
                <label>
                  <input
                    type="checkbox"
                    checked={!!picked[q]}
                    onChange={(e) => setPicked({ ...picked, [q]: e.target.checked })}
                  />{" "}
                  {q}
                </label>
              </p>
            ))}
            <p>
              <button
                className="btn"
                disabled={pickedCount === 0 || added}
                onClick={() => {
                  const next = { ...myQuestions.value };
                  for (const q of x.questions) if (picked[q]) next[q] = true;
                  myQuestions.save(next);
                  setAdded(true);
                }}
              >
                {added ? "Added to My Page ✓" : `Add ${pickedCount || ""} checked question${pickedCount === 1 ? "" : "s"} to My Page`}
              </button>
            </p>
          </div>

          <h2>Your road from here</h2>
          <div className="card">
            <p>
              In the <Link href="/atlas">Atlas</Link>, your report points
              at the node <strong>"{matchAtlasNode(x)}"</strong> — start
              there. Then:
            </p>
            <ul>
              <li>
                <Link href="/journey">The Journey</Link> — the gates ahead,
                in order, with the tissue decisions first.
              </li>
              <li>
                <Link href="/genes">Genes &amp; Markers</Link> — what each
                marker means and which ones change the plan.
              </li>
              <li>
                <Link href="/trials">Clinical Trials</Link> — search trials
                for this tumor type; marker results can open specific doors.
              </li>
              <li>
                <Link href="/my-page">My Page</Link> — your questions and
                guide, kept on this device.
              </li>
            </ul>
            <p>
              <button
                className="btn secondary"
                onClick={() => {
                  saved.save(null);
                  setText("");
                }}
              >
                Clear this map
              </button>
            </p>
          </div>
        </>
      )}
    </>
  );
}
