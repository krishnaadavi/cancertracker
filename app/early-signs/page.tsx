import Link from "next/link";
import { SIGNS, BOUNCE_POINTS, PUSH_SIGNALS, SCRIPTS, SOURCES } from "@/lib/early-signs";

export default function EarlySignsPage() {
  return (
    <>
      <h1>Early signs — and when to push for a scan</h1>
      <p className="lede">
        Most brain tumors are not found by someone collapsing. They are found
        after weeks of headaches or dizziness that got sent from ears to
        allergies to stress — until someone finally ordered the scan. This
        page is about those weeks: the signs, why the bounce happens, and
        the exact words that end it.
      </p>

      <p className="notice">
        Read this first, because it is true: <strong>most headaches and most
        dizziness are not a tumor.</strong> They are usually something minor,
        and this page cannot diagnose anything. Its point is narrower — a
        symptom that persists, worsens, or arrives in combination deserves
        one scan to close the question, and asking for that scan is
        reasonable. It is not rude, and it is not panic.
      </p>

      <h2>The signs, in plain words</h2>
      {SIGNS.map((s) => (
        <div className="card" key={s.name}>
          <h3>{s.name}</h3>
          <p>{s.plain}</p>
          <p className="small">{s.watch}</p>
        </div>
      ))}

      <h2>Why it takes weeks — the bounce</h2>
      {BOUNCE_POINTS.map((p) => (
        <p key={p.slice(0, 32)}>{p}</p>
      ))}

      <h2>When to push</h2>
      <p>Any one of these is enough:</p>
      <ul>
        {PUSH_SIGNALS.map((p) => (
          <li key={p.slice(0, 32)}>{p}</li>
        ))}
      </ul>

      <h2>The exact words</h2>
      <p>
        You do not need to argue, and you do not need a medical vocabulary.
        These sentences, said calmly, change visits:
      </p>
      {SCRIPTS.map((s) => (
        <div className="card" key={s.when}>
          <h3>{s.when}</h3>
          <p>
            <em>“{s.say}”</em>
          </p>
        </div>
      ))}

      <h2>While you are waiting</h2>
      <p>
        Keep a dated note of symptoms — what happened, when, how long it
        lasted. A pattern on paper is harder to wave away than a feeling,
        and it is exactly what a neurologist will ask for. The{" "}
        <Link href="/tracker">Tracker</Link> on this site has a symptom diary
        built for it. Tell one person who knows you well what is happening —
        personality and thinking changes are often visible to them first.
      </p>
      <p>
        And know the other lane: if a symptom is sudden or severe — a first
        seizure, sudden weakness or speech trouble, a headache that arrives
        like a thunderclap — that is not this page. That is{" "}
        <Link href="/red-flags">Red Flags — when to call now</Link>.
      </p>

      <h2>Sources</h2>
      <ul>
        {SOURCES.map((s) => (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noreferrer">
              {s.name}
            </a>{" "}
            — {s.note}
          </li>
        ))}
      </ul>
      <p className="small">
        This page is general information, not medical advice for a specific
        person. If you are worried about symptoms now, a clinician who can
        examine you is the right next step — this page just helps you get
        heard there.
      </p>
    </>
  );
}
