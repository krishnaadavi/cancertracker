"use client";

import Link from "next/link";
import { useState } from "react";
import {
  SAMPLE_LAB_HYPE,
  SAMPLE_RANDOMIZED_MISS,
  SAMPLE_RANDOMIZED_WIN,
  type ResearchGrade,
} from "@/lib/research-check";

// Research Check: paste a headline/article; Muse Ember grades what
// the text itself shows — stage, size, comparison, who it was for —
// and writes one question for the oncologist. It grades the claim,
// never the reader: whether anything fits a person is the care team's
// call, and the page says so where the answer appears.

const SAMPLES = [SAMPLE_RANDOMIZED_WIN, SAMPLE_RANDOMIZED_MISS, SAMPLE_LAB_HYPE];

export default function ResearchCheckPage() {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [grade, setGrade] = useState<ResearchGrade | null>(null);

  async function run(t: string) {
    setBusy(true);
    setError("");
    setGrade(null);
    try {
      const res = await fetch("/api/research-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: t }),
      });
      const data = await res.json();
      if (data?.source === "ember" && data.grade) {
        setGrade(data.grade);
      } else if (data?.error) {
        setError(data.error);
      } else {
        setError("The check could not run just now — try again in a moment.");
      }
    } catch {
      setError("The check could not run just now — try again in a moment.");
    }
    setBusy(false);
  }

  return (
    <>
      <h1>Research Check — grade the headline before it grades your hopes</h1>
      <p className="lede">
        Families get sent "breakthrough" links constantly — from people
        who love them and mean well. Almost nobody can tell a lab dish
        from a randomized trial, and the headline is designed so you
        won't. Paste the story here and get back what its own text
        actually shows: <strong>the stage, the size, the comparison, who
        it was for</strong> — and the one question worth bringing to your
        oncologist.
      </p>
      <p className="notice">
        <strong>What this grades, and what it never will:</strong> the
        claim, not your family. Research Check reads only the words you
        paste — if the story doesn't state the number of patients, it
        says "not stated," because that gap is the grade. It will never
        say whether a treatment would help any person, and it never
        recommends joining or avoiding a trial. Those calls belong to
        the care team, with the full record in front of them.
      </p>

      <div className="card">
        <label htmlFor="rc-text">The headline and article text</label>
        <textarea
          id="rc-text"
          rows={9}
          placeholder="Paste the story here — headline plus the paragraphs. The details that decide the grade (how many people? compared to what?) usually hide mid-article…"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <p>
          <button className="btn" disabled={busy || text.trim().length < 40} onClick={() => run(text)}>
            {busy ? "Grading…" : "Grade this claim"}
          </button>
        </p>
        {error && <p className="small">{error}</p>}
        <p className="small">Or see the three realities every family meets:</p>
        <p>
          {SAMPLES.map((s) => (
            <button
              key={s.label}
              className="btn secondary"
              style={{ marginRight: "0.5rem", marginBottom: "0.5rem" }}
              disabled={busy}
              onClick={() => {
                setText(s.text);
                void run(s.text);
              }}
            >
              {s.label}
            </button>
          ))}
        </p>
      </div>

      {grade && (
        <>
          <h2>The grade</h2>
          <div className="card">
            <span className="label-ember">Graded by Muse Ember</span>
            <h3 style={{ marginTop: "0.4rem" }}>{grade.stage}</h3>
            <p>
              <strong>The claim:</strong> {grade.claim}
            </p>
            <p>
              <strong>Why this stage:</strong> {grade.stageWhy}
            </p>
            <p>
              <strong>Size and comparison:</strong> {grade.size}
            </p>
            <p>
              <strong>Who it was for:</strong> {grade.whoFor}
            </p>
            <p>
              <strong>What it actually establishes:</strong> {grade.reality}
            </p>
          </div>
          <div className="card">
            <h3 style={{ marginTop: 0 }}>Bring this question</h3>
            <p>
              <em>{grade.question}</em>
            </p>
            <p className="small">
              And if it is a trial question, the{" "}
              <Link href="/trials">Trials page</Link> searches recruiting
              studies by tumor type
              {grade.searchTerms ? (
                <>
                  {" "}
                  — the terms from this story: <strong>{grade.searchTerms}</strong>
                </>
              ) : null}
              . The <Link href="/evidence">Evidence page</Link> shows how
              this site grades treatments themselves, and{" "}
              <Link href="/research">Research Frontier</Link> tracks where
              each tumor type's research actually stands.
            </p>
          </div>
        </>
      )}
    </>
  );
}
