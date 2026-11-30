import Link from "next/link";
import { EXPECTATIONS, EXPECT_SOURCES } from "@/lib/what-to-expect";

export default function WhatToExpectPage() {
  return (
    <>
      <h1>What to expect — side effects, in plain words</h1>
      <p className="lede">
        This is the page for the night before treatment starts. Not the
        consent form's fine print — what radiation, the chemo pill, the
        steroids, and the rest actually feel like week to week, when each
        effect peaks, what genuinely helps, and what should turn into a
        phone call.
      </p>

      <p className="notice">
        Two honest notes. First: side effects vary enormously — having an
        effect is not a sign the treatment is working, and not having one is
        not a sign it isn't. Second: much of what families experience as
        "personality change" during treatment comes from the{" "}
        <strong>steroids</strong> and swelling, not the tumor — and it eases
        as doses come down. Knowing that in advance protects everyone.
      </p>

      {EXPECTATIONS.map((e) => (
        <section key={e.name}>
          <h2>
            {e.name} <span className="small">— {e.sub}</span>
          </h2>
          <div className="card">
            <h3>What it can feel like</h3>
            <ul>
              {e.feel.map((f) => (
                <li key={f.slice(0, 40)}>{f}</li>
              ))}
            </ul>
            <h3>When it peaks</h3>
            <p>{e.when}</p>
            <h3>What helps</h3>
            <ul>
              {e.helps.map((h) => (
                <li key={h.slice(0, 40)}>{h}</li>
              ))}
            </ul>
            <p className="small">
              <strong>Call instead:</strong> {e.call}{" "}
              <Link href="/red-flags">Red Flags →</Link>
            </p>
          </div>
        </section>
      ))}

      <h2>Keep the pattern, not just the days</h2>
      <p>
        A short daily note — sleep, mood, appetite, any symptom and its
        strength — turns "he's been off lately" into something a care team
        can act on. The <Link href="/tracker">Tracker</Link> holds the
        symptom diary, the seizure log, and the steroid taper in one place,
        and the <Link href="/life-at-home">Life at Home</Link> pages explain
        behavior and memory changes by cause.
      </p>

      <h2>Sources</h2>
      <ul>
        {EXPECT_SOURCES.map((s) => (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noreferrer">
              {s.name}
            </a>{" "}
            — {s.note}
          </li>
        ))}
      </ul>
      <p className="small">
        General information, not advice for a specific person. Your care
        team's instructions — especially about steroid doses and chemo
        timing — always win over anything on this page.
      </p>
    </>
  );
}
