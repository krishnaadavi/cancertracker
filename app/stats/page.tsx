import Link from "next/link";
import { headlineStats, typeStats, contextStats, statSources } from "@/lib/stats";
import { ShareButton } from "@/components/ShareButton";

export const metadata = {
  title: "Brain Tumor Statistics",
  description:
    "US brain tumor numbers in plain language: malignant vs benign, common types, and survival context — from ACS, CBTRUS, and NCI.",
};

function StatCards({ items }: { items: typeof headlineStats }) {
  return (
    <div className="grid">
      {items.map((s) => (
        <div className="card" key={s.label}>
          <p style={{ fontSize: "1.9rem", fontWeight: "bold", margin: "0.1rem 0", color: "var(--green-800)" }}>
            {s.value}
          </p>
          <p>
            <strong>{s.label}</strong>
          </p>
          <p>{s.means}</p>
          <p className="small">Source: {s.source}</p>
        </div>
      ))}
    </div>
  );
}

export default function StatsPage() {
  return (
    <div>
      <h1>The numbers, in plain words</h1>
      <p className="lede">
        Problem: the first number a family Googles — “about 24,000 brain
        tumors a year” — quietly counts only the malignant ones, and makes
        this community look four times smaller than it is. Here are the real
        US figures, what each one actually means, and where it came from.
      </p>
      <p>
        <ShareButton title="Brain Tumor Statistics — Brain Cancer Navigator" />
      </p>
      <p className="notice">
        Statistics describe populations, not people. No number on this page
        predicts what will happen to you or your family member — type, grade,
        markers, age, and your team&apos;s judgment are what shape an
        individual path. This page is general information, not medical advice.
      </p>

      <h2>How many people, each year?</h2>
      <StatCards items={headlineStats} />

      <h2>Which types are most common?</h2>
      <StatCards items={typeStats} />
      <p className="small">
        Walk the paths for the common types:{" "}
        <Link href="/node/type-glioblastoma">Glioblastoma</Link> ·{" "}
        <Link href="/node/type-glioma">Glioma</Link> ·{" "}
        <Link href="/node/type-meningioma">Meningioma</Link> ·{" "}
        <Link href="/node/type-brain-mets">Brain metastases</Link> (tumors that
        spread to the brain from elsewhere are counted separately from the
        primary tumors above).
      </p>

      <h2>Age, sex, and survival — read carefully</h2>
      <StatCards items={contextStats} />

      <h2>Sources</h2>
      <div className="grid">
        {statSources.map((s) => (
          <div className="card" key={s.name}>
            <h3>{s.name}</h3>
            <p>{s.note}</p>
            <p>
              <a href={s.url} target="_blank" rel="noreferrer">
                Source →
              </a>
            </p>
          </div>
        ))}
      </div>
      <p className="small">
        Figures checked November 25, 2026. Estimates are revised annually —
        if a source above now shows a newer year, the newer figure supersedes
        the one quoted here. Where programs that treat these tumors are
        listed: <Link href="/centers">Centers &amp; Specialists</Link>. Where
        families talk about living with them:{" "}
        <Link href="/community">Community</Link>.
      </p>
    </div>
  );
}
