"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { DISCLAIMER, type GlossaryTerm } from "@/lib/data";
import { termSlug } from "@/lib/data";
import { StarButton } from "@/components/StarButton";
import { ShareButton } from "@/components/ShareButton";
import { useStoredState } from "@/lib/local";
import { SCAN_LIBRARY_KEY, type ScanReport } from "@/lib/scan-library";

function TermCard({ term }: { term: GlossaryTerm }) {
  return (
    <div className="card">
      <StarButton
        fav={{
          kind: "term",
          id: term.term,
          label: term.term,
          href: `/glossary#${termSlug(term.term)}`,
        }}
      />
      <span className="label-library">Curated library</span>
      <h3>{term.term}</h3>
      <p>
        <strong>{term.short}</strong>
      </p>
      <p>{term.plain}</p>
      <p>
        <em>Why it matters:</em> {term.matters}
      </p>
      {term.ask.length > 0 && (
        <div className="questions">
          <h3>Questions to ask</h3>
          <ul>
            {term.ask.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function PlainWordsInner() {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<any>(null);

  const [report, setReport] = useState("");
  const [decoding, setDecoding] = useState(false);
  const [decoded, setDecoded] = useState<any>(null);
  const scanLibrary = useStoredState<ScanReport[]>(SCAN_LIBRARY_KEY, []);
  const [savedToLibrary, setSavedToLibrary] = useState(false);

  // The homepage hero ("Type what the doctor said") lands here with ?q= —
  // prefill the box and run the explanation once, exactly as if typed here.
  const searchParams = useSearchParams();
  const ranQuery = useRef(false);
  useEffect(() => {
    const q = searchParams.get("q");
    if (q && !ranQuery.current) {
      ranQuery.current = true;
      setText(q);
      void explain(undefined, q);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  async function explain(e?: React.FormEvent, preset?: string) {
    e?.preventDefault();
    const input = (preset ?? text).trim();
    if (!input) return;
    setBusy(true);
    setResult(null);
    try {
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });
      setResult(await res.json());
    } catch {
      setResult({ source: "error" });
    }
    setBusy(false);
  }

  async function decode(e: React.FormEvent) {
    e.preventDefault();
    setDecoding(true);
    setDecoded(null);
    try {
      const res = await fetch("/api/decode", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ report }),
      });
      setDecoded(await res.json());
      setSavedToLibrary(false);
    } catch {
      setDecoded({ source: "error" });
    }
    setDecoding(false);
  }

  return (
    <div>
      <h1>Plain Words</h1>
      <p className="lede">
        Paste a word — or a line from a report — and get it back in plain
        language. The curated library answers first; Muse Ember covers what
        the library does not reach, and says so.
      </p>
      <p>
        <ShareButton title="Plain Words — Brain Cancer Navigator" />
      </p>
      <p className="small">
        Looking at the scan picture itself, not the words?{" "}
        <Link href="/plain-pictures">Plain Pictures</Link> orients you on a
        single slice — what you are looking at, and what it cannot tell.
      </p>

      <form onSubmit={explain} className="card">
        <label htmlFor="pw-input">A word, or a line from a report</label>
        <input
          id="pw-input"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="e.g. peritumoral edema, or a sentence from the MRI report"
        />
        <button className="btn" type="submit" disabled={busy || !text.trim()}>
          {busy ? "Working…" : "Explain it plainly"}
        </button>
      </form>

      {result?.source === "library" && <TermCard term={result.term} />}
      {result?.source === "library-terms" && (
        <div>
          <p>
            <span className="label-library">Curated library</span> — these words
            from your line are in the library:
          </p>
          {result.terms.map((t: GlossaryTerm) => (
            <TermCard key={t.term} term={t} />
          ))}
        </div>
      )}
      {result?.source === "ember" && (
        <div className="card">
          <span className="label-ember">Explained by Muse Ember</span>
          <p style={{ marginTop: "0.6rem" }}>{result.explanation}</p>
          <p className="small">
            This explanation was written by Muse Ember, not the curated
            library. If it matters for a decision, check it with the care
            team.
          </p>
        </div>
      )}
      {result?.source === "none" && (
        <p className="notice">
          That one is not in the curated library
          {result.emberConfigured
            ? ", and Ember did not answer just now — try again in a moment."
            : ", and Ember is not configured on this site yet."}{" "}
          Try the <Link href="/glossary">glossary</Link> — or bring the word
          to the care team.
        </p>
      )}
      {result?.source === "error" && (
        <p className="notice error">
          Something went wrong reaching the explainer. Try again in a moment.
        </p>
      )}

      <h2 id="report-decoder">Report Decoder</h2>
      <p>
        Paste a whole MRI or pathology report and Ember will walk through it
        phrase by phrase, in the report's own order. Pasting is your choice —
        the report text is sent to Muse Ember to be explained.
      </p>
      <p className="disclaimer">{DISCLAIMER}</p>
      <form onSubmit={decode} className="card">
        <label htmlFor="report-input">The full report text</label>
        <textarea
          id="report-input"
          rows={10}
          value={report}
          onChange={(e) => setReport(e.target.value)}
          placeholder="Paste the MRI or pathology report here…"
        />
        <button
          className="btn"
          type="submit"
          disabled={decoding || report.trim().length < 30}
        >
          {decoding ? "Reading it through…" : "Decode this report"}
        </button>
      </form>

      {decoded?.source === "ember" && (
        <div className="card">
          <span className="label-ember">Explained by Muse Ember</span>
          <h3>The big picture</h3>
          <p>{decoded.summary}</p>
          {decoded.phrases?.length > 0 && (
            <>
              <h3>Phrase by phrase, in the report's order</h3>
              {decoded.phrases.map((p: any, i: number) => (
                <p key={i}>
                  <strong>{p.phrase}</strong> — {p.plain}
                </p>
              ))}
            </>
          )}
          <p className="small">
            Ember explains wording only — never a diagnosis, a prognosis, or
            advice. The care team interprets what it means for you.
          </p>
          <p>
            <button
              className="btn secondary"
              disabled={savedToLibrary}
              onClick={() => {
                scanLibrary.save((prev) => [
                  ...prev,
                  {
                    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                    date: new Date().toISOString().slice(0, 10),
                    label: "Report decoded here",
                    text: report.trim(),
                  },
                ]);
                setSavedToLibrary(true);
              }}
            >
              {savedToLibrary ? "Saved to my scan library ✓" : "Save this report to my scan library"}
            </button>{" "}
            <span className="small">
              Stored only on this device. When the next scan comes,{" "}
              <Link href="/scan-changes">Scan Changes</Link> reads the two
              against each other — new, changed, gone, same.
            </span>
          </p>
        </div>
      )}
      {decoded?.source === "library-fallback" && (
        <div>
          <p className="notice">
            {decoded.emberConfigured
              ? "Ember did not answer just now, so here is what the curated library can explain from your report:"
              : "Ember is not configured on this site yet. Here is what the curated library can explain from your report:"}
          </p>
          {decoded.terms?.length > 0 ? (
            decoded.terms.map((t: GlossaryTerm) => (
              <TermCard key={t.term} term={t} />
            ))
          ) : (
            <p>No library terms were found in that text.</p>
          )}
        </div>
      )}
      {decoded?.source === "error" && (
        <p className="notice error">
          Something went wrong reaching the decoder. Try again in a moment.
        </p>
      )}
    </div>
  );
}

export default function PlainWords() {
  return (
    <Suspense>
      <PlainWordsInner />
    </Suspense>
  );
}
