"use client";

import { useState } from "react";
import Link from "next/link";
import { brainParts } from "@/lib/anatomy";
import { ShareButton } from "@/components/ShareButton";

// Original schematic side-view diagram, drawn in code for this site.
// It is a teaching sketch — proportions are simplified on purpose and
// it is not a medical image of any person.
const SHAPES: Record<string, { d?: string; ellipse?: [number, number, number, number] }> = {
  frontal: { d: "M72 158 C64 96 112 54 178 56 C186 56 190 66 189 84 L186 168 C140 190 96 186 72 158 Z" },
  "motor-sensory": { d: "M189 62 C200 60 210 66 209 84 L206 168 C198 172 190 172 186 168 L189 84 Z" },
  parietal: { d: "M209 62 C246 40 306 46 330 78 L322 132 C286 118 244 116 209 128 Z" },
  occipital: { d: "M330 78 C362 96 368 148 344 180 C334 192 324 186 322 168 L322 132 C324 110 326 92 330 78 Z" },
  temporal: { d: "M120 196 C150 168 286 158 324 172 C330 196 306 230 258 236 C196 242 138 228 120 196 Z" },
  ventricles: { d: "M214 132 C232 116 272 116 282 130 C272 138 262 140 254 136 C258 148 246 158 228 156 C212 154 204 144 214 132 Z" },
  cerebellum: { ellipse: [302, 262, 58, 26] },
  brainstem: { d: "M238 208 L266 208 C264 236 262 262 268 292 L240 292 C246 262 240 236 238 208 Z" },
};

export default function AnatomyPage() {
  const [selectedId, setSelectedId] = useState("frontal");
  const part = brainParts.find((p) => p.id === selectedId) ?? brainParts[0];

  return (
    <div>
      <h1>The brain, in plain words</h1>
      <p className="lede">
        Problem: reports name places — frontal lobe, ventricles, corpus
        callosum — as if everyone can picture them, and nobody hands the
        family a map. This page is the map: tap a part of the brain and get
        what it does, and what you may notice at home when a tumor or its
        treatment affects it. Where a tumor sits explains a great deal of
        what a family sees.
      </p>
      <p>
        <ShareButton title="The Brain, in Plain Words — Brain Cancer Navigator" />
      </p>
      <p className="notice">
        The diagram is an original schematic drawn for this site —
        simplified on purpose, not a scan and not any person&apos;s brain.
        Brains vary; your team&apos;s description of your family
        member&apos;s scans is the accurate one. General information, not
        medical advice.
      </p>

      <div className="anatomy-wrap">
        <div>
          <svg
            viewBox="0 0 420 320"
            role="img"
            aria-label="Schematic side view of the brain with selectable regions"
            className="brain-svg"
          >
            {brainParts
              .filter((p) => p.id !== "corpus-callosum" && SHAPES[p.id])
              .map((p) => {
                const s = SHAPES[p.id];
                const common = {
                  fill: p.color,
                  stroke: selectedId === p.id ? "#0c231c" : "#f7f2e4",
                  strokeWidth: selectedId === p.id ? 4 : 2,
                  opacity: selectedId === p.id ? 1 : 0.72,
                  onClick: () => setSelectedId(p.id),
                  style: { cursor: "pointer" } as React.CSSProperties,
                };
                return s.ellipse ? (
                  <ellipse key={p.id} cx={s.ellipse[0]} cy={s.ellipse[1]} rx={s.ellipse[2]} ry={s.ellipse[3]} {...common}>
                    <title>{p.name}</title>
                  </ellipse>
                ) : (
                  <path key={p.id} d={s.d} {...common}>
                    <title>{p.name}</title>
                  </path>
                );
              })}
            {/* Corpus callosum: an arc over the ventricles */}
            <path
              d="M206 128 C228 104 282 102 300 124"
              fill="none"
              stroke={brainParts.find((p) => p.id === "corpus-callosum")!.color}
              strokeWidth={selectedId === "corpus-callosum" ? 13 : 9}
              strokeLinecap="round"
              opacity={selectedId === "corpus-callosum" ? 1 : 0.75}
              style={{ cursor: "pointer" }}
              onClick={() => setSelectedId("corpus-callosum")}
            >
              <title>Corpus callosum</title>
            </path>
            {/* Cerebellum stripes */}
            <path d="M258 252 C282 244 326 244 348 254 M256 264 C284 256 328 256 350 266" stroke="#f7f2e4" strokeWidth="2" fill="none" pointerEvents="none" />
            <text x="86" y="118" className="brain-label">Frontal</text>
            <text x="238" y="86" className="brain-label">Parietal</text>
            <text x="196" y="212" className="brain-label">Temporal</text>
            <text x="316" y="140" className="brain-label">Occip.</text>
            <text x="272" y="266" className="brain-label">Cerebellum</text>
            <text x="196" y="306" className="brain-label">Brainstem ↓</text>
            <text x="30" y="30" className="brain-face">← face</text>
            <text x="330" y="30" className="brain-face">back →</text>
          </svg>
          <div className="chips" aria-label="Choose a brain part">
            {brainParts.map((p) => (
              <button key={p.id} className={`chip ${selectedId === p.id ? "on" : ""}`} onClick={() => setSelectedId(p.id)}>
                {p.name}
              </button>
            ))}
          </div>
        </div>

        <div className="card" aria-live="polite">
          <span className="kind-tag" style={{ borderColor: part.color, color: part.color }}>
            {part.plainName}
          </span>
          <h2 style={{ marginTop: "0.5rem" }}>{part.name}</h2>
          <h3>What it does</h3>
          <p>{part.does}</p>
          <h3>What families may notice</h3>
          <ul>
            {part.notice.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <p className="notice">{part.familyNote}</p>
          <div className="chips">
            {part.links.map((l) => (
              <Link className="chip" key={l.href + l.label} href={l.href}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <p className="small">
        Pair this map with the words: <Link href="/glossary">Glossary</Link> ·
        the paths a tumor here can take: <Link href="/">Explore the Atlas</Link> ·
        changes you are seeing at home: <Link href="/life-at-home">Life at Home</Link> ·
        a picture from your own scan, explained the same way: <Link href="/plain-pictures">Plain Pictures</Link>.
      </p>
    </div>
  );
}
