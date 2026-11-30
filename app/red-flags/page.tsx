import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Red Flags — When to Call the Care Team Now",
  description:
    "Brain tumor red flags in plain words: a seizure, fever after surgery, a worsening headache, new confusion — what needs a call now, and what can wait for the next visit.",
};

const CALL_NOW: { text: string; href?: string; linkLabel?: string }[] = [
  { text: "A seizure — especially a first one, or one longer than usual", href: "/node/ward-seizures", linkLabel: "About seizures and EEG" },
  { text: "Fever after surgery" },
  { text: "A headache that keeps getting worse, or repeated vomiting", href: "/node/ward-edema", linkLabel: "About swelling (edema)" },
  { text: "New confusion, or hard to wake up" },
  { text: "New weakness or numbness" },
  { text: "Redness, swelling, or drainage at the wound — or a problem with a drain", href: "/node/ward-evd", linkLabel: "About the drain (EVD)" },
  { text: "A sudden change in vision or speech" },
  { text: "Pain that the prescribed medicine does not touch" },
];

const NEXT_VISIT = [
  "Mild tiredness",
  "Appetite changes",
  "Sleep changes",
  "Mood changes",
  "Constipation",
  "Hair loss",
  "Questions about medicines",
];

export default function RedFlagsPage() {
  return (
    <div>
      <h1>Red flags</h1>
      <p className="lede">
        This page is general information, not advice for a specific person.
        When in doubt, call the care team — and the care team's own
        instructions always win over anything on this page.
      </p>

      <div className="redflags-call">
        <h2>Call the care team now — or go in</h2>
        <ul>
          {CALL_NOW.map((item) => (
            <li key={item.text}>
              {item.text}
              {item.href && (
                <>
                  {" — "}
                  <Link href={item.href}>{item.linkLabel} →</Link>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="card redflags-later" style={{ marginTop: "1rem" }}>
        <h2 style={{ marginTop: "0.2rem" }}>Mention at the next visit</h2>
        <ul>
          {NEXT_VISIT.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className="small">
          Write these down as they come up — the{" "}
          <Link href="/my-page">appointment question builder</Link> on My Page
          is a good place to keep them.
        </p>
      </div>

      <p>
        Not an emergency, but a symptom that has been hanging around for
        weeks and keeps getting sent from one guess to another? That is the
        other lane:{" "}
        <Link href="/early-signs">Early signs — when to push for a scan</Link>.
      </p>

      <p style={{ marginTop: "1rem" }}>
        If someone is hard to wake, having a long seizure, or struggling to
        breathe, call emergency services first and the care team second.
      </p>
    </div>
  );
}
