import Link from "next/link";
import {
  SCAN_SECTIONS,
  SCAN_QUESTIONS,
  SCAN_SOURCES,
} from "@/lib/between-scans";

export default function BetweenScansPage() {
  return (
    <>
      <h1>Between scans — life on watch</h1>
      <p className="lede">
        Treatment ends, and nobody hands you the next chapter. What replaces
        it is a rhythm: a scan, a wait, a result, a stretch of ordinary life —
        then again. This page names that stage and teaches it: how often the
        scans usually come, how to read the word "stable," how to carry the
        worry, and what your job is in the intervals.
      </p>

      <p className="notice">
        The honest frame: surveillance is not the absence of a plan. It is
        the plan — watching closely enough that if anything changes, you find
        out while the most options are still open. And the weeks between
        scans are not a pause in your life. They are most of it.
      </p>

      {SCAN_SECTIONS.map((s) => (
        <section key={s.title}>
          <h2>{s.title}</h2>
          <div className="card">
            {s.intro && <p>{s.intro}</p>}
            <ul>
              {s.points.map((p) => (
                <li key={p.slice(0, 44)}>{p}</li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <h2>Ask at every scan review</h2>
      <div className="card">
        <ul>
          {SCAN_QUESTIONS.map((q) => (
            <li key={q.slice(0, 44)}>{q}</li>
          ))}
        </ul>
        <p className="small">
          Bring the pattern, not just the questions: the{" "}
          <Link href="/tracker">Tracker</Link> turns the weeks between scans
          into a summary your team can act on, and the{" "}
          <Link href="/visit-brief">Visit Brief</Link> prints it on one page
          for the appointment.
        </p>
      </div>

      <h2>Keep going</h2>
      <p>
        The <Link href="/journey">Journey</Link> draws this stage as part of
        the long road — follow-up MRIs, the "looks worse" branch, trials at
        any point. When a result is hard to read, the{" "}
        <Link href="/plain-words#report-decoder">Report Decoder</Link>{" "}
        translates it, and <Link href="/ask">Ask the Navigator</Link> answers
        from this site's own pages.
      </p>

      <h2>Sources</h2>
      <ul>
        {SCAN_SOURCES.map((s) => (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noreferrer">
              {s.name}
            </a>{" "}
            — {s.note}
          </li>
        ))}
      </ul>
      <p className="small">
        General information, not advice for a specific person. Scan schedules
        vary by tumor type, grade, and how treatment went — your care team's
        schedule always wins over the patterns described here.
      </p>
    </>
  );
}
