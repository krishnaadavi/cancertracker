import Link from "next/link";
import { ShareButton } from "@/components/ShareButton";
import { ReadyTextActions } from "@/components/ReadyTextActions";
import {
  HELP_GROUPS,
  PHASES,
  READY_TEXTS,
  SAY_PAIRS,
  SAY_SOURCES,
  VISIT_RULES,
} from "@/lib/what-to-say";

// What to Say — and How to Help. Written FOR the family's circle
// (friends, relatives, coworkers, neighbors) and distributed BY the
// family: one link answers "how can I help?" at the moment the family
// has the least capacity to answer it themselves.

export default function WhatToSayPage() {
  return (
    <>
      <h1>What to say — and how to help</h1>
      <p className="lede">
        Someone you love has a brain tumor. You want to help, you don't
        want to say the wrong thing, and the family is too overwhelmed to
        tell you what they need. This page is written to be sent: if
        someone who loves this family isn't sure how to help, this is the
        link to send them.
      </p>
      <p>
        <ShareButton title="What to Say — and How to Help — Brain Cancer Navigator" />
      </p>
      <p className="notice">
        <strong>If a family sent you this page, read it as their answer.</strong>{" "}
        "How can I help?" is a kind question that lands as homework on
        people with none left to give. Everything below is what families
        consistently say they actually needed — the words that helped, the
        help that mattered, and the timing nobody warns you about.
      </p>

      <h2>Say this, not that</h2>
      {SAY_PAIRS.map((p) => (
        <div className="card" key={p.instead}>
          <p>
            <strong>Instead of:</strong> {p.instead}
          </p>
          <p>
            <strong>Say:</strong> {p.say}
          </p>
          <p className="small">{p.why}</p>
        </div>
      ))}

      <h2>Help that actually helps</h2>
      {HELP_GROUPS.map((g) => (
        <div className="card" key={g.title}>
          <h3 style={{ marginTop: 0 }}>{g.title}</h3>
          <ul>
            {g.points.map((pt) => (
              <li key={pt.slice(0, 40)}>{pt}</li>
            ))}
          </ul>
        </div>
      ))}

      <h2>The part nobody warns you about: timing</h2>
      {PHASES.map((ph) => (
        <div className="card" key={ph.title}>
          <h3 style={{ marginTop: 0 }}>{ph.title}</h3>
          <p>{ph.text}</p>
        </div>
      ))}

      <h2>Visiting without wearing them out</h2>
      <div className="card">
        <ul>
          {VISIT_RULES.map((r) => (
            <li key={r.slice(0, 40)}>{r}</li>
          ))}
        </ul>
      </div>

      <h2>Copy-paste texts (steal these)</h2>
      <p>
        The hardest part is starting the message. These are written to be
        copied as-is — each one removes the pressure to reply, which is
        what makes them land.
      </p>
      {READY_TEXTS.map((t) => (
        <div className="card" key={t.label}>
          <h3 style={{ marginTop: 0 }}>{t.label}</h3>
          <p>
            <em>"{t.text}"</em>
          </p>
          <ReadyTextActions text={t.text} />
        </div>
      ))}

      <h2>One more person: the caregiver</h2>
      <p>
        The spouse, parent, sibling, or adult child running this road is
        carrying the schedule, the medicines, the insurance calls, and the
        2 a.m. fears — usually while everyone asks only about the patient.
        Ask about them by name. Offer relief, not praise. And remember
        that a family can be surrounded by people and still be doing this
        essentially alone; the friends who prevent that are the ones who
        stayed specific, stayed late into the calendar, and stayed after
        being answered slowly.
      </p>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>For the family reading over their shoulder</h3>
        <p>
          You are allowed to send this link instead of answering. You are
          also allowed to let one person coordinate help on your behalf —
          and to keep everyone informed in one place with a{" "}
          <Link href="/family-update">Family Update</Link> instead of
          twenty separate threads. When you're ready to meet people who
          know this road from the inside, the{" "}
          <Link href="/community">Community</Link> page is where families
          here talk.
        </p>
      </div>

      <h2>Sources</h2>
      <ul>
        {SAY_SOURCES.map((s) => (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="small">
        This page is supporter guidance, not medical advice. The family's
        own wishes always outrank anything written here — when in doubt,
        ask once, believe the answer, and write it down.
      </p>
    </>
  );
}
