import Link from "next/link";
import { centers } from "@/lib/centers";

export const metadata = {
  title: "Centers & Specialists — US Brain Tumor Programs",
  description:
    "Major US brain tumor programs and verified specialists, with official program and profile links. Not a ranking.",
};

export default function CentersPage() {
  return (
    <div>
      <h1>Centers &amp; Specialists</h1>
      <p className="lede">
        Brain tumor care is team care, and where you are treated shapes what
        is offered — second opinions, trials, and procedures like LITT. This
        directory collects the major US brain tumor programs in one place,
        with the official link for each, so a family can find and reach a
        program without a dozen searches at the worst moment.
      </p>
      <p className="notice">
        <strong>Not a ranking.</strong> Programs are listed alphabetically by
        region in the order they appear in our Atlas — inclusion is not an
        endorsement and order means nothing. Information comes from official
        program pages; specialists listed are verified on their institution&apos;s
        official profile page (linked with each name). Verify insurance,
        referrals, and current appointments directly with the program — details
        change.
      </p>

      <p className="small">
        {centers.length} programs across the US, grouped by region — and the
        list keeps growing. The brain tumor community is small; if your
        program is missing, it is a gap in our list, not a judgment on the
        program.
      </p>
      {Array.from(new Set(centers.map((c) => c.region))).map((region) => (
        <div key={region}>
          <h2>{region}</h2>
          <div className="grid">
            {centers
              .filter((c) => c.region === region)
              .map((c) => (
                <div className="card" key={c.id}>
                  <span className="kind-tag">{c.location}</span>
            <h3>{c.name}</h3>
            <p>
              <strong>{c.program}</strong>
            </p>
            <div className="chips">
              {c.focus.map((f) => (
                <span className="chip" key={f} style={{ cursor: "default" }}>
                  {f}
                </span>
              ))}
            </div>
            <p>
              <a href={c.url} target="_blank" rel="noreferrer">
                Official program page →
              </a>
            </p>
            {c.specialists.length > 0 && (
              <>
                <h3>Specialists (verified)</h3>
                {c.specialists.map((s) => (
                  <p key={s.name}>
                    <strong>{s.name}</strong> — {s.title}. {s.focus}{" "}
                    <a href={s.profileUrl} target="_blank" rel="noreferrer">
                      Official profile
                    </a>{" "}
                    <span className="small">({s.sourceLabel})</span>
                  </p>
                ))}
              </>
            )}
                </div>
              ))}
          </div>
        </div>
      ))}

      <p className="notice">
        Sending records to one of these programs for another read?{" "}
        <Link href="/second-opinion">
          Second Opinion — how it actually works
        </Link>{" "}
        walks through it step by step: what centers need (the actual DICOM
        imaging files and often the pathology slides, not just reports), how
        to request your records, which programs review remotely, and a
        script for telling your current team.
      </p>

      <h2>Before you choose a center</h2>
      <div className="questions">
        <ul>
          <li>Should we get a second opinion, and can our team help send records and scans?</li>
          <li>Does this center run trials for this tumor type and grade?</li>
          <li>Can treatment be shared between a center and our local team, so travel is only for the parts that need it?</li>
          <li>Does the center offer the procedure being discussed — for example LITT — and how often do they do it?</li>
        </ul>
      </div>
      <p className="small">
        This page explains information only and does not recommend a center or
        a doctor. Your care team&apos;s guidance comes first. See also the Atlas
        node <Link href="/node/where-treated">“Where this is treated”</Link>.
      </p>
    </div>
  );
}
