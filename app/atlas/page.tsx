import Link from "next/link";
import { atlasNodes } from "@/lib/atlas";

export default function AtlasPage() {
  const sections: { name: string; nodes: typeof atlasNodes }[] = [];
  for (const node of atlasNodes) {
    let group = sections.find((s) => s.name === node.section);
    if (!group) {
      group = { name: node.section, nodes: [] };
      sections.push(group);
    }
    group.nodes.push(node);
  }

  return (
    <article>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link> {" › "} The Atlas
      </nav>
      <h1>The Atlas — the whole road, mapped</h1>
      <p className="lede">
        Every topic a brain tumor diagnosis brings up, in the order families
        usually meet it: the questions at the start, the diagnosis path, the
        types and grades, the treatments, and the words nobody explains. Pick
        where you are — each stop is written in plain words.
      </p>

      {sections.map((section) => (
        <section key={section.name}>
          <h2>{section.name}</h2>
          <div>
            {section.nodes.map((node) => (
              <div className="card" key={node.id}>
                <h3>
                  <Link href={`/node/${node.id}`}>{node.title}</Link>
                </h3>
                <p>{node.intro}</p>
              </div>
            ))}
          </div>
        </section>
      ))}

      <p>
        Looking for the step-by-step version instead?{" "}
        <Link href="/journey">The Journey</Link> walks the same road in order,
        one decision at a time.
      </p>
    </article>
  );
}
