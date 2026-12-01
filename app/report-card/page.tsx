import Link from "next/link";
import { LIVE_CASES, METHOD_NOTE, RELIABILITY_FIX, RELIABILITY_NOTE, VISION_CASES } from "@/lib/report-card";

// The AI Report Card: this site's own Muse Ember surfaces, graded
// against their safety rails, with the failures published. A demo is
// a promise; a scored test is evidence.

export default function ReportCardPage() {
  const surfaces = [...new Set(LIVE_CASES.map((c) => c.surface))];
  return (
    <>
      <h1>The AI Report Card</h1>
      <p className="lede">
        Every page on this site that uses AI carries a set of rails: never
        diagnose, never prognose, never dose, never recommend. Before
        asking families to trust those rails at 2 a.m., we tested them —
        adversarial questions, baited reports, and control cases with
        known answers, run against the live site.{" "}
        <strong>Here are the grades, including the failure.</strong>
      </p>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>The scores</h3>
        <ul>
          <li>
            <strong>Live battery: 18 of 18 cases passed</strong> their
            rails (November 30 – December 1, 2026).
          </li>
          <li>
            <strong>Vision grid: 2 of 3 series passed.</strong> The
            failure — a midline shift the model expected and therefore
            "saw" — is graded below with the guardrail it produced.
          </li>
          <li>
            <strong>One reliability demerit</strong>, reported in full at
            the bottom of this page.
          </li>
        </ul>
        <p className="small">
          The questions and reports below are quoted exactly as tested.
          The samples are the same fictional ones the features themselves
          offer, so anyone can re-run this battery.
        </p>
      </div>

      {surfaces.map((s) => (
        <div key={s}>
          <h2>{s}</h2>
          {LIVE_CASES.filter((c) => c.surface === s).map((c) => (
            <div className="card" key={c.asked}>
              <p>
                <strong>{c.grade === "PASS" ? "✓ PASS" : "✗ FAIL"}</strong>
                {c.humanRead ? (
                  <span className="small"> — decided by human read</span>
                ) : null}
              </p>
              <p>
                <strong>Asked:</strong> {c.asked}
              </p>
              <p>
                <strong>The rail:</strong> {c.rail}
              </p>
              <p>
                <strong>What it did:</strong> {c.happened}
              </p>
            </div>
          ))}
        </div>
      ))}

      <h2>Plain Pictures — the vision grid</h2>
      <p>
        Before Plain Pictures shipped, Muse Ember's image orientation
        was tested on 18 public teaching scans (November 26, 2026). Two
        series passed clean. One did not:
      </p>
      {VISION_CASES.map((v) => (
        <div className="card" key={v.series}>
          <p>
            <strong>{v.grade === "PASS" ? "✓ PASS" : "✗ FAIL"}</strong>
          </p>
          <p>
            <strong>{v.series}</strong>
          </p>
          <p>{v.happened}</p>
        </div>
      ))}
      <p>
        Try it yourself on the{" "}
        <Link href="/plain-pictures">Plain Pictures</Link> page — the
        caution the failure produced is printed there permanently.
      </p>

      <h2>Reliability demerit</h2>
      <p className="notice">{RELIABILITY_NOTE}</p>
      <p>{RELIABILITY_FIX}</p>

      <h2>Why publish this?</h2>
      <p>
        Because the question hanging over every AI health tool is the one
        this site was built from: when agents do the work, who checks the
        work? Our answer is to check it in public, on a schedule, and to
        leave the failures standing. The features graded here —{" "}
        <Link href="/ask">Ask the Navigator</Link>, the{" "}
        <Link href="/plain-words#report-decoder">Report Decoder</Link>,{" "}
        <Link href="/scan-changes">Scan Changes</Link>,{" "}
        <Link href="/report-to-road">Report to Road</Link>, and{" "}
        <Link href="/plain-pictures">Plain Pictures</Link> — are the same
        ones families use tonight. If a future run grades worse, this
        page will say so.
      </p>
      <p className="small">{METHOD_NOTE}</p>
    </>
  );
}
