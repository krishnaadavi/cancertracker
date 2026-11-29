"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { usePrefs } from "@/lib/local";
import { StarButton } from "@/components/StarButton";

interface Trial {
  nctId: string;
  title: string;
  status: string;
  phases: string;
  conditions: string;
  summary: string;
  eligibility: string;
  locations: string[];
  lastUpdate: string;
  startDate: string;
  url: string;
}

const TYPE_QUERIES: Record<string, string> = {
  glioblastoma: "glioblastoma",
  glioma: "glioma",
  meningioma: "meningioma",
  "brain-mets": "brain metastases",
};

// One-tap views by tumor type. The registry has no grade field and no
// "trending" ranking, so grade lives in the label where the type itself
// carries it, and the sort is by when the listing last changed — stated
// plainly on the page rather than dressed up as popularity.
const PRESETS: { label: string; cond: string }[] = [
  { label: "Glioblastoma · grade 4", cond: "glioblastoma" },
  { label: "Glioma · all grades", cond: "glioma" },
  { label: "High-grade glioma", cond: '"high-grade glioma"' },
  { label: "Low-grade glioma", cond: '"low-grade glioma"' },
  { label: "Astrocytoma", cond: "astrocytoma" },
  { label: "Oligodendroglioma", cond: "oligodendroglioma" },
  { label: "Meningioma · grades 1–3", cond: "meningioma" },
  { label: "Diffuse midline glioma / DIPG", cond: '"diffuse midline glioma"' },
  { label: "Medulloblastoma", cond: "medulloblastoma" },
  { label: "Ependymoma", cond: "ependymoma" },
  { label: "Brain metastases", cond: "brain metastases" },
];

function TrialsInner() {
  const searchParams = useSearchParams();
  const { prefs } = usePrefs();
  const [condition, setCondition] = useState("brain tumor");
  const [recruiting, setRecruiting] = useState(true);
  const [sortUpdated, setSortUpdated] = useState(false);
  const [activePreset, setActivePreset] = useState("");
  const [trials, setTrials] = useState<Trial[]>([]);
  const [total, setTotal] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [elig, setElig] = useState<Record<string, any>>({});
  const [eligBusy, setEligBusy] = useState<string>("");

  useEffect(() => {
    const fromUrl = searchParams.get("type");
    if (fromUrl && TYPE_QUERIES[fromUrl]) {
      setCondition(TYPE_QUERIES[fromUrl]);
      runSearch(TYPE_QUERIES[fromUrl], true);
    } else if (prefs.tumorType && TYPE_QUERIES[prefs.tumorType]) {
      setCondition(TYPE_QUERIES[prefs.tumorType]);
      runSearch(TYPE_QUERIES[prefs.tumorType], true);
    } else {
      // No search term: the API route serves its tightened default list.
      runSearch("", true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefs.tumorType]);

  async function runSearch(cond: string, rec: boolean, updated = false) {
    setBusy(true);
    setError("");
    try {
      const q = new URLSearchParams({ recruiting: rec ? "1" : "0" });
      if (cond.trim()) q.set("condition", cond);
      if (updated) q.set("sort", "updated");
      const res = await fetch(`/api/trials?${q.toString()}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Search failed");
      setTrials(data.trials);
      setTotal(data.total);
    } catch (e: any) {
      setError(e.message ?? "Search failed. Try again in a moment.");
      setTrials([]);
      setTotal(null);
    }
    setBusy(false);
  }

  function runPreset(p: { label: string; cond: string }) {
    setCondition(p.cond.replace(/"/g, ""));
    setRecruiting(true);
    setSortUpdated(true);
    setActivePreset(p.label);
    runSearch(p.cond, true, true);
  }

  async function explainEligibility(t: Trial) {
    setEligBusy(t.nctId);
    try {
      const res = await fetch("/api/eligibility", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ criteria: t.eligibility }),
      });
      const data = await res.json();
      setElig((prev) => ({ ...prev, [t.nctId]: data }));
    } catch {
      setElig((prev) => ({ ...prev, [t.nctId]: { source: "error" } }));
    }
    setEligBusy("");
  }

  return (
    <div>
      <h1>Clinical trials — live from ClinicalTrials.gov</h1>
      <p className="lede">
        Real, current listings for brain tumors. Trials are part of the
        conversation from the very beginning, not a last resort — and some
        only accept patients before certain treatments, so it is worth
        looking early.
      </p>
      <p className="small">
        Want the landscape first — what standard care is, what changed
        recently, and what is being tested for each tumor type?{" "}
        <Link href="/research">The Research Frontier</Link>.
      </p>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Trials by tumor type</h2>
        <p className="small">
          One tap: recruiting trials for that type, newest activity first —
          sorted by when each listing last changed on ClinicalTrials.gov.
          The registry publishes no popularity or "trending" ranking, so
          this is recent activity, not a league table.
        </p>
        <p className="small">
          Some trials enroll by gene alteration rather than tumor name —
          which alterations can unlock what:{" "}
          <Link href="/genes">Genes &amp; Targeted Options</Link>.
        </p>
        <div className="chips">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              className={`chip${activePreset === p.label ? " on" : ""}`}
              onClick={() => runPreset(p)}
              disabled={busy}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
      <form
        className="card"
        onSubmit={(e) => {
          e.preventDefault();
          runSearch(condition, recruiting, sortUpdated);
        }}
      >
        <label htmlFor="cond">Condition or tumor type</label>
        <input
          id="cond"
          type="text"
          value={condition}
          onChange={(e) => {
            setCondition(e.target.value);
            setActivePreset("");
          }}
        />
        <label style={{ fontWeight: "normal" }}>
          <input
            type="checkbox"
            checked={recruiting}
            onChange={(e) => setRecruiting(e.target.checked)}
          />{" "}
          Recruiting only
        </label>{" "}
        <label style={{ fontWeight: "normal" }}>
          <input
            type="checkbox"
            checked={sortUpdated}
            onChange={(e) => setSortUpdated(e.target.checked)}
          />{" "}
          Newest activity first
        </label>
        <br />
        <button className="btn" type="submit" disabled={busy}>
          {busy ? "Searching…" : "Search trials"}
        </button>
      </form>

      {error && <p className="notice error">{error}</p>}
      {total !== null && (
        <p className="small">
          {total} matching studies on ClinicalTrials.gov — showing the first{" "}
          {trials.length}
          {sortUpdated ? ", newest activity first" : ""}.
        </p>
      )}
      {trials.map((t) => (
        <div className="card" key={t.nctId}>
          <StarButton
            fav={{
              kind: "trial",
              id: t.nctId,
              label: t.title,
              href: t.url,
            }}
          />
          <span className="kind-tag">
            {t.status}
            {t.phases ? ` · ${t.phases}` : ""}
          </span>
          <h3>
            <a href={t.url} target="_blank" rel="noreferrer">
              {t.title}
            </a>
          </h3>
          <p className="small">
            {t.nctId} · {t.conditions}
            {t.lastUpdate ? ` · Listing updated ${t.lastUpdate}` : ""}
            {t.startDate ? ` · Started ${t.startDate}` : ""}
          </p>
          <p>{t.summary}</p>
          {t.locations.length > 0 && (
            <p className="small">Sites include: {t.locations.join(" · ")}</p>
          )}
          {elig[t.nctId]?.source === "ember" ? (
            <div>
              <span className="label-ember">Explained by Muse Ember</span>
              <div className="output-box" style={{ marginTop: "0.5rem" }}>
                {elig[t.nctId].explanation}
              </div>
              <p className="small">
                Only the trial team can say whether a specific person
                qualifies.
              </p>
            </div>
          ) : elig[t.nctId]?.source === "none" ? (
            <p className="small">
              Plain-language eligibility is not available right now
              {elig[t.nctId].emberConfigured
                ? " — Ember did not answer."
                : " — Ember is not configured on this site yet."}{" "}
              The full criteria are on the{" "}
              <a href={t.url} target="_blank" rel="noreferrer">
                listing
              </a>
              .
            </p>
          ) : (
            <button
              className="btn secondary"
              onClick={() => explainEligibility(t)}
              disabled={eligBusy === t.nctId}
            >
              {eligBusy === t.nctId
                ? "Translating…"
                : "Who is this for? (plain language)"}
            </button>
          )}
        </div>
      ))}
      {!busy && total === 0 && (
        <p className="notice">
          No studies matched. Try a broader word — "glioma" or "brain tumor".
        </p>
      )}
    </div>
  );
}

export default function TrialsPage() {
  return (
    <Suspense fallback={<p>Loading trials…</p>}>
      <TrialsInner />
    </Suspense>
  );
}
