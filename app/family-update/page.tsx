"use client";

import { useMemo, useState } from "react";

const GROUPS: { name: string; events: { id: string; label: string; sentence: string }[] }[] = [
  {
    name: "Monitoring & tests",
    events: [
      { id: "eeg", label: "EEG started", sentence: "EEG monitoring has started, so the team can watch the brain's electrical activity." },
      { id: "mri", label: "MRI done", sentence: "An MRI was done today." },
      { id: "ct", label: "CT done", sentence: "A CT scan was done today." },
      { id: "blood", label: "Blood tests drawn", sentence: "Blood tests were drawn today." },
    ],
  },
  {
    name: "Medicines",
    events: [
      { id: "seizure-med", label: "Anti-seizure medicine started or dose changed", sentence: "The anti-seizure medicine was started / the dose was changed." },
      { id: "steroids", label: "Steroids started or taper changed", sentence: "Steroids were started / the taper was changed." },
      { id: "iv", label: "IV fluids / saline started", sentence: "IV fluids were started." },
    ],
  },
  {
    name: "Procedures & events",
    events: [
      { id: "surgery", label: "Surgery done", sentence: "Surgery is done." },
      { id: "drain-placed", label: "Drain placed", sentence: "A drain was placed to help control fluid and pressure." },
      { id: "drain-clamped", label: "Drain clamped", sentence: "The drain was clamped for a trial period, and the team is watching closely." },
      { id: "drain-removed", label: "Drain removed", sentence: "The drain was removed." },
      { id: "seizure", label: "A seizure happened", sentence: "There was a seizure today. The team is aware and adjusting the plan." },
      { id: "fever", label: "Fever", sentence: "There has been a fever, and the team is checking for the cause." },
    ],
  },
  {
    name: "How they are",
    events: [
      { id: "resting", label: "Resting", sentence: "Resting comfortably." },
      { id: "awake", label: "Awake and talking", sentence: "Awake and talking today." },
      { id: "eating", label: "Eating", sentence: "Eating and drinking." },
      { id: "room", label: "Moved to a regular room", sentence: "Moved out of intensive care to a regular room." },
      { id: "icu", label: "Moved to ICU", sentence: "Moved to the ICU for closer monitoring." },
    ],
  },
  {
    name: "What is next",
    events: [
      { id: "wait-scan", label: "Waiting on scan results", sentence: "We are waiting on scan results." },
      { id: "wait-path", label: "Waiting on pathology", sentence: "We are waiting on the pathology results — they take a few days and the whole plan is built on them." },
      { id: "rounds", label: "Team rounds in the morning", sentence: "The full team rounds in the morning and we will know more then." },
      { id: "discharge", label: "Possible discharge discussion", sentence: "Discharge is being discussed — no date yet." },
    ],
  },
];

const QUESTIONS = [
  { id: "q1", label: "How are they doing today?" },
  { id: "q2", label: "What did the doctors say?" },
  { id: "q3", label: "What happens next?" },
] as const;

export default function FamilyUpdatePage() {
  const [picked, setPicked] = useState<Record<string, boolean>>({});
  const [details, setDetails] = useState<Record<string, string>>({});
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => {
    const today = new Date().toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
    const lines: string[] = [`Update — ${today}`, ""];
    const sentences: string[] = [];
    for (const g of GROUPS) {
      for (const ev of g.events) {
        if (picked[ev.id]) {
          const d = (details[ev.id] ?? "").trim();
          sentences.push(d ? `${ev.sentence} ${d}` : ev.sentence);
        }
      }
    }
    if (sentences.length > 0) {
      lines.push(sentences.join(" "));
      lines.push("");
    }
    for (const q of QUESTIONS) {
      const a = (answers[q.id] ?? "").trim();
      if (a) {
        lines.push(`${q.label}`);
        lines.push(a);
        lines.push("");
      }
    }
    return lines.join("\n").trim();
  }, [picked, details, answers]);

  const hasContent =
    Object.values(picked).some(Boolean) ||
    Object.values(answers).some((a) => a.trim());

  return (
    <div>
      <h1>Family Update — one clean message for the group chat</h1>
      <p className="lede">
        Families spend their days answering the same questions. Tap what
        happened today, add a detail in your own words where you want, and
        copy the finished update into the family chat. Nothing here is
        written by AI, and nothing is stored — it is your words, organized.
      </p>

      {GROUPS.map((g) => (
        <section key={g.name}>
          <h2>{g.name}</h2>
          <div className="chips">
            {g.events.map((ev) => (
              <button
                key={ev.id}
                className={picked[ev.id] ? "chip on" : "chip"}
                onClick={() =>
                  setPicked((p) => ({ ...p, [ev.id]: !p[ev.id] }))
                }
              >
                {ev.label}
              </button>
            ))}
          </div>
          {g.events
            .filter((ev) => picked[ev.id])
            .map((ev) => (
              <div key={ev.id}>
                <label htmlFor={`d-${ev.id}`}>
                  {ev.label} — a detail in your words (optional)
                </label>
                <input
                  id={`d-${ev.id}`}
                  type="text"
                  value={details[ev.id] ?? ""}
                  onChange={(e) =>
                    setDetails((d) => ({ ...d, [ev.id]: e.target.value }))
                  }
                  placeholder="e.g. started this morning, going well so far"
                />
              </div>
            ))}
        </section>
      ))}

      <h2>The questions everyone asks</h2>
      {QUESTIONS.map((q) => (
        <div key={q.id}>
          <label htmlFor={q.id}>{q.label}</label>
          <input
            id={q.id}
            type="text"
            value={answers[q.id] ?? ""}
            onChange={(e) =>
              setAnswers((a) => ({ ...a, [q.id]: e.target.value }))
            }
          />
        </div>
      ))}

      <h2>Your update</h2>
      {hasContent ? (
        <>
          <div className="output-box">{output}</div>
          <p>
            <button
              className="btn"
              onClick={() => {
                navigator.clipboard?.writeText(output);
                setCopied(true);
              }}
            >
              {copied ? "Copied — paste it into the chat" : "Copy the update"}
            </button>
          </p>
        </>
      ) : (
        <p className="notice">
          Tap a few of today's events above and your update composes itself
          here, ready to copy.
        </p>
      )}
    </div>
  );
}
