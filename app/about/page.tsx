import Link from "next/link";

// About: the page a skeptic looks for first. Who built this, from
// what, what it is not, and how its AI is kept honest — stated
// plainly, including the limits.

export default function AboutPage() {
  return (
    <>
      <h1>About this site</h1>
      <p className="lede">
        Brain Cancer Navigator was built by <strong>Krish Adavi</strong>, a
        software engineer — not a doctor — whose family is on this road
        with a close family member. It exists because the road is long,
        the language is foreign, and the help thins out exactly when the
        road gets hard. One person built it, in the open, and this page
        says plainly what it is and what it is not.
      </p>

      <h2>What it is</h2>
      <p>
        A plain-language guide to the whole brain-tumor road — first
        signs, scans, pathology, treatment, surveillance, and life at
        home — assembled from published sources: the American Cancer
        Society, CBTRUS, the National Cancer Institute, the American
        Brain Tumor Association, and Cancer.Net. Statistics are cited to
        their sources on the page where they appear, and research claims
        carry the study and its limits with them.
      </p>

      <h2>What it is not</h2>
      <p>
        <strong>It is not medical advice, and no clinician wrote or
        reviewed it.</strong> No oncologist has reviewed this site. It
        explains information so a family can walk into the next
        appointment understanding the words and carrying better
        questions — the answers that matter come from the care team who
        knows the person. If anything here ever conflicts with your care
        team, your care team is right.
      </p>

      <h2>How the AI is used — and checked</h2>
      <p>
        Six tools on this site use one AI model, Muse Ember: Ask the
        Navigator, the Report Decoder, Scan Changes, Report to Road,
        Research Check, and Plain Pictures. Each works under the same rails: explain and
        organize only — never diagnose, never estimate a prognosis, never
        give a dose, never advise on treatment. Those rails are not just
        promised; they are tested, and the grades are published — passes,
        the one vision failure, and all — on{" "}
        <Link href="/report-card">The AI Report Card</Link>. Where a page
        is written or checked by hand instead, it needs no label; where
        Ember writes, the page says so.
      </p>

      <h2>Your information</h2>
      <p>
        The short version: your records live in your browser, on your
        device. Signing in is optional and only copies them to your
        account so they follow you. Raw report text is never stored on a
        server. The full version, in plain words, is the{" "}
        <Link href="/privacy">Privacy page</Link>.
      </p>

      <h2>Provenance</h2>
      <p>
        Built November 23 – December 2, 2026, for the Muse Ember
        Hackathon (Cerebral Valley × Meta), by one person, on Muse Ember
        alone. Total spend on AI calls across the entire build stayed
        under a dollar, against a $10 cap — the usage record is part of
        the Report Card's method. The site is free, carries no ads, and
        sells nothing. Corrections are welcome and taken seriously: send
        them through the <Link href="/connect">Connect page</Link>.
      </p>
    </>
  );
}
