"use client";

import { PiiCheck } from "@/components/PiiCheck";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useStoredState } from "@/lib/local";
import {
  SAMPLE_NEWER,
  SAMPLE_OLDER,
  LAST_COMPARISON_KEY,
  SCAN_LIBRARY_KEY,
  type SavedComparison,
  type ScanComparison,
  type ScanReport,
} from "@/lib/scan-library";

// Scan Changes: an on-device library of pasted scan reports, and a
// comparison that sorts two reports into new / changed / gone / same.
// The library NEVER syncs (deliberately not in SYNC_KEYS) — raw report
// text stays in this browser. Comparing sends the two texts to Muse
// Ember once, like the Report Decoder; only token counts are logged.

function uid() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function todayStr() {
  return new Date().toISOString().slice(0, 10);
}
function fmtDate(v: string) {
  const d = new Date(`${v}T12:00:00`);
  return isNaN(d.getTime())
    ? v
    : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function ScanChangesPage() {
  const library = useStoredState<ScanReport[]>(SCAN_LIBRARY_KEY, []);
  const lastComparison = useStoredState<SavedComparison | null>(
    LAST_COMPARISON_KEY,
    null,
  );
  const [form, setForm] = useState({ date: todayStr(), label: "", text: "" });
  const [olderId, setOlderId] = useState("");
  const [newerId, setNewerId] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{
    comparison: ScanComparison;
    olderLabel: string;
    newerLabel: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const sorted = useMemo(
    () => [...library.value].sort((a, b) => (a.date < b.date ? 1 : -1)),
    [library.value],
  );

  // Default pairing: the two most recent reports.
  const effNewer = newerId || sorted[0]?.id || "";
  const effOlder = olderId || sorted[1]?.id || "";
  const olderRep = sorted.find((r) => r.id === effOlder);
  const newerRep = sorted.find((r) => r.id === effNewer);

  async function compare(older: ScanReport, newer: ScanReport) {
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/scan-compare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ older: older.text, newer: newer.text }),
      });
      const data = await res.json();
      if (data?.source === "ember" && data.comparison) {
        const done = {
          comparison: data.comparison as ScanComparison,
          olderLabel: `${older.label} (${fmtDate(older.date)})`,
          newerLabel: `${newer.label} (${fmtDate(newer.date)})`,
        };
        setResult(done);
        lastComparison.save({ ...done, savedAt: new Date().toISOString() });
      } else if (data?.error) {
        setError(data.error);
      } else {
        setError(
          "The comparison could not run just now. Your reports are saved — try again in a moment.",
        );
      }
    } catch {
      setError("The comparison could not run just now. Your reports are saved — try again in a moment.");
    }
    setBusy(false);
  }

  const summaryText = useMemo(() => {
    if (!result) return "";
    const c = result.comparison;
    const lines = [
      `What changed — ${result.olderLabel} → ${result.newerLabel}`,
      `Brain Cancer Navigator, ${new Date().toLocaleDateString("en-US")}`,
      "",
      c.verdict,
      "",
    ];
    if (c.newFindings.length) {
      lines.push("NEW:");
      for (const f of c.newFindings) lines.push(`• ${f}`);
      lines.push("");
    }
    if (c.changed.length) {
      lines.push("CHANGED:");
      for (const f of c.changed) lines.push(`• ${f.finding}: ${f.from} → ${f.to}`);
      lines.push("");
    }
    if (c.gone.length) {
      lines.push("GONE:");
      for (const f of c.gone) lines.push(`• ${f}`);
      lines.push("");
    }
    if (c.same.length) {
      lines.push("SAME:");
      for (const f of c.same) lines.push(`• ${f}`);
      lines.push("");
    }
    lines.push(c.caution);
    return lines.join("\n");
  }, [result]);

  return (
    <>
      <h1>Scan changes — what changed since the last scan?</h1>
      <p className="lede">
        Every new report lands as a wall of text, and the only question
        that matters — <em>compared to last time, what changed?</em> — is
        the one no report answers. Keep your reports here, pick any two,
        and the differences get sorted into plain buckets:{" "}
        <strong>new, changed, gone, and same</strong> — with every
        measurement quoted exactly as written.
      </p>

      <p className="notice">
        <strong>Your reports stay on this device.</strong> The library
        below lives only in this browser — it does not sync, even if you
        sign in, because raw report text is more private than a checklist.
        Comparing sends the two reports to Muse Ember once, the same way
        the Report Decoder does; nothing is kept on a server but the
        call's token count. And the honest limits: this compares the{" "}
        <em>words</em> of two reports — it does not diagnose, estimate a
        prognosis, or advise on treatment. Only your care team, looking at
        the actual images in sequence, can say what a change means.
      </p>

      <h2>Try it first — two sample reports</h2>
      <p>
        Fictional samples, written for this page: a September scan and a
        December scan, with one nodule grown, one thing resolved, one
        thing new. See exactly what a comparison looks like before pasting
        anything real.
      </p>
      <p>
        <button
          className="btn"
          disabled={busy}
          onClick={() => compare(SAMPLE_OLDER, SAMPLE_NEWER)}
        >
          {busy ? "Comparing…" : "Compare the two sample reports"}
        </button>
      </p>

      <h2>Your scan library</h2>
      <div className="card">
        <h3 style={{ marginTop: 0 }}>Add a report</h3>
        <label htmlFor="sc-date">Scan date</label>
        <input
          id="sc-date"
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />
        <label htmlFor="sc-label">Label</label>
        <input
          id="sc-label"
          type="text"
          placeholder="e.g. MRI after cycle 2"
          value={form.label}
          onChange={(e) => setForm({ ...form, label: e.target.value })}
        />
        <label htmlFor="sc-text">The full report text</label>
        <textarea
          id="sc-text"
          rows={8}
          placeholder="Paste the MRI or CT report here — findings and impression…"
          value={form.text}
          onChange={(e) => setForm({ ...form, text: e.target.value })}
        />
        <PiiCheck
          text={form.text}
          onScrub={(t) => setForm({ ...form, text: t })}
        />
        <p>
          <button
            className="btn"
            disabled={form.text.trim().length < 30 || !form.date}
            onClick={() => {
              library.save((prev) => [
                ...prev,
                {
                  id: uid(),
                  date: form.date,
                  label: form.label.trim() || "Scan report",
                  text: form.text.trim(),
                },
              ]);
              setForm({ date: todayStr(), label: "", text: "" });
              setOlderId("");
              setNewerId("");
            }}
          >
            Save to my library
          </button>
        </p>
        {sorted.length === 0 && (
          <p className="small">
            Nothing saved yet. Tip: after the{" "}
            <Link href="/plain-words#report-decoder">Report Decoder</Link>{" "}
            explains a report, it offers to save that report here in one tap.
          </p>
        )}
        {sorted.length > 0 && (
          <ul>
            {sorted.map((r) => (
              <li key={r.id}>
                <strong>{fmtDate(r.date)}</strong> — {r.label}{" "}
                <span className="small">
                  ({r.text.split(/\s+/).length} words)
                </span>{" "}
                <button
                  className="btn secondary small"
                  onClick={() =>
                    library.save((prev) => prev.filter((x) => x.id !== r.id))
                  }
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {sorted.length >= 2 && (
        <>
          <h2>Compare two of yours</h2>
          <div className="card">
            <label htmlFor="sc-older">Older report</label>
            <select
              id="sc-older"
              value={effOlder}
              onChange={(e) => setOlderId(e.target.value)}
            >
              {sorted.map((r) => (
                <option key={r.id} value={r.id}>
                  {fmtDate(r.date)} — {r.label}
                </option>
              ))}
            </select>
            <label htmlFor="sc-newer">Newer report</label>
            <select
              id="sc-newer"
              value={effNewer}
              onChange={(e) => setNewerId(e.target.value)}
            >
              {sorted.map((r) => (
                <option key={r.id} value={r.id}>
                  {fmtDate(r.date)} — {r.label}
                </option>
              ))}
            </select>
            <p>
              <button
                className="btn"
                disabled={busy || !olderRep || !newerRep || olderRep.id === newerRep.id}
                onClick={() => olderRep && newerRep && compare(olderRep, newerRep)}
              >
                {busy ? "Comparing…" : "Compare these two reports"}
              </button>
              {olderRep && newerRep && olderRep.id === newerRep.id && (
                <span className="small"> Pick two different reports.</span>
              )}
            </p>
            <p className="small">
              Both reports are sent once to compare, never stored. Remove
              names and dates of birth before saving a report here.
            </p>
          </div>
        </>
      )}
      {sorted.length === 1 && (
        <p className="notice">
          One report saved. Add the next scan when it comes and the
          comparison unlocks — from then on, every new report gets read
          against the last one.
        </p>
      )}

      {error && <p className="notice">{error}</p>}

      {result && (
        <>
          <h2>
            {result.olderLabel} → {result.newerLabel}
          </h2>
          <div className="card">
            <h3 style={{ marginTop: 0 }}>{result.comparison.verdict}</h3>
            {result.comparison.newFindings.length > 0 && (
              <>
                <h3>New — in the newer report, not the older one</h3>
                <ul>
                  {result.comparison.newFindings.map((f) => (
                    <li key={f.slice(0, 44)}>{f}</li>
                  ))}
                </ul>
              </>
            )}
            {result.comparison.changed.length > 0 && (
              <>
                <h3>Changed — in both, described differently</h3>
                <ul>
                  {result.comparison.changed.map((f) => (
                    <li key={f.finding.slice(0, 44)}>
                      <strong>{f.finding}:</strong> {f.from} → {f.to}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {result.comparison.gone.length > 0 && (
              <>
                <h3>Gone — in the older report, resolved or unmentioned now</h3>
                <ul>
                  {result.comparison.gone.map((f) => (
                    <li key={f.slice(0, 44)}>{f}</li>
                  ))}
                </ul>
              </>
            )}
            {result.comparison.same.length > 0 && (
              <>
                <h3>Same — the evidence behind "stable"</h3>
                <ul>
                  {result.comparison.same.map((f) => (
                    <li key={f.slice(0, 44)}>{f}</li>
                  ))}
                </ul>
              </>
            )}
            <p className="small">{result.comparison.caution}</p>
            <p>
              <button
                className="btn secondary"
                onClick={() => {
                  navigator.clipboard?.writeText(summaryText);
                  setCopied(true);
                }}
              >
                {copied ? "Copied ✓" : "Copy this comparison"}
              </button>
            </p>
          </div>

          <h2>Questions this comparison raises</h2>
          <div className="card">
            <ul>
              <li>
                For anything under <strong>Changed</strong>: "Is this growth,
                treatment effect, or just different wording — and how sure
                are we?"
              </li>
              <li>
                For anything under <strong>New</strong>: "Was this visible on
                the last scan at all, or is it truly new?"
              </li>
              <li>
                "Does this change the plan — the next scan's timing, the
                medicines, or a trial conversation?"
              </li>
            </ul>
            <p className="small">
              The <Link href="/visit-brief">Visit Brief</Link> prints your
              questions and the last two weeks on one page for that
              conversation, and{" "}
              <Link href="/between-scans">Between Scans</Link> explains how
              to read a surveillance result — including why a scan can look
              worse in the months after radiation while showing treatment
              effect.
            </p>
          </div>
        </>
      )}
    </>
  );
}
