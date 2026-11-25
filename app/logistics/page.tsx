import Link from "next/link";
import { logisticsSections } from "@/lib/logistics";

export const metadata = {
  title: "Logistics & Support — Insurance Appeals, FMLA, Disability, Travel",
  description:
    "The non-medical work of a brain tumor, in plain steps: insurance appeals, FMLA, disability, travel and lodging, telling the kids, telling an employer — and who to call first.",
};

export default function LogisticsPage() {
  return (
    <div>
      <h1>Logistics &amp; support — the other half of this</h1>
      <p className="lede">
        Problem: a brain tumor generates a second, invisible workload —
        insurance denials, leave paperwork, disability forms, hotel rooms
        near the hospital, impossible conversations. Nobody hands a family
        a guide to that half. This page is that guide: each topic in plain
        steps, with the official source linked so you can check us.
      </p>
      <p className="notice">
        General information about US systems, not legal, tax, or benefits
        advice for your specific case. Rules vary by state, employer,
        insurer, and policy — where this page and your HR department, plan
        documents, or state agency differ, they govern. When a decision is
        expensive or irreversible, a benefits counselor, your hospital
        social worker, or an attorney is worth the call.
      </p>

      <div className="chips">
        {logisticsSections.map((s) => (
          <a className="chip" key={s.id} href={`#${s.id}`}>
            {s.title.split("—")[0].split(":")[0].trim()}
          </a>
        ))}
      </div>

      {logisticsSections.map((s) => (
        <div className="card" key={s.id} id={s.id}>
          <h2 style={{ marginTop: "0.2rem" }}>{s.title}</h2>
          <p>{s.intro}</p>
          <ul>
            {s.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          {s.script && (
            <>
              <h3 style={{ fontSize: "1rem" }}>{s.script.label}</h3>
              <div className="output-box">{s.script.text}</div>
            </>
          )}
          <h3 style={{ fontSize: "1rem" }}>Sources</h3>
          <ul className="small">
            {s.sources.map((src) => (
              <li key={src.url}>
                <a href={src.url} target="_blank" rel="noreferrer">
                  {src.name}
                </a>{" "}
                — {src.note}
              </li>
            ))}
          </ul>
        </div>
      ))}

      <p className="small">
        The medical half of the workload lives in{" "}
        <Link href="/life-at-home">Life at Home</Link>; the daily record in
        the <Link href="/tracker">Tracker</Link>; another center&apos;s read
        in <Link href="/second-opinion">Second Opinion</Link>. If you only
        do one thing from this page: call the hospital social worker. It is
        the one call that makes the other six topics smaller.
      </p>
    </div>
  );
}
