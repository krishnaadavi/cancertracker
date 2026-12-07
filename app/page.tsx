"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { atlasNodes } from "@/lib/atlas";
import { guides } from "@/lib/data";
import { usePrefs } from "@/lib/local";
import { DOORS, SITUATIONS } from "@/lib/site";
import { headlineStats } from "@/lib/stats";

const DAILY = [
  {
    href: "/tracker",
    title: "Tracker — the daily record",
    line: "Seizures, medicines and steroid tapers, symptoms — logged in 30 seconds a day, kept only on your device, ready to show the care team.",
  },
  {
    href: "/family-update",
    title: "Family Update — say it once",
    line: "Compose one clear update — what happened, what it means, what is next — and copy it to every group chat instead of repeating the hardest news.",
  },
  {
    href: "/anatomy",
    title: "Anatomy — the brain, visual",
    line: "Tap a part of the brain and see what it does — and why a tumor there changes memory, speech, mood, or movement the way it does.",
  },
];

const TRUST = [
  {
    title: "Sources cited",
    line: "Statistics come from the American Cancer Society, CBTRUS, and NCI; centers link to official program pages; research is graded with its studies named.",
  },
  {
    title: "Your records stay yours",
    line: "What you save and track stays in this browser, on this device. Signing in is optional — it saves a copy to your account so your road follows you between devices, and nothing requires it. Text you paste into an AI tool is sent to the model once, to answer; it is not kept.",
  },
  {
    title: "AI is labeled",
    line: "Curated explanations come first. Where Muse Ember writes an answer, the page says so, plainly.",
  },
  {
    title: "Not medical advice",
    line: "This site explains information. Your care team's guidance always wins — and the red flags page says when to stop reading and call.",
  },
];

const DOOR_PREVIEW_COUNT = 4;

export default function Home() {
  const router = useRouter();
  const [said, setSaid] = useState("");
  const [expandedDoors, setExpandedDoors] = useState<Record<string, boolean>>({});
  const { prefs } = usePrefs();
  const myGuide = guides.find((g) => g.id === prefs.tumorType);
  const myTypeNode = atlasNodes.find((n) => n.guideId === prefs.tumorType);
  const myGradeNode = prefs.grade
    ? atlasNodes.find((n) => n.id === `grade-${prefs.grade}`)
    : undefined;

  const expandableDoors = DOORS.filter((d) => d.links.length > DOOR_PREVIEW_COUNT);
  const allDoorsExpanded = expandableDoors.every((d) => expandedDoors[d.id]);

  function toggleAllDoors() {
    if (allDoorsExpanded) {
      setExpandedDoors({});
    } else {
      const next: Record<string, boolean> = {};
      for (const d of expandableDoors) next[d.id] = true;
      setExpandedDoors(next);
    }
  }

  function explainSaid(e: React.FormEvent) {
    e.preventDefault();
    const q = said.trim();
    if (q) router.push(`/plain-words?q=${encodeURIComponent(q)}`);
  }

  return (
    <div>
      {/* ---------- Hero: the problem and the value, on its face ---------- */}
      <section className="hero">
        <span className="kind-tag">For patients, caregivers &amp; family</span>
        <h1>
          A brain tumor diagnosis is a long road. This is the navigator for
          all of it.
        </h1>
        <p className="lede">
          The diagnosis arrives in medical language, with decisions you have
          never faced and a life at home that changes overnight. This is the
          one place that walks <strong>all of it</strong> with you — the
          words, the brain, the decisions, the treatment weeks, the centers
          and trials, the research, and daily life — in plain language, free,
          no account needed.
        </p>

        <form onSubmit={explainSaid} className="hero-search">
          <label htmlFor="hero-said">Type what the doctor said</label>
          <div className="hero-search-row">
            <input
              id="hero-said"
              type="text"
              aria-label="A word or line from a report to explain in plain words"
              value={said}
              onChange={(e) => setSaid(e.target.value)}
              placeholder="e.g. “ring-enhancing lesion with peritumoral edema”"
            />
            <button className="btn" type="submit" disabled={!said.trim()}>
              Explain it plainly
            </button>
          </div>
          <p className="small">
            A word, a phrase, a line from a report — answered from a curated
            library first, Muse Ember (our AI model) second, always labeled.
            How the AI is graded:{" "}
            <Link href="/report-card">the AI Report Card</Link>.
          </p>
        </form>

        <p className="hero-ctas">
          <Link className="btn secondary" href="/atlas">
            Walk the pathway atlas →
          </Link>{" "}
          <Link className="btn secondary" href="#doors">
            See everything on this site →
          </Link>
        </p>
      </section>

      {/* ---------- Personalized return visit ---------- */}
      {(myGuide || myGradeNode) && (
        <div className="card" style={{ borderColor: "var(--green-700)" }}>
          <span className="kind-tag">Welcome back — your situation</span>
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

      {/* ---------- Start where you are (moved up: it is the router) ---------- */}
      <section>
        <h2>Start where you are</h2>
        <p className="lede">
          Not by feature — by situation. Pick the one that sounds like today.
        </p>
        <div className="grid two">
          {SITUATIONS.map((s) => (
            <div key={s.title} className="card situation-card">
              <h3>{s.title}</h3>
              <p>{s.line}</p>
              <ul className="door-links">
                {s.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href}>{l.label} →</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Red flags (moved up: safety before directory) ---------- */}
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

      {/* ---------- The journey rail ---------- */}
      <section>
        <h2>The road, in order</h2>
        <p className="lede">
          It starts the moment symptoms won&apos;t quit — and it is a long
          road. Here it is as one line of boxes; the full map, with the
          branches, is on <Link href="/journey">The Journey</Link>.
        </p>
        <div className="jrail">
          <Link href="/journey">
            <span className="jr-n">1</span>
            <span className="jr-t">First signs, first scan</span>
            <span className="jr-x">Push for the scan, decode the report, see it plainly</span>
          </Link>
          <span className="jr-arrow" aria-hidden="true">→</span>
          <Link href="/start">
            <span className="jr-n">2</span>
            <span className="jr-t">Name it</span>
            <span className="jr-x">Tissue, type, grade — the first two weeks</span>
          </Link>
          <span className="jr-arrow" aria-hidden="true">→</span>
          <Link href="/journey">
            <span className="jr-n">3</span>
            <span className="jr-t">Choose the first move</span>
            <span className="jr-x">Surgery, LITT, radiation — each unlocks its own next boxes</span>
          </Link>
          <span className="jr-arrow" aria-hidden="true">→</span>
          <Link href="/life-at-home">
            <span className="jr-n">4</span>
            <span className="jr-t">Live the treatment</span>
            <span className="jr-x">Home care, medicines, the daily tracker</span>
          </Link>
          <span className="jr-arrow" aria-hidden="true">→</span>
          <Link href="/journey">
            <span className="jr-n">5</span>
            <span className="jr-t">Between scans</span>
            <span className="jr-x">Follow-up MRIs, checkpoints, the long stretches</span>
          </Link>
        </div>
      </section>

      {/* ---------- The four doors ---------- */}
      <section id="doors">
        <div className="doors-header">
          <h2>Everything here, through four doors</h2>
          <button
            type="button"
            className="doors-expand-all"
            aria-expanded={allDoorsExpanded}
            onClick={toggleAllDoors}
          >
            {allDoorsExpanded ? "Show fewer" : "View all"}
          </button>
        </div>
        <div className="grid two">
          {DOORS.map((door) => {
            const hasMore = door.links.length > DOOR_PREVIEW_COUNT;
            const isExpanded = !!expandedDoors[door.id];
            const visibleLinks = isExpanded
              ? door.links
              : door.links.slice(0, DOOR_PREVIEW_COUNT);
            const hiddenCount = door.links.length - DOOR_PREVIEW_COUNT;
            return (
              <div key={door.id} className="card door-card">
                <div className="door-card-head">
                  <span className="kind-tag">{door.title}</span>
                  <span className="small door-count">
                    {door.links.length} pages
                  </span>
                </div>
                <p className="door-promise">{door.promise}</p>
                <ul className="door-links">
                  {visibleLinks.map((l) => (
                    <li key={l.href + l.label}>
                      <Link href={l.href}>
                        <strong>{l.label}</strong>
                      </Link>
                      <span className="small"> — {l.blurb}</span>
                    </li>
                  ))}
                </ul>
                {hasMore && (
                  <button
                    type="button"
                    className="door-toggle"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedDoors((prev) => ({
                        ...prev,
                        [door.id]: !prev[door.id],
                      }))
                    }
                  >
                    {isExpanded
                      ? `Show fewer in ${door.title}`
                      : `View all ${door.links.length} in ${door.title} (+${hiddenCount} more)`}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------- Daily use ---------- */}
      <section>
        <h2>Built to be opened every day</h2>
        <div className="grid three">
          {DAILY.map((d) => (
            <div key={d.href} className="card daily-card">
              <h3>
                <Link href={d.href}>{d.title}</Link>
              </h3>
              <p>{d.line}</p>
              <Link href={d.href} className="go">
                Open →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Stats strip ---------- */}
      <section className="stats-strip" aria-label="Brain tumor numbers">
        <div className="stats-strip-grid">
          {headlineStats.slice(0, 3).map((s) => (
            <div key={s.label} className="stat-cell">
              <p className="stat-value">{s.value}</p>
              <p className="small">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="small">
          The headline number counts only malignant tumors — the whole
          community is about four times bigger.{" "}
          <Link href="/stats">
            <strong>See the numbers, in plain words →</strong>
          </Link>{" "}
          Sources: American Cancer Society (2026 estimates) and CBTRUS
          Statistical Report 2025.
        </p>
      </section>

      {/* ---------- Trust ---------- */}
      <section>
        <h2>Why you can trust this page</h2>
        <div className="grid two">
          {TRUST.map((t) => (
            <div key={t.title} className="card trust-card">
              <h3>{t.title}</h3>
              <p>{t.line}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- The Atlas: a card, not an embed (the map has its own page) ---------- */}
      <section>
        <div className="card">
          <span className="kind-tag">The deep map</span>
          <h2 style={{ marginTop: "0.4rem" }}>The pathway atlas</h2>
          <p>
            Every brain tumor has a path. The Atlas draws the whole road —
            questions, tumor types, grades, decisions, treatments, and the
            turns that come off each one — as one branching map in plain
            language, every node ending with questions worth asking the
            care team.
          </p>
          <p>
            <Link className="btn" href="/atlas">
              Open the Atlas →
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
