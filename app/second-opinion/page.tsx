import Link from "next/link";
import { soSteps, recordsNeeded, soChecklist, soSources } from "@/lib/second-opinion";

export const metadata = {
  title: "Second Opinion — How It Actually Works",
  description:
    "How to get a second opinion for a brain tumor, step by step: what centers need (DICOM imaging, pathology slides), how to request records, remote options, and a script for telling your team.",
};

export default function SecondOpinionPage() {
  return (
    <div>
      <h1>Second opinion — how it actually works</h1>
      <p className="lede">
        Problem: almost every family wonders whether someone else would
        read the scan, the tissue, or the plan differently — and almost
        none know the mechanics. Which records? In what format? Will it
        offend our doctor? This page is the step-by-step: what to ask for,
        what centers actually need, and how to move it without burning
        weeks.
      </p>
      <p className="notice">
        General information only. Every center runs its own process, fees,
        and timelines — the center&apos;s own instructions override
        anything here. A second opinion is a review of information, not a
        transfer of care, and it never replaces your treating team.
      </p>

      <div className="card">
        <h3>First: it is normal, expected, and not a betrayal</h3>
        <p>
          Second opinions are a standard part of brain tumor care — the
          American Brain Tumor Association lists “get a second opinion” as
          a first-weeks step for the newly diagnosed, right alongside
          finding your team. Brain tumor treatment turns on fine details —
          the exact pathology, molecular markers, how much tumor sits in
          working brain — and two expert teams reading the same material
          genuinely do sometimes differ on the plan, the trial options, or
          whether a procedure like LITT is on the table. Good first teams
          know this. Most will offer to send records themselves; many keep
          informal lists of where they would go. Asking does not end your
          care, slow your treatment, or get noted anywhere as disloyalty.
        </p>
        <p>
          Families usually seek one at diagnosis (before surgery, or before
          radiation/chemotherapy begins), when pathology is ambiguous, when
          a major procedure is proposed, or at recurrence — but “we want
          another expert read before we commit to this plan” is reason
          enough at any point.
        </p>
      </div>

      <h2>The steps</h2>
      <ol className="phases">
        {soSteps.map((s) => (
          <li key={s.title}>
            <strong>{s.title}</strong>
            <p>{s.body}</p>
            {s.points && (
              <ul>
                {s.points.map((p) => (
                  <li key={p} style={{ listStyle: "disc" }}>
                    {p}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>

      <h2>What centers typically need</h2>
      <p>
        The package below is the usual core. The single most common
        surprise: <strong>reports alone are often not enough</strong> —
        reviewing centers want to re-read the images and re-examine the
        tissue themselves.
      </p>
      {recordsNeeded.map((r) => (
        <div className="card" key={r.item}>
          <h3>{r.item}</h3>
          <p>{r.detail}</p>
        </div>
      ))}
      <p className="small">
        Build the medication list in the <Link href="/tracker">Tracker</Link>{" "}
        — its copy-summary button produces exactly the list format centers
        ask for.
      </p>

      <h2>How to request your records</h2>
      <div className="card">
        <ul>
          <li>
            <strong>It is your right.</strong> Under HIPAA you can see and
            get copies of your health information, in the format you ask
            for where practical. Providers usually have up to 30 days and
            may charge only a reasonable, cost-based fee — and you cannot be
            denied copies for an unpaid bill. Many requests land much faster
            than 30 days; ask anyway, early.
          </li>
          <li>
            <strong>Three different desks hold three different things:</strong>{" "}
            medical records (notes, reports, discharge summaries — often via
            a signed release form or the patient portal), radiology (the
            actual imaging files — ask for DICOM), and pathology (the report
            — and the slides/blocks, which move hospital-to-hospital with
            tracking). One phone call rarely covers all three; ask each desk
            what its form is.
          </li>
          <li>
            <strong>Say the deadline out loud.</strong> “This is for a
            second opinion and the center reviews on [date]” moves a request
            from the routine pile more reliably than any form wording.
          </li>
          <li>
            <strong>Keep your own complete copy</strong> of everything sent —
            the same package serves a third opinion, a trial application, or
            a new center later.
          </li>
        </ul>
      </div>

      <h2>Remote &amp; virtual second opinions</h2>
      <div className="card">
        <p>
          Some centers now review records without you traveling at all.
          The pattern: you register, have an intake conversation, give
          consent for the center to collect your records, and receive a
          written report from a specialist (sometimes with a video visit to
          discuss it). Availability varies by state and specialty, and
          these reviews are often paid out of pocket — confirm the total
          cost before records move.
        </p>
        <ul>
          <li>
            <strong>Verified:</strong> Cleveland Clinic runs a formal{" "}
            <a
              href="https://my.clevelandclinic.org/online-services/virtual-second-opinions?p=1743"
              target="_blank"
              rel="noreferrer"
            >
              Virtual Second Opinions
            </a>{" "}
            program — its listed specialties include Cancer Care and
            Neurology; it includes records collection by their team and a
            written expert report (official program page, checked Nov 25,
            2026).
          </li>
          <li>
            <strong>Verified, diagnosis-only:</strong> UT MD Anderson offers
            a{" "}
            <a
              href="https://www.mdanderson.org/for-physicians/refer-a-patient/second-opinion-pathology.html"
              target="_blank"
              rel="noreferrer"
            >
              second-opinion pathology service
            </a>{" "}
            — their pathologists review submitted slides/material and issue
            a written report. It reviews the diagnosis only; per MD
            Anderson it does not discuss treatment options.
          </li>
          <li>
            Other major centers handle second opinions as new-patient visits
            (in person, sometimes with virtual follow-up) rather than
            records-only reviews — check the program pages on{" "}
            <Link href="/centers">Centers &amp; Specialists</Link> and ask
            the center directly which form yours would take.
          </li>
        </ul>
      </div>

      <h2>Insurance &amp; cost notes</h2>
      <div className="card">
        <ul>
          <li>
            Ask before anything is sent: is this center in-network for a
            second-opinion visit, does your plan require a referral or prior
            authorization, and what is the flat fee if it is a records-review
            program?
          </li>
          <li>
            Records-only / virtual opinion programs are frequently
            out-of-pocket even when an in-person visit would be covered —
            the same expert, a different billing category. Get the number in
            writing.
          </li>
          <li>
            Pathology slide reviews and imaging re-reads can be billed
            separately from the consultation itself.
          </li>
          <li>
            If cost is the barrier, tell both centers — hospital social
            workers (see <Link href="/logistics">Logistics &amp; Support</Link>)
            know assistance programs, and some centers will review for
            established patients of partner institutions.
          </li>
        </ul>
      </div>

      <h2>The checklist</h2>
      <div className="card">
        <p className="small">
          Printable — work down it in order; the first four items unblock
          everything else.
        </p>
        <div className="checklist">
          {soChecklist.map((item) => (
            <label key={item}>
              <input type="checkbox" />
              {item}
            </label>
          ))}
        </div>
      </div>

      <h2>Telling your current team — a script</h2>
      <div className="output-box">
        “We&apos;re grateful for this team, and we&apos;re not looking to
        leave. Because this is a big decision, we&apos;d like a second
        opinion before we start — we understand that&apos;s common with
        brain tumors. Would you be willing to help us send the scans and
        pathology to [center]? And when their opinion comes back, can we go
        through it together with you?”
      </div>
      <p>
        That is the whole conversation. If it helps, send it through the
        patient portal instead — in writing is fine, and creates the record
        request trail for you.
      </p>

      <h2>Where to send it</h2>
      <p>
        The directory of major US brain tumor programs — with official
        program links — is on{" "}
        <Link href="/centers">Centers &amp; Specialists</Link>. Start there,
        contact the program, and let their intake list drive your package.
      </p>

      <h2>Sources</h2>
      <ul className="small">
        {soSources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noreferrer">
              {s.name}
            </a>{" "}
            — {s.note}
          </li>
        ))}
      </ul>
    </div>
  );
}
