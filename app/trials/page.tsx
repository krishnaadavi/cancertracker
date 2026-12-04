import Link from "next/link";
import TrialsTool from "@/components/TrialsTool";

export default function TrialsPage() {
  return (
    <article>
      <h1>Clinical trials — live from ClinicalTrials.gov</h1>
      <p className="lede">
        Real, current listings for brain tumors. Trials are part of the
        conversation from the very beginning, not a last resort — and some
        only accept patients before certain treatments, so it is worth
        looking early.
      </p>
      <p className="small">
        Want the landscape first — what standard care is, what changed
        recently, and what is being tested for each tumor type?{" "}
        <Link href="/research">The Research Frontier</Link>.
      </p>
      <TrialsTool />
    </article>
  );
}
