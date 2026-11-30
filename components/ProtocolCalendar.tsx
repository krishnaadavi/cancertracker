"use client";

import { useState } from "react";
import { useStoredState } from "@/lib/local";
import {
  PROTOCOL_LABELS,
  fmtDay,
  protocolStatus,
  type ProtocolConfig,
  type ProtocolKind,
} from "@/lib/protocol";

// Where am I in the protocol? One saved pattern (start date + kind),
// counted forward with the standard math: 42 days of chemoradiation,
// 28-day TMZ cycles (5 on / 23 off), weekday radiation fractions.
// Stored on-device like every other Tracker tool; syncs on sign-in.

const KEY = "ct-tracker-protocol";

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export default function ProtocolCalendar() {
  const stored = useStoredState<ProtocolConfig | null>(KEY, null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<ProtocolConfig>({
    kind: "concurrent",
    start: todayStr(),
    cycles: 6,
    fractions: 30,
  });

  const cfg = stored.value;
  const showForm = editing || !cfg;

  return (
    <>
      <h2 id="protocol">Where you are in treatment</h2>
      <p>
        Treatment runs on a pattern nobody explains out loud: the
        six-week course is 42 counted days, TMZ cycles are 28 days with
        the pill only on days 1–5, radiation lands on weekdays. Set your
        start date once and this counts where you are — day, cycle,
        fraction — so "how far along are we?" always has an answer.
      </p>
      <div className="card">
        {cfg && !showForm && (
          <>
            <p className="small">{PROTOCOL_LABELS[cfg.kind]}</p>
            {(() => {
              const s = protocolStatus(cfg, todayStr());
              return (
                <>
                  <h3 style={{ marginTop: "0.2rem" }}>{s.headline}</h3>
                  <div
                    aria-hidden
                    style={{
                      height: "0.55rem",
                      background: "var(--line)",
                      borderRadius: "999px",
                      overflow: "hidden",
                      margin: "0.5rem 0 0.7rem",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${Math.round(s.progress * 100)}%`,
                        background: "var(--green-700, #2e6b4f)",
                      }}
                    />
                  </div>
                  <ul>
                    {s.lines.map((l) => (
                      <li key={l.slice(0, 40)}>{l}</li>
                    ))}
                  </ul>
                </>
              );
            })()}
            <p className="small">Started {fmtDay(cfg.start)}.</p>
            <button
              className="btn secondary small"
              onClick={() => {
                setForm(cfg);
                setEditing(true);
              }}
            >
              Change the pattern
            </button>{" "}
            <button
              className="btn secondary small"
              onClick={() => stored.save(null)}
            >
              Clear
            </button>
          </>
        )}

        {showForm && (
          <>
            <h3 style={{ marginTop: "0.2rem" }}>
              {cfg ? "Change the pattern" : "Set your pattern"}
            </h3>
            <label htmlFor="pc-kind">Which pattern is running?</label>
            <select
              id="pc-kind"
              value={form.kind}
              onChange={(e) =>
                setForm({ ...form, kind: e.target.value as ProtocolKind })
              }
            >
              {(Object.keys(PROTOCOL_LABELS) as ProtocolKind[]).map((k) => (
                <option key={k} value={k}>
                  {PROTOCOL_LABELS[k]}
                </option>
              ))}
            </select>
            <label htmlFor="pc-start">
              {form.kind === "adjuvant"
                ? "Cycle 1, day 1 — the first TMZ day"
                : "Day 1 — the first treatment day"}
            </label>
            <input
              id="pc-start"
              type="date"
              value={form.start}
              onChange={(e) => setForm({ ...form, start: e.target.value })}
            />
            {form.kind === "adjuvant" && (
              <>
                <label htmlFor="pc-cycles">Cycles planned</label>
                <input
                  id="pc-cycles"
                  type="number"
                  min={1}
                  max={24}
                  value={form.cycles}
                  onChange={(e) =>
                    setForm({ ...form, cycles: Number(e.target.value) || 6 })
                  }
                />
              </>
            )}
            {form.kind === "radiation" && (
              <>
                <label htmlFor="pc-fractions">Fractions planned</label>
                <input
                  id="pc-fractions"
                  type="number"
                  min={1}
                  max={45}
                  value={form.fractions}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      fractions: Number(e.target.value) || 30,
                    })
                  }
                />
              </>
            )}
            <p>
              <button
                className="btn"
                disabled={!form.start}
                onClick={() => {
                  stored.save(form);
                  setEditing(false);
                }}
              >
                Start counting
              </button>
              {cfg && (
                <>
                  {" "}
                  <button
                    className="btn secondary"
                    onClick={() => setEditing(false)}
                  >
                    Cancel
                  </button>
                </>
              )}
            </p>
          </>
        )}
        <p className="small">
          This counts the standard pattern. Real schedules move — a
          holiday, a machine maintenance day, a low blood count — and the
          care team's calendar always wins. If your count and theirs
          disagree, theirs is right; adjust the start date here to match.
        </p>
      </div>
    </>
  );
}
