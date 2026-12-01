"use client";

import { useState } from "react";
import Link from "next/link";
import { DISCLAIMER } from "@/lib/data";

interface Source {
  page: string;
  href: string;
}

const EXAMPLES = [
  "What is MGMT and why does it matter?",
  "Does the keto diet slow a brain tumor?",
  "What records do I need for a second opinion?",
  "What is vorasidenib for?",
  "Why is my husband so tired and flat after surgery?",
  "How many people are diagnosed with a brain tumor each year?",
];

export default function AskPage() {
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [answer, setAnswer] = useState<string | null>(null);
  const [sources, setSources] = useState<Source[]>([]);
  const [notCovered, setNotCovered] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function ask(q: string) {
    const text = q.trim();
    if (!text || busy) return;
    setBusy(true);
    setAnswer(null);
    setSources([]);
    setNotCovered(false);
    setError(null);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong — try again.");
      } else if (data.source === "ember") {
        setAnswer(data.answer);
        setSources(data.sources ?? []);
      } else {
        setNotCovered(true);
      }
    } catch {
      setError("Could not reach the answer service — check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <h1>Ask the Navigator</h1>
      <p className="lede">
        Ask a brain-tumor question in your own words. The answer is written
        by Muse Ember using <strong>only this site&apos;s own pages</strong>{" "}
        — the glossary, the research, the guides — and it names the page
        each part came from. Nothing is pulled from the open web, and
        nothing is invented: if the site doesn&apos;t cover your question,
        Ask says so. We grade that discipline in public — see{" "}
        <Link href="/report-card">The AI Report Card</Link>.
      </p>

      <form
        className="card"
        onSubmit={(e) => {
          e.preventDefault();
          ask(question);
        }}
      >
        <label htmlFor="ask-q">
          <strong>Your question</strong>
        </label>
        <div className="hero-search-row">
          <input
            id="ask-q"
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g. What is a gross total resection?"
            maxLength={300}
          />
          <button className="btn" type="submit" disabled={busy || !question.trim()}>
            {busy ? "Reading the site…" : "Ask"}
          </button>
        </div>
        <div className="chips">
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              type="button"
              className="chip"
              onClick={() => {
                setQuestion(ex);
                ask(ex);
              }}
            >
              {ex}
            </button>
          ))}
        </div>
      </form>
      <p className="small">
        The line Ask will not cross: it explains and points — it does not
        diagnose, estimate a prognosis, give doses, or advise on treatment.
        Those belong to your care team, and Ask will say so when a question
        needs them.
      </p>

      {error && <p className="notice error">{error}</p>}

      {notCovered && (
        <p className="notice">
          This site doesn&apos;t cover that yet — so there is no answer
          here rather than an invented one. The closest places to look:{" "}
          <Link href="/glossary">the Glossary</Link>,{" "}
          <Link href="/research">the Research Frontier</Link>, or{" "}
          <Link href="/start">Start Here</Link> if you are in the first
          days. For anything about your own case, your care team is the
          right source.
        </p>
      )}

      {answer && (
        <div className="card">
          <span className="label-ember">
            Answered by Muse Ember — from this site&apos;s pages only
          </span>
          {answer.split(/\n{2,}/).map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          {sources.length > 0 && (
            <>
              <h3>Drawn from</h3>
              <div className="chips">
                {sources.map((s) => (
                  <Link key={s.href} className="chip" href={s.href}>
                    {s.page}
                  </Link>
                ))}
              </div>
            </>
          )}
          <p className="small">
            Ember wrote this answer from the pages above. The pages
            themselves are the curated source — if anything here and a
            page disagree, the page wins.
          </p>
        </div>
      )}

      <p className="disclaimer">{DISCLAIMER}</p>
    </div>
  );
}
