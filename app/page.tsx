"use client";

import Link from "next/link";
import { atlasNodes, atlasSections } from "@/lib/atlas";
import { guides } from "@/lib/data";
import { usePrefs } from "@/lib/local";
import { StarButton } from "@/components/StarButton";

export default function ExploreHome() {
  const { prefs } = usePrefs();
  const myGuide = guides.find((g) => g.id === prefs.tumorType);
  const myTypeNode = atlasNodes.find((n) => n.guideId === prefs.tumorType);
  const myGradeNode = prefs.grade
    ? atlasNodes.find((n) => n.id === `grade-${prefs.grade}`)
    : undefined;

  return (
    <div>
      <h1>Every brain tumor has a path. Walk it one branch at a time.</h1>
      <p className="lede">
        Start from a question, a tumor type, or a grade — then follow the
        branches: decisions, treatments, their phases, and the turns that can
        come off each one. Every page is plain language and ends with questions
        worth asking the care team.
      </p>

      {(myGuide || myGradeNode) && (
        <div className="card" style={{ borderColor: "var(--green-700)" }}>
          <span className="kind-tag">Start where you are</span>
          <h3>
            {myGuide ? myGuide.name : "Your situation"}
            {prefs.grade && prefs.grade !== "Not sure"
              ? ` · Grade ${prefs.grade}`
              : ""}
          </h3>
          <div className="chips">
            {myTypeNode && (
              <Link className="chip" href={`/node/${myTypeNode.id}`}>
                The {myGuide?.selector} pathway →
              </Link>
            )}
            {myGuide && (
              <Link className="chip" href={`/my-page#${myGuide.id}`}>
                Your one-page brief →
              </Link>
            )}
            {myGradeNode && (
              <Link className="chip" href={`/node/${myGradeNode.id}`}>
                The grade {prefs.grade} path →
              </Link>
            )}
          </div>
          <p className="small">
            Based on what you saved on this device. Change it any time on the{" "}
            <Link href="/saved">Saved page</Link>.
          </p>
        </div>
      )}

      <div className="card redflags-call">
        <h2 style={{ fontSize: "1.15rem" }}>Red flags — when to call now</h2>
        <p>
          A seizure, a fever after surgery, a headache that keeps getting
          worse, new confusion — some things should never wait for the next
          visit.{" "}
          <Link href="/red-flags">
            <strong>See the red flags page →</strong>
          </Link>
        </p>
      </div>

      {atlasSections.map((section) => {
        const nodes = atlasNodes.filter((n) => n.section === section);
        if (nodes.length === 0) return null;
        return (
          <section key={section}>
            <h2>{section}</h2>
            <div className="grid two">
              {nodes.map((n) => (
                <div key={n.id} className="card">
                  <StarButton
                    fav={{
                      kind: "node",
                      id: n.id,
                      label: n.title,
                      href: `/node/${n.id}`,
                    }}
                  />
                  <span className="kind-tag">{n.kind.replace("-", " ")}</span>
                  <h3>
                    <Link href={`/node/${n.id}`}>{n.title}</Link>
                  </h3>
                  <p>{n.intro}</p>
                  <Link href={`/node/${n.id}`} className="go">
                    Open →
                  </Link>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
