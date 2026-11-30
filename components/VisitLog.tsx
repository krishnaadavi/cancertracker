"use client";

import { useState } from "react";
import { useStoredState } from "@/lib/local";

interface Visit {
  id: string;
  date: string;
  who: string;
  said: string;
  tried: string;
}

// The visit log: the bounce, written down. One row per appointment —
// date, who you saw, what they said it was, what was prescribed or tried.
// Brought to the visit where you ask for the scan, this single page is
// the pattern, undeniable. Device-local like everything else here; it
// joins the sign-in sync set (ct-visit-log) so it follows the person.
export function VisitLog() {
  const { value: visits, save } = useStoredState<Visit[]>("ct-visit-log", []);
  const [date, setDate] = useState("");
  const [who, setWho] = useState("");
  const [said, setSaid] = useState("");
  const [tried, setTried] = useState("");
  const [copied, setCopied] = useState(false);

  const sorted = [...visits].sort((a, b) => a.date.localeCompare(b.date));

  function add() {
    if (!date || !who.trim()) return;
    save([
      ...visits,
      {
        id: `${Date.now()}`,
        date,
        who: who.trim(),
        said: said.trim(),
        tried: tried.trim(),
      },
    ]);
    setWho("");
    setSaid("");
    setTried("");
  }

  function copyAll() {
    const lines = sorted.map(
      (v) =>
        `${v.date} — ${v.who}${v.said ? ` — said: ${v.said}` : ""}${v.tried ? ` — tried: ${v.tried}` : ""}`,
    );
    navigator.clipboard
      ?.writeText(`Our visits so far:\n${lines.join("\n")}`)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      })
      .catch(() => {});
  }

  return (
    <div>
      <div className="checklist">
        <label>
          Date
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label>
          Who you saw
          <input
            type="text"
            value={who}
            onChange={(e) => setWho(e.target.value)}
            placeholder="Primary care, ENT, urgent care…"
          />
        </label>
        <label>
          What they said it was
          <input
            type="text"
            value={said}
            onChange={(e) => setSaid(e.target.value)}
            placeholder="Allergies, inner ear, stress…"
          />
        </label>
        <label>
          What was prescribed or tried
          <input
            type="text"
            value={tried}
            onChange={(e) => setTried(e.target.value)}
            placeholder="Allergy spray, meclizine, wait two weeks…"
          />
        </label>
        <button type="button" className="btn" onClick={add}>
          Add visit
        </button>
      </div>

      {sorted.length === 0 ? (
        <p className="small">No visits logged yet.</p>
      ) : (
        <>
          <ul className="tl">
            {sorted.map((v) => (
              <li key={v.id}>
                <strong>
                  {new Date(`${v.date}T12:00:00`).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </strong>{" "}
                — {v.who}
                {v.said && <> — said: {v.said}</>}
                {v.tried && <> — tried: {v.tried}</>}
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => save(visits.filter((x) => x.id !== v.id))}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="btn" onClick={copyAll}>
            {copied ? "Copied ✓" : "Copy the visit list — bring it to the appointment"}
          </button>
        </>
      )}
    </div>
  );
}
