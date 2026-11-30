"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useStoredState } from "@/lib/local";
import {
  CHECKPOINT_PRESETS,
  LONG_ROAD,
  MOVE_FOLLOWUPS,
  MOVE_OPTIONS,
  TISSUE_OPTIONS,
  type Checkpoint,
  type JBubble,
  type MoveChoice,
  type TissueChoice,
} from "@/lib/journey";

interface PathState {
  tissue: TissueChoice | "";
  move: MoveChoice | "";
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function fmtDate(d: string): string {
  const dt = new Date(`${d}T12:00:00`);
  return dt.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function Bubble({
  b,
  state,
}: {
  b: JBubble;
  state: "done" | "open" | "locked";
}) {
  return (
    <div className={`jbubble j-${state}`}>
      <strong>{b.title}</strong>
      <p>{b.text}</p>
      {b.href && state !== "locked" && (
        <Link href={b.href}>{b.linkLabel ?? "Open"} →</Link>
      )}
      {state === "locked" && <span className="j-lock">Unlocks above ↑</span>}
    </div>
  );
}

export default function JourneyPage() {
  const { value: path, save: setPath } = useStoredState<PathState>(
    "ct-journey-path",
    { tissue: "", move: "" }
  );
  const { value: points, save: setPoints } = useStoredState<Checkpoint[]>(
    "ct-journey-checkpoints",
    []
  );
  const [label, setLabel] = useState("");
  const [date, setDate] = useState(today());
  const [note, setNote] = useState("");
  const [rounds, setRounds] = useState("");
  const [copied, setCopied] = useState(false);

  const sorted = useMemo(
    () =>
      [...points].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)),
    [points]
  );

  function addPoint(kind: "checkpoint" | "rounds-note") {
    const text = kind === "rounds-note" ? rounds.trim() : note.trim();
    const lbl =
      kind === "rounds-note"
        ? "Rounds note"
        : label.trim() || "Checkpoint";
    if (kind === "checkpoint" && !label.trim() && !text) return;
    if (kind === "rounds-note" && !text) return;
    const time =
      kind === "rounds-note"
        ? new Date().toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
          })
        : "";
    const cp: Checkpoint = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      label: lbl,
      date: kind === "rounds-note" ? today() : date || today(),
      note: time ? `${time} — ${text}` : text,
      kind,
    };
    setPoints((prev) => [...prev, cp]);
    setLabel("");
    setNote("");
    setRounds("");
  }

  function copySummary() {
    const lines = sorted.map(
      (p) => `• ${fmtDate(p.date)} — ${p.label}${p.note ? `: ${p.note}` : ""}`
    );
    const text = `Our journey so far:\n${lines.join("\n")}`;
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const tissueDone = path.tissue !== "";
  const moveDone = path.move !== "";

  return (
    <div>
      <h1>The journey — the whole road, in boxes</h1>
      <p className="lede">
        A brain tumor is not one decision; it is a road — scan, tissue, a
        name, a first move, then the long stretch of treatment and scans.
        This page draws that road the way families actually live it: choose
        what happened at each gate, and the boxes that come with that choice
        un-gray. Below the map, keep your own family&apos;s checkpoints —
        because three weeks in, nobody remembers which day the biopsy was.
      </p>
      <p className="small">
        Everything on this page works without an account, stored in this
        browser. Sign in (top right) and the same road is saved to your
        account — there on any device you use, which matters on a road
        this long.
      </p>

      <h2>The roadmap</h2>

      <p className="j-stage">1 · Discovery</p>
      <div className="jrow">
        <Bubble
          state="done"
          b={{
            title: "Before the scan — symptoms that won't quit",
            text: "Weeks of headaches or dizziness, bounced from ears to allergies. The signs in plain words, and the exact sentence that gets the MRI ordered.",
            href: "/early-signs",
            linkLabel: "Early signs — when to push",
          }}
        />
        <Bubble
          state="done"
          b={{
            title: "A scan found something",
            text: "An MRI shows a mass or lesion. Imaging suggests; it cannot name. The report is the first document to decode.",
            href: "/plain-words#report-decoder",
            linkLabel: "Decode the MRI report",
          }}
        />
        <Bubble
          state="done"
          b={{
            title: "See the scan, plainly",
            text: "One slice, explained as orientation — what you're looking at, never a diagnosis.",
            href: "/plain-pictures",
            linkLabel: "Plain Pictures",
          }}
        />
      </div>

      <p className="j-stage">2 · Getting the tissue answer — tap what happened</p>
      <div className="jrow">
        {TISSUE_OPTIONS.map((o) => (
          <button
            key={o.id}
            type="button"
            className={`jbubble j-choice${path.tissue === o.id ? " on" : ""}`}
            onClick={() => setPath((p) => ({ ...p, tissue: o.id }))}
          >
            <strong>{o.title}</strong>
            <p>{o.text}</p>
          </button>
        ))}
      </div>

      <p className="j-stage">3 · The name</p>
      <div className="jrow">
        <Bubble
          state={!tissueDone ? "locked" : path.tissue === "waiting" ? "locked" : "open"}
          b={{
            title: "The tumor gets its name",
            text:
              path.tissue === "waiting"
                ? "Names come from tissue. While there's no tissue plan, this box waits — the questions to push on are in the diagnosis path."
                : "Type and grade come from the tissue — and they set every path after this one.",
            href:
              path.tissue === "waiting" ? "/node/dx-spine" : "/node/dx-biopsy-done",
            linkLabel:
              path.tissue === "waiting"
                ? "The diagnosis path"
                : "After the biopsy",
          }}
        />
        <Bubble
          state={tissueDone && path.tissue !== "waiting" ? "open" : "locked"}
          b={{
            title: "Your one-page brief",
            text: "Your tumor type and grade on one page, with questions for the next appointment.",
            href: "/my-page",
            linkLabel: "My Page",
          }}
        />
        <Bubble
          state={tissueDone && path.tissue !== "waiting" ? "open" : "locked"}
          b={{
            title: "Markers: IDH, MGMT, and deeper",
            text: "Core markers name it. Deeper profiling (NGS) can change the plan — ask before it locks.",
            href: "/genes",
            linkLabel: "Genes & targeted options",
          }}
        />
      </div>

      <p className="j-stage">4 · The first treatment move — tap the plan</p>
      <div className="jrow">
        {MOVE_OPTIONS.map((o) => (
          <button
            key={o.id}
            type="button"
            disabled={!tissueDone}
            className={`jbubble j-choice${path.move === o.id ? " on" : ""}${!tissueDone ? " j-lockedbtn" : ""}`}
            onClick={() => setPath((p) => ({ ...p, move: o.id }))}
          >
            <strong>{o.title}</strong>
            <p>{o.text}</p>
            {!tissueDone && <span className="j-lock">Unlocks above ↑</span>}
          </button>
        ))}
      </div>

      <p className="j-stage">5 · What comes with that move</p>
      <div className="jrow">
        {moveDone ? (
          MOVE_FOLLOWUPS[path.move as MoveChoice].map((b) => (
            <Bubble key={b.title} b={b} state="open" />
          ))
        ) : (
          <>
            <Bubble
              state="locked"
              b={{
                title: "This branch is still gray",
                text: "Choose the first move above and this row becomes that move's boxes — ward days after surgery, the fluid watch after LITT, Radiation Plan Ready on the radiation path.",
              }}
            />
          </>
        )}
      </div>

      <p className="j-stage">6 · The long road</p>
      <div className="jrow">
        {LONG_ROAD.map((b) => (
          <Bubble key={b.title} b={b} state={moveDone ? "open" : "locked"} />
        ))}
      </div>

      <h2>Your family&apos;s checkpoints</h2>
      <p>
        The dates your family will keep asking each other for — the biopsy,
        the move out of ICU, the day he came home. Add them once, here, and
        they stay in order. Rounds notes are for the ninety seconds when the
        surgeon is standing in the doorway: type fast, timestamp is automatic.
      </p>

      <div className="card">
        <div className="chips">
          {CHECKPOINT_PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              className={`chip${label === p ? " on" : ""}`}
              onClick={() => setLabel(p)}
            >
              {p}
            </button>
          ))}
        </div>
        <label htmlFor="j-label">Checkpoint</label>
        <input
          id="j-label"
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="Or type your own — e.g. Moved: ICU → recovery room"
        />
        <label htmlFor="j-date">Date</label>
        <input
          id="j-date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <label htmlFor="j-note">Note (optional)</label>
        <input
          id="j-note"
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Anything worth remembering about this day"
        />
        <button className="btn" type="button" onClick={() => addPoint("checkpoint")}>
          Add checkpoint
        </button>
      </div>

      <div className="card">
        <label htmlFor="j-rounds">Rounds note — right now</label>
        <textarea
          id="j-rounds"
          value={rounds}
          onChange={(e) => setRounds(e.target.value)}
          placeholder="What the surgeon just said, in their words if you can…"
          rows={3}
        />
        <button
          className="btn secondary"
          type="button"
          onClick={() => addPoint("rounds-note")}
        >
          Save rounds note with time
        </button>
      </div>

      {sorted.length > 0 && (
        <>
          <div className="tl">
            {sorted.map((p) => (
              <div className="tl-item" key={p.id}>
                <span className="tl-dot" aria-hidden="true" />
                <div className="tl-body">
                  <p className="tl-date">{fmtDate(p.date)}</p>
                  <strong>{p.label}</strong>
                  {p.note && <p>{p.note}</p>}
                  <button
                    type="button"
                    className="tl-del"
                    onClick={() =>
                      setPoints((prev) => prev.filter((x) => x.id !== p.id))
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button className="btn secondary" type="button" onClick={copySummary}>
            {copied ? "Copied ✓ — paste it anywhere" : "Copy the journey for the family chat"}
          </button>
        </>
      )}
      {sorted.length === 0 && (
        <p className="notice">
          No checkpoints yet. The first one is usually the scan — add it
          above, and the road starts keeping its own memory.
        </p>
      )}
    </div>
  );
}
