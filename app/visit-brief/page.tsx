"use client";

import Link from "next/link";
import { useMemo } from "react";
import { guides } from "@/lib/data";
import { usePrefs, useStoredState } from "@/lib/local";
import {
  LAST_COMPARISON_KEY,
  type SavedComparison,
} from "@/lib/scan-library";
import { protocolStatus, PROTOCOL_LABELS, type ProtocolConfig } from "@/lib/protocol";
import type { Checkpoint } from "@/lib/journey";

// The Visit Brief: one printable page for the appointment, assembled
// entirely on-device from the records the family already keeps here —
// prefs, the protocol counter, the tracker logs, journey checkpoints,
// and the questions checked off on My Page. Nothing is fetched or sent.

interface Med {
  id: string;
  name: string;
  dose: string;
  schedule: string;
  purpose: string;
  notes: string;
}
interface TaperDay {
  id: string;
  date: string;
  dose: string;
  taken: boolean;
}
interface SymptomEntry {
  id: string;
  date: string;
  headache: number;
  sleep: number;
  appetite: number;
  mood: number;
  energy: number;
  note: string;
}
interface SeizureEntry {
  id: string;
  when: string;
  duration: string;
  what: string;
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}
function daysAgoStr(n: number) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}
function fmtDate(v: string) {
  const d = new Date(`${v.slice(0, 10)}T12:00:00`);
  return isNaN(d.getTime())
    ? v
    : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
function avg(nums: number[]) {
  if (nums.length === 0) return "—";
  return (nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(1);
}

export default function VisitBriefPage() {
  const { prefs } = usePrefs();
  const meds = useStoredState<Med[]>("ct-tracker-meds", []);
  const taper = useStoredState<TaperDay[]>("ct-tracker-taper", []);
  const symptoms = useStoredState<SymptomEntry[]>("ct-tracker-symptoms", []);
  const seizures = useStoredState<SeizureEntry[]>("ct-tracker-seizures", []);
  const checkpoints = useStoredState<Checkpoint[]>("ct-journey-checkpoints", []);
  const protocol = useStoredState<ProtocolConfig | null>("ct-tracker-protocol", null);
  const questions = useStoredState<Record<string, boolean>>("ct-my-questions", {});
  const lastComparison = useStoredState<SavedComparison | null>(
    LAST_COMPARISON_KEY,
    null,
  );

  const guide = useMemo(
    () => guides.find((g) => g.id === prefs.tumorType) ?? null,
    [prefs.tumorType],
  );

  const brief = useMemo(() => {
    const since14 = daysAgoStr(14);
    const since30 = daysAgoStr(30);
    const recentSymptoms = symptoms.value
      .filter((s) => s.date >= since14)
      .sort((a, b) => (a.date < b.date ? 1 : -1));
    const recentSeizures = seizures.value
      .filter((s) => s.when.slice(0, 10) >= since30)
      .sort((a, b) => (a.when < b.when ? 1 : -1));
    const recentCheckpoints = [...checkpoints.value]
      .sort((a, b) => (a.date < b.date ? 1 : -1))
      .slice(0, 5);
    const taperDone = taper.value.filter((d) => d.taken).length;
    const myQuestions = Object.entries(questions.value)
      .filter(([, v]) => v)
      .map(([k]) => k.split("::")[1] ?? k);
    return {
      recentSymptoms,
      recentSeizures,
      recentCheckpoints,
      taperDone,
      myQuestions,
    };
  }, [symptoms.value, seizures.value, checkpoints.value, taper.value, questions.value]);

  const todayLabel = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <>
      <div className="no-print">
        <h1>Visit brief — one page for the appointment</h1>
        <p className="lede">
          You get one short meeting, and the questions have to be ready
          before it starts. This page assembles the brief from the records
          you already keep here — snapshot, medicines, where you are in
          the protocol, the last two weeks, your milestones, and the
          questions you checked off — onto one page to print and carry in.
        </p>
        <p className="notice">
          <strong>Assembled on this device, from your own entries.</strong>{" "}
          Nothing is fetched or sent. If a section is empty, the brief says
          so — fill it at the source (Tracker, My Page, Journey) and this
          page updates itself.
        </p>
        <p>
          <button className="btn" onClick={() => window.print()}>
            Print the brief
          </button>
        </p>
      </div>

      <article className="card">
        <h2 style={{ marginTop: 0 }}>Visit brief — {todayLabel}</h2>

        <h3>Snapshot</h3>
        {guide ? (
          <p>
            <strong>{guide.name}</strong>
            {prefs.grade ? ` · Grade ${prefs.grade}` : ""} — {guide.gradeNote}
          </p>
        ) : (
          <p>
            No tumor type set yet. Set yours on the{" "}
            <Link href="/saved">Saved page</Link> or pick it on{" "}
            <Link href="/my-page">My Page</Link> and the brief will carry it.
          </p>
        )}
        {protocol.value ? (
          <p>
            <strong>Where we are:</strong>{" "}
            {protocolStatus(protocol.value, todayStr()).headline} (
            {PROTOCOL_LABELS[protocol.value.kind]}).
          </p>
        ) : (
          <p>
            No treatment pattern set. The{" "}
            <Link href="/tracker#protocol">Tracker</Link> can count the
            protocol — day, cycle, fraction — once you set a start date.
          </p>
        )}

        <h3>Medicines today</h3>
        {meds.value.length > 0 ? (
          <ul>
            {meds.value.map((m) => (
              <li key={m.id}>
                {m.name}
                {m.dose ? ` — ${m.dose}` : ""}
                {m.schedule ? `, ${m.schedule}` : ""}
                {m.purpose ? ` (${m.purpose})` : ""}
              </li>
            ))}
          </ul>
        ) : (
          <p>No medicines listed yet — add them in the Tracker.</p>
        )}
        {taper.value.length > 0 && (
          <p>
            Steroid taper: {brief.taperDone} of {taper.value.length} days
            checked off.
          </p>
        )}

        <h3>The last two weeks</h3>
        {brief.recentSymptoms.length > 0 ? (
          <>
            <p>
              Symptom diary: {brief.recentSymptoms.length} entries in 14
              days. Averages (1–5): headache{" "}
              {avg(brief.recentSymptoms.map((s) => s.headache))}, sleep{" "}
              {avg(brief.recentSymptoms.map((s) => s.sleep))}, appetite{" "}
              {avg(brief.recentSymptoms.map((s) => s.appetite))}, mood{" "}
              {avg(brief.recentSymptoms.map((s) => s.mood))}, energy{" "}
              {avg(brief.recentSymptoms.map((s) => s.energy))}.
            </p>
            <ul>
              {brief.recentSymptoms.slice(0, 5).map((s) => (
                <li key={s.id}>
                  {fmtDate(s.date)} — headache {s.headache}/5, sleep {s.sleep}
                  /5, appetite {s.appetite}/5, mood {s.mood}/5, energy{" "}
                  {s.energy}/5{s.note ? ` — ${s.note}` : ""}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p>No symptom diary entries in the last 14 days.</p>
        )}
        <p>
          Seizures in the last 30 days: {brief.recentSeizures.length}
          {brief.recentSeizures.length > 0 &&
            ` — most recent ${fmtDate(brief.recentSeizures[0].when)}${
              brief.recentSeizures[0].duration
                ? `, lasted ${brief.recentSeizures[0].duration}`
                : ""
            }`}
          .
        </p>

        <h3>Latest scan comparison</h3>
        {lastComparison.value ? (
          <>
            <p>
              <strong>
                {lastComparison.value.olderLabel} →{" "}
                {lastComparison.value.newerLabel}
              </strong>
              : {lastComparison.value.comparison.verdict}
            </p>
            <p>
              {lastComparison.value.comparison.newFindings.length} new ·{" "}
              {lastComparison.value.comparison.changed.length} changed ·{" "}
              {lastComparison.value.comparison.gone.length} gone ·{" "}
              {lastComparison.value.comparison.same.length} the same
            </p>
            {lastComparison.value.comparison.changed.length > 0 && (
              <ul>
                {lastComparison.value.comparison.changed.map((c) => (
                  <li key={c.finding}>
                    {c.finding}: {c.from} → {c.to}
                  </li>
                ))}
              </ul>
            )}
            {lastComparison.value.comparison.newFindings.length > 0 && (
              <ul>
                {lastComparison.value.comparison.newFindings.map((f) => (
                  <li key={f}>New: {f}</li>
                ))}
              </ul>
            )}
            <p className="small">
              Compared {fmtDate(lastComparison.value.savedAt.slice(0, 10))}{" "}
              with <Link href="/scan-changes">Scan Changes</Link> — the full
              comparison, including what stayed the same, lives there.
            </p>
          </>
        ) : (
          <p>
            No scan comparison saved yet.{" "}
            <Link href="/scan-changes">Scan Changes</Link> sorts two reports
            into new, changed, gone, and same — the latest comparison
            prints here.
          </p>
        )}

        <h3>Recent milestones</h3>
        {brief.recentCheckpoints.length > 0 ? (
          <ul>
            {brief.recentCheckpoints.map((c) => (
              <li key={c.id}>
                {fmtDate(c.date)} — {c.label}
                {c.note ? ` (${c.note})` : ""}
              </li>
            ))}
          </ul>
        ) : (
          <p>
            No checkpoints yet — the Journey page keeps the family's
            timeline.
          </p>
        )}

        <h3>Questions we're bringing</h3>
        {brief.myQuestions.length > 0 ? (
          <ul>
            {brief.myQuestions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        ) : guide ? (
          <>
            <p>
              None checked off yet — here are the starter questions for{" "}
              {guide.selector}. Check off your own on{" "}
              <Link href="/my-page">My Page</Link> and they print here
              instead.
            </p>
            <ul>
              {guide.questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </>
        ) : (
          <p>
            None checked off yet — build your list from the question bank
            on <Link href="/my-page">My Page</Link>.
          </p>
        )}

        <h3>Notes from the visit</h3>
        <p className="small">
          ______________________________________________________________________
          <br />
          ______________________________________________________________________
          <br />
          ______________________________________________________________________
        </p>
        <p className="small">
          Prepared with Brain Cancer Navigator from records kept on the
          family's own device. General information — the care team's word
          wins.
        </p>
      </article>
    </>
  );
}
