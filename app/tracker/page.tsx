"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useStoredState } from "@/lib/local";
import ProtocolCalendar from "@/components/ProtocolCalendar";
import { DataBackup } from "@/components/DataBackup";

// Tracker tools — device-local only. Entries live in this browser's
// localStorage (keys below); nothing is sent to a server, ever.

interface SeizureEntry {
  id: string;
  when: string; // datetime-local value
  duration: string;
  what: string;
  trigger: string;
  rescueMed: string; // "", "yes", "no"
  recovery: string;
}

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
  date: string; // yyyy-mm-dd
  dose: string;
  taken: boolean;
}

interface SymptomEntry {
  id: string;
  date: string;
  headache: number; // 1 none – 5 worst
  sleep: number; // 1 very poor – 5 great
  appetite: number; // 1 none – 5 normal
  mood: number; // 1 very low – 5 steady
  energy: number; // 1 exhausted – 5 normal
  note: string;
}

function uid() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function today() {
  return new Date().toISOString().slice(0, 10);
}
function nowLocal() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
}
function fmtWhen(v: string) {
  const d = new Date(v);
  return isNaN(d.getTime()) ? v : d.toLocaleString("en-US");
}
function fmtDate(v: string) {
  const d = new Date(`${v}T12:00:00`);
  return isNaN(d.getTime())
    ? v
    : d.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      });
}

function CopyButton({
  text,
  label,
  copiedKey,
  myKey,
  onCopy,
}: {
  text: string;
  label: string;
  copiedKey: string;
  myKey: string;
  onCopy: (k: string) => void;
}) {
  return (
    <button
      className="btn secondary small"
      onClick={() => {
        navigator.clipboard?.writeText(text);
        onCopy(myKey);
      }}
    >
      {copiedKey === myKey ? "Copied ✓" : label}
    </button>
  );
}

export default function TrackerPage() {
  const seizures = useStoredState<SeizureEntry[]>("ct-tracker-seizures", []);
  const meds = useStoredState<Med[]>("ct-tracker-meds", []);
  const taper = useStoredState<TaperDay[]>("ct-tracker-taper", []);
  const symptoms = useStoredState<SymptomEntry[]>("ct-tracker-symptoms", []);
  const [copied, setCopied] = useState("");

  // ---- seizure form ----
  const [sz, setSz] = useState({
    when: nowLocal(),
    duration: "",
    what: "",
    trigger: "",
    rescueMed: "",
    recovery: "",
  });

  // ---- med form ----
  const emptyMed = { name: "", dose: "", schedule: "", purpose: "", notes: "" };
  const [med, setMed] = useState(emptyMed);
  const [editingMed, setEditingMed] = useState<string | null>(null);

  // ---- taper form ----
  const [tp, setTp] = useState({ date: today(), dose: "" });
  const [gen, setGen] = useState({ start: today(), days: "7", dose: "" });

  // ---- symptom form ----
  const [sy, setSy] = useState({
    date: today(),
    headache: 1,
    sleep: 3,
    appetite: 3,
    mood: 3,
    energy: 3,
    note: "",
  });

  const sortedSeizures = useMemo(
    () => [...seizures.value].sort((a, b) => (a.when < b.when ? 1 : -1)),
    [seizures.value]
  );
  const sortedTaper = useMemo(
    () => [...taper.value].sort((a, b) => (a.date < b.date ? -1 : 1)),
    [taper.value]
  );
  const sortedSymptoms = useMemo(
    () => [...symptoms.value].sort((a, b) => (a.date < b.date ? 1 : -1)),
    [symptoms.value]
  );
  const taperDone = taper.value.filter((d) => d.taken).length;
  const hasEntries =
    sortedSeizures.length > 0 ||
    meds.value.length > 0 ||
    taper.value.length > 0 ||
    sortedSymptoms.length > 0;

  // ---- summaries for the care team ----
  const seizureSummary = useMemo(() => {
    const lines = [
      `Seizure log — Brain Cancer Navigator (exported ${new Date().toLocaleDateString("en-US")})`,
      "",
    ];
    if (sortedSeizures.length === 0) lines.push("No seizures logged yet.");
    for (const s of sortedSeizures) {
      lines.push(`• ${fmtWhen(s.when)}${s.duration ? ` — lasted ${s.duration}` : ""}`);
      if (s.what) lines.push(`  What happened: ${s.what}`);
      if (s.trigger) lines.push(`  Possible trigger: ${s.trigger}`);
      if (s.rescueMed) lines.push(`  Rescue medicine given: ${s.rescueMed}`);
      if (s.recovery) lines.push(`  Recovery: ${s.recovery}`);
    }
    return lines.join("\n");
  }, [sortedSeizures]);

  const medSummary = useMemo(() => {
    const lines = [
      `Medication list — Brain Cancer Navigator (exported ${new Date().toLocaleDateString("en-US")})`,
      "",
    ];
    if (meds.value.length === 0) lines.push("No medicines listed yet.");
    for (const m of meds.value) {
      lines.push(
        `• ${m.name}${m.dose ? ` — ${m.dose}` : ""}${m.schedule ? `, ${m.schedule}` : ""}${m.purpose ? ` (${m.purpose})` : ""}`
      );
      if (m.notes) lines.push(`  Notes: ${m.notes}`);
    }
    if (taper.value.length > 0) {
      lines.push("", `Steroid taper plan (${taperDone} of ${taper.value.length} days checked off):`);
      for (const d of sortedTaper) {
        lines.push(`  ${d.taken ? "✓" : "○"} ${fmtDate(d.date)} — ${d.dose}`);
      }
    }
    return lines.join("\n");
  }, [meds.value, taper.value, sortedTaper, taperDone]);

  const symptomSummary = useMemo(() => {
    const lines = [
      `Symptom diary — Brain Cancer Navigator (exported ${new Date().toLocaleDateString("en-US")})`,
      "Scales: headache 1=none…5=worst · sleep/appetite/mood/energy 1=lowest…5=best/normal",
      "",
    ];
    if (sortedSymptoms.length === 0) lines.push("No diary entries yet.");
    for (const s of sortedSymptoms) {
      lines.push(
        `• ${fmtDate(s.date)} — headache ${s.headache}/5, sleep ${s.sleep}/5, appetite ${s.appetite}/5, mood ${s.mood}/5, energy ${s.energy}/5`
      );
      if (s.note) lines.push(`  Note: ${s.note}`);
    }
    return lines.join("\n");
  }, [sortedSymptoms]);

  const scaleSelect = (
    label: string,
    hint: string,
    value: number,
    set: (n: number) => void,
    id: string
  ) => (
    <div>
      <label htmlFor={id}>
        {label} <span className="small">({hint})</span>
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => set(Number(e.target.value))}
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <option key={n} value={n}>
            {n}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div>
      <h1>Tracker — the daily record, kept by you</h1>
      <p className="lede">
        The care team asks “how often are the seizures, how is the
        taper going, how has he actually been this week?” — and the family
        answers from memory, in a hallway, weeks later. These three simple
        logs turn that into a record: seizure log, medication list with a
        steroid taper checklist, and a 30-second daily symptom diary.
      </p>
      <p className="notice">
        <strong>Stored on this device.</strong> Everything on this page
        lives in this browser, on this phone or computer — nothing is
        uploaded unless you choose to sign in, which saves a copy to your
        account so it follows you across devices. Signing in is never
        required. Because the record lives here, clearing your browser
        data erases it —{" "}
        {hasEntries ? (
          <>
            use the copy-summary buttons under your logs below, print this
            page, or <a href="#backup">download a backup file</a> to keep a
            copy.
          </>
        ) : (
          <>
            once you add entries, each log gives you a button to copy a
            summary for your care team — and you can print this page or{" "}
            <a href="#backup">download a backup file</a> at the bottom any
            time.
          </>
        )}{" "}
        These tools <em>record</em> — they do not give medical advice.
      </p>

      {/* ============ PROTOCOL CALENDAR ============ */}
      <ProtocolCalendar />

      {/* ============ SEIZURE LOG ============ */}
      <h2 id="seizures">Seizure log</h2>
      <p>
        What neurologists actually want to know: when it happened, how long
        it lasted, what it looked like, and how recovery went. Log it while
        it is fresh. Seizure first aid and when to call are on{" "}
        <Link href="/life-at-home">Life at Home</Link> and{" "}
        <Link href="/red-flags">Red Flags</Link>.
      </p>
      <div className="card">
        <h3>Add a seizure</h3>
        <label htmlFor="sz-when">Date &amp; time</label>
        <input
          id="sz-when"
          type="datetime-local"
          value={sz.when}
          onChange={(e) => setSz({ ...sz, when: e.target.value })}
        />
        <label htmlFor="sz-dur">How long did it last?</label>
        <input
          id="sz-dur"
          type="text"
          placeholder="e.g. about 90 seconds"
          value={sz.duration}
          onChange={(e) => setSz({ ...sz, duration: e.target.value })}
        />
        <label htmlFor="sz-what">What happened?</label>
        <textarea
          id="sz-what"
          rows={3}
          placeholder="e.g. right arm shaking, unresponsive, eyes turned left"
          value={sz.what}
          onChange={(e) => setSz({ ...sz, what: e.target.value })}
        />
        <label htmlFor="sz-trig">Possible trigger (optional)</label>
        <input
          id="sz-trig"
          type="text"
          placeholder="e.g. missed morning dose, poor sleep, fever"
          value={sz.trigger}
          onChange={(e) => setSz({ ...sz, trigger: e.target.value })}
        />
        <label htmlFor="sz-rescue">Rescue medicine given?</label>
        <select
          id="sz-rescue"
          value={sz.rescueMed}
          onChange={(e) => setSz({ ...sz, rescueMed: e.target.value })}
        >
          <option value="">—</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
          <option value="none prescribed">None prescribed</option>
        </select>
        <label htmlFor="sz-rec">Recovery notes (optional)</label>
        <input
          id="sz-rec"
          type="text"
          placeholder="e.g. slept 2 hours, then back to baseline"
          value={sz.recovery}
          onChange={(e) => setSz({ ...sz, recovery: e.target.value })}
        />
        <button
          className="btn"
          onClick={() => {
            if (!sz.when) return;
            seizures.save((prev) => [...prev, { id: uid(), ...sz }]);
            setSz({
              when: nowLocal(),
              duration: "",
              what: "",
              trigger: "",
              rescueMed: "",
              recovery: "",
            });
          }}
        >
          Add to log
        </button>
      </div>

      {sortedSeizures.length > 0 ? (
        <div className="card">
          <h3>
            Logged seizures ({sortedSeizures.length})
          </h3>
          {sortedSeizures.map((s) => (
            <div className="entry-row" key={s.id}>
              <div>
                <strong>{fmtWhen(s.when)}</strong>
                {s.duration ? ` — ${s.duration}` : ""}
                {s.what && (
                  <>
                    <br />
                    {s.what}
                  </>
                )}
                {s.trigger && (
                  <>
                    <br />
                    <span className="small">Trigger: {s.trigger}</span>
                  </>
                )}
                {s.rescueMed && (
                  <>
                    <br />
                    <span className="small">Rescue med: {s.rescueMed}</span>
                  </>
                )}
                {s.recovery && (
                  <>
                    <br />
                    <span className="small">Recovery: {s.recovery}</span>
                  </>
                )}
              </div>
              <button
                className="link-btn"
                onClick={() =>
                  seizures.save((prev) => prev.filter((x) => x.id !== s.id))
                }
              >
                Delete
              </button>
            </div>
          ))}
          <p>
            <CopyButton
              text={seizureSummary}
              label="Copy seizure log for your care team"
              copiedKey={copied}
              myKey="seizures"
              onCopy={setCopied}
            />
          </p>
        </div>
      ) : (
        <p className="notice">No seizures logged yet — and here&apos;s hoping it stays that way.</p>
      )}

      {/* ============ MEDICATIONS + TAPER ============ */}
      <h2 id="medicines">Medicines &amp; steroid taper</h2>
      <p>
        One current list — the thing every new doctor, ER, and second-opinion
        center asks for first — plus a day-by-day checklist for a steroid
        taper, the schedule families most often lose track of.
      </p>
      <p className="notice">
        <strong>Standing caution:</strong> never stop steroids (like
        dexamethasone) or anti-seizure medicines suddenly, and never change a
        dose on your own — tapers are prescribed step by step because
        stopping fast can cause real harm, including seizures and steroid
        withdrawal. This tool records the plan your care team gave you; it
        does not advise doses. If a day was missed or doubled, tell the team
        — don&apos;t quietly adjust the next day.
      </p>

      <div className="card">
        <h3>{editingMed ? "Edit medicine" : "Add a medicine"}</h3>
        <label htmlFor="med-name">Medicine name</label>
        <input
          id="med-name"
          type="text"
          placeholder="e.g. Levetiracetam (Keppra)"
          value={med.name}
          onChange={(e) => setMed({ ...med, name: e.target.value })}
        />
        <label htmlFor="med-dose">Dose</label>
        <input
          id="med-dose"
          type="text"
          placeholder="e.g. 500 mg"
          value={med.dose}
          onChange={(e) => setMed({ ...med, dose: e.target.value })}
        />
        <label htmlFor="med-sched">Schedule</label>
        <input
          id="med-sched"
          type="text"
          placeholder="e.g. twice a day, morning and night"
          value={med.schedule}
          onChange={(e) => setMed({ ...med, schedule: e.target.value })}
        />
        <label htmlFor="med-purpose">What it is for</label>
        <input
          id="med-purpose"
          type="text"
          placeholder="e.g. seizure prevention"
          value={med.purpose}
          onChange={(e) => setMed({ ...med, purpose: e.target.value })}
        />
        <label htmlFor="med-notes">Notes (optional)</label>
        <input
          id="med-notes"
          type="text"
          placeholder="e.g. take with food; refill due Friday"
          value={med.notes}
          onChange={(e) => setMed({ ...med, notes: e.target.value })}
        />
        <button
          className="btn"
          onClick={() => {
            if (!med.name.trim()) return;
            if (editingMed) {
              meds.save((prev) =>
                prev.map((m) => (m.id === editingMed ? { ...m, ...med } : m))
              );
              setEditingMed(null);
            } else {
              meds.save((prev) => [...prev, { id: uid(), ...med }]);
            }
            setMed(emptyMed);
          }}
        >
          {editingMed ? "Save changes" : "Add medicine"}
        </button>
        {editingMed && (
          <button
            className="btn secondary"
            style={{ marginLeft: "0.5rem" }}
            onClick={() => {
              setEditingMed(null);
              setMed(emptyMed);
            }}
          >
            Cancel edit
          </button>
        )}
      </div>

      {meds.value.length > 0 && (
        <div className="card">
          <h3>Current medicines ({meds.value.length})</h3>
          {meds.value.map((m) => (
            <div className="entry-row" key={m.id}>
              <div>
                <strong>{m.name}</strong>
                {m.dose ? ` — ${m.dose}` : ""}
                {m.schedule ? `, ${m.schedule}` : ""}
                {m.purpose && (
                  <>
                    <br />
                    <span className="small">For: {m.purpose}</span>
                  </>
                )}
                {m.notes && (
                  <>
                    <br />
                    <span className="small">{m.notes}</span>
                  </>
                )}
              </div>
              <div>
                <button
                  className="link-btn"
                  style={{ color: "var(--green-800)" }}
                  onClick={() => {
                    setEditingMed(m.id);
                    setMed({
                      name: m.name,
                      dose: m.dose,
                      schedule: m.schedule,
                      purpose: m.purpose,
                      notes: m.notes,
                    });
                  }}
                >
                  Edit
                </button>
                <button
                  className="link-btn"
                  onClick={() =>
                    meds.save((prev) => prev.filter((x) => x.id !== m.id))
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          <p>
            <CopyButton
              text={medSummary}
              label="Copy medicine list + taper for your care team"
              copiedKey={copied}
              myKey="meds"
              onCopy={setCopied}
            />
          </p>
        </div>
      )}

      <div className="card">
        <h3>Steroid taper checklist</h3>
        <p>
          Enter the taper <em>exactly as your care team prescribed it</em> —
          one row per day with that day&apos;s total dose — then check each
          day off as it is taken. Add days one at a time, or generate a run
          of days with the same dose and edit individual rows after.
        </p>
        <label htmlFor="tp-date">Date</label>
        <input
          id="tp-date"
          type="date"
          value={tp.date}
          onChange={(e) => setTp({ ...tp, date: e.target.value })}
        />
        <label htmlFor="tp-dose">That day&apos;s dose</label>
        <input
          id="tp-dose"
          type="text"
          placeholder="e.g. Dexamethasone 4 mg in the morning, 2 mg at night"
          value={tp.dose}
          onChange={(e) => setTp({ ...tp, dose: e.target.value })}
        />
        <button
          className="btn secondary small"
          onClick={() => {
            if (!tp.date || !tp.dose.trim()) return;
            taper.save((prev) => [
              ...prev,
              { id: uid(), date: tp.date, dose: tp.dose, taken: false },
            ]);
            setTp({ date: tp.date, dose: "" });
          }}
        >
          Add this day
        </button>

        <h3 style={{ fontSize: "1rem" }}>Generate a run of days</h3>
        <label htmlFor="gen-start">Starting</label>
        <input
          id="gen-start"
          type="date"
          value={gen.start}
          onChange={(e) => setGen({ ...gen, start: e.target.value })}
        />
        <label htmlFor="gen-days">Number of days</label>
        <input
          id="gen-days"
          type="number"
          min={1}
          max={60}
          value={gen.days}
          onChange={(e) => setGen({ ...gen, days: e.target.value })}
        />
        <label htmlFor="gen-dose">Dose for each of those days</label>
        <input
          id="gen-dose"
          type="text"
          placeholder="e.g. Dexamethasone 2 mg twice a day"
          value={gen.dose}
          onChange={(e) => setGen({ ...gen, dose: e.target.value })}
        />
        <button
          className="btn secondary small"
          onClick={() => {
            const n = Math.max(0, Math.min(60, parseInt(gen.days) || 0));
            if (!gen.start || !gen.dose.trim() || n === 0) return;
            const rows: TaperDay[] = [];
            const start = new Date(`${gen.start}T12:00:00`);
            for (let i = 0; i < n; i++) {
              const d = new Date(start);
              d.setDate(d.getDate() + i);
              rows.push({
                id: uid() + i,
                date: d.toISOString().slice(0, 10),
                dose: gen.dose,
                taken: false,
              });
            }
            taper.save((prev) => [...prev, ...rows]);
          }}
        >
          Generate days
        </button>

        {taper.value.length > 0 && (
          <>
            <p>
              <strong>
                {taperDone} of {taper.value.length} days taken
              </strong>
            </p>
            <div
              className="progress"
              role="progressbar"
              aria-valuenow={taperDone}
              aria-valuemax={taper.value.length}
            >
              <div
                style={{
                  width: `${Math.round((taperDone / taper.value.length) * 100)}%`,
                }}
              />
            </div>
            <div className="checklist">
              {sortedTaper.map((d) => (
                <div className="entry-row" key={d.id}>
                  <label style={{ fontWeight: "normal" }}>
                    <input
                      type="checkbox"
                      checked={d.taken}
                      onChange={() =>
                        taper.save((prev) =>
                          prev.map((x) =>
                            x.id === d.id ? { ...x, taken: !x.taken } : x
                          )
                        )
                      }
                    />
                    {fmtDate(d.date)} — {d.dose}
                  </label>
                  <button
                    className="link-btn"
                    onClick={() =>
                      taper.save((prev) => prev.filter((x) => x.id !== d.id))
                    }
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
            <p style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {meds.value.length === 0 && (
                <CopyButton
                  text={medSummary}
                  label="Copy taper plan for your care team"
                  copiedKey={copied}
                  myKey="meds"
                  onCopy={setCopied}
                />
              )}
              <button
                className="btn secondary small"
                onClick={() => {
                  if (window.confirm("Clear the whole taper checklist?")) {
                    taper.save([]);
                  }
                }}
              >
                Clear taper
              </button>
            </p>
          </>
        )}
      </div>

      {/* ============ SYMPTOM DIARY ============ */}
      <h2 id="symptoms">Symptom diary — 30 seconds a day</h2>
      <p>
        A quick daily snapshot. Patterns over two weeks — sleep sliding,
        appetite dropping after a dose change — are hard to see day to day
        and obvious in a list like this, to you and to the team.
      </p>
      <div className="card">
        <h3>Today&apos;s entry</h3>
        <label htmlFor="sy-date">Date</label>
        <input
          id="sy-date"
          type="date"
          value={sy.date}
          onChange={(e) => setSy({ ...sy, date: e.target.value })}
        />
        {scaleSelect("Headache", "1 = none, 5 = worst", sy.headache, (n) => setSy({ ...sy, headache: n }), "sy-head")}
        {scaleSelect("Sleep", "1 = very poor, 5 = great", sy.sleep, (n) => setSy({ ...sy, sleep: n }), "sy-sleep")}
        {scaleSelect("Appetite", "1 = none, 5 = normal", sy.appetite, (n) => setSy({ ...sy, appetite: n }), "sy-app")}
        {scaleSelect("Mood", "1 = very low, 5 = steady", sy.mood, (n) => setSy({ ...sy, mood: n }), "sy-mood")}
        {scaleSelect("Energy", "1 = exhausted, 5 = normal", sy.energy, (n) => setSy({ ...sy, energy: n }), "sy-energy")}
        <label htmlFor="sy-note">Note (optional)</label>
        <input
          id="sy-note"
          type="text"
          placeholder="e.g. steroid dose dropped today; walked to the mailbox"
          value={sy.note}
          onChange={(e) => setSy({ ...sy, note: e.target.value })}
        />
        <button
          className="btn"
          onClick={() => {
            if (!sy.date) return;
            symptoms.save((prev) => [
              ...prev.filter((x) => x.date !== sy.date),
              { id: uid(), ...sy },
            ]);
            setSy({ ...sy, date: today(), note: "" });
          }}
        >
          Save today&apos;s entry
        </button>
        <p className="small">
          Saving an entry for a date that already has one replaces it — one
          entry per day.
        </p>
      </div>

      {sortedSymptoms.length > 0 ? (
        <div className="card">
          <h3>Diary history ({sortedSymptoms.length} days)</h3>
          {sortedSymptoms.map((s) => (
            <div className="entry-row" key={s.id}>
              <div>
                <strong>{fmtDate(s.date)}</strong>
                <br />
                <span className="small">
                  Headache {s.headache}/5 · Sleep {s.sleep}/5 · Appetite{" "}
                  {s.appetite}/5 · Mood {s.mood}/5 · Energy {s.energy}/5
                </span>
                {s.note && (
                  <>
                    <br />
                    {s.note}
                  </>
                )}
              </div>
              <button
                className="link-btn"
                onClick={() =>
                  symptoms.save((prev) => prev.filter((x) => x.id !== s.id))
                }
              >
                Delete
              </button>
            </div>
          ))}
          <p>
            <CopyButton
              text={symptomSummary}
              label="Copy symptom diary for your care team"
              copiedKey={copied}
              myKey="symptoms"
              onCopy={setCopied}
            />
          </p>
        </div>
      ) : (
        <p className="small">
          No symptom entries yet. Once you save your first day, your history
          and a button to copy it for the care team will appear here.
        </p>
      )}

      <DataBackup />

      <p className="small">
        Sudden changes are not diary items — new weakness, a first seizure,
        confusion, or a headache that keeps getting worse belong on{" "}
        <Link href="/red-flags">Red Flags</Link>: call the team. Preparing
        for an appointment? The diary and logs above paste neatly into{" "}
        <Link href="/my-page">My Page&apos;s question builder</Link>.
      </p>
    </div>
  );
}
