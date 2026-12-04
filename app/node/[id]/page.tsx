import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { atlasById, atlasNodes } from "@/lib/atlas";
import { guides, termBySlug, termSlug } from "@/lib/data";
import { StarButton } from "@/components/StarButton";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return atlasNodes.map((n) => ({ id: n.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const node = atlasById.get(id);
  if (!node) return {};
  return {
    title: node.title,
    description: node.intro,
    alternates: { canonical: `/node/${node.id}` },
  };
}

export default async function NodePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const node = atlasById.get(id);
  if (!node) notFound();
  const guide = node.guideId
    ? guides.find((g) => g.id === node.guideId)
    : undefined;

  return (
    <article>
      <JsonLd
        data={medicalPageJsonLd({
          path: `/node/${node.id}`,
          name: `${node.title} — Brain Cancer Navigator`,
          description: node.intro,
        })}
      />
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Explore</Link> {" › "} {node.section} {" › "} {node.title}
      </nav>
      <StarButton
        fav={{
          kind: "node",
          id: node.id,
          label: node.title,
          href: `/node/${node.id}`,
        }}
      />
      <span className="kind-tag">{node.kind.replace("-", " ")}</span>
      <h1>{node.title}</h1>
      <p className="lede">{node.intro}</p>

      {node.body.map((para, i) => (
        <p key={i}>{para}</p>
      ))}

      {node.phases && (
        <>
          <h2>The usual sequence</h2>
          <ol className="phases">
            {node.phases.map((ph, i) => (
              <li key={i}>{ph}</li>
            ))}
          </ol>
        </>
      )}

      {node.recovery && (
        <>
          <h2>Recovery</h2>
          <p>{node.recovery}</p>
        </>
      )}

      {node.risks && (
        <>
          <h2>Risks, in plain language</h2>
          <ul>
            {node.risks.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </>
      )}

      {guide && (
        <div className="card">
          <h3>The one-page brief: {guide.name}</h3>
          <p>{guide.whatItMeans}</p>
          <Link href={`/my-page#${guide.id}`} className="btn secondary">
            Open the full brief on My Page →
          </Link>
        </div>
      )}

      <div className="questions">
        <h3>Questions to ask the care team</h3>
        <ul>
          {node.questions.map((q, i) => (
            <li key={i}>{q}</li>
          ))}
        </ul>
      </div>

      {node.terms.length > 0 && (
        <>
          <h2>Words on this page</h2>
          <div className="chips">
            {node.terms.map((t) => {
              const term = termBySlug(termSlug(t));
              if (!term) return null;
              return (
                <Link
                  key={t}
                  className="chip"
                  href={`/glossary#${termSlug(term.term)}`}
                >
                  {term.term}
                </Link>
              );
            })}
          </div>
        </>
      )}

      {node.links.length > 0 && (
        <>
          <h2>What can branch from here</h2>
          <div className="chips">
            {node.links.map((l) => (
              <Link key={l.to} className="chip" href={`/node/${l.to}`}>
                {l.label} →
              </Link>
            ))}
          </div>
        </>
      )}

      {node.reading && (
        <>
          <h2>Go deeper</h2>
          <ul>
            {node.reading.map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noreferrer">
                  {r.label}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}

      <p className="small" style={{ marginTop: "1.5rem" }}>
        <Link href="/">← Back to Explore</Link> · Pathways describe what
        commonly happens and what teams commonly discuss — never a prediction
        for a specific person.
      </p>
    </article>
  );
}
