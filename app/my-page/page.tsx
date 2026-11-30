"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { guides, questionBank, termSlug } from "@/lib/data";
import { usePrefs, useStoredState } from "@/lib/local";
import { StarButton } from "@/components/StarButton";

export default function MyPage() {
  const { prefs } = usePrefs();
  const [selected, setSelected] = useState<string>("");
  const [topic, setTopic] = useState<string>(questionBank[0].topic);
  // Persisted (and synced on sign-in) so the Visit Brief can print the
  // exact questions the family checked off here.
  const { value: checked, save: setChecked } = useStoredState<
    Record<string, boolean>
  >("ct-my-questions", {});

  useEffect(() => {
    if (!selected && prefs.tumorType) setSelected(prefs.tumorType);
  }, [prefs.tumorType, selected]);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash && guides.some((g) => g.id === hash)) setSelected(hash);
  }, []);

  const guide = useMemo(
    () => guides.find((g) => g.id === selected) ?? null,
    [selected]
  );
  const activeTopic = questionBank.find((t) => t.topic === topic);

  return (
    <div>
      <h1>My Page — one page for your tumor type</h1>
      <p className="lede">
        Pick the tumor type and the page assembles itself: what it means, the
        words you will hear, the treatments usually discussed, and the
        questions worth asking. Brain tumors are graded 1–4, not staged — the
        page says so where it matters.
      </p>

      <div className="chips" role="tablist" aria-label="Tumor type">
        {guides.map((g) => (
          <button
            key={g.id}
            className={selected === g.id ? "chip on" : "chip"}
            onClick={() => setSelected(g.id)}
          >
            {g.selector}
          </button>
        ))}
      </div>

      {!guide && (
        <p className="notice">
          Choose a tumor type above — or set yours once on the{" "}
          <Link href="/saved">Saved page</Link> and this page will open on it
          every time.
        </p>
      )}

      {guide && (
        <article id={guide.id}>
          <StarButton
            fav={{
              kind: "guide",
              id: guide.id,
              label: guide.name,
              href: `/my-page#${guide.id}`,
            }}
          />
          <h2>{guide.name}</h2>
          <p className="notice">{guide.gradeNote}</p>
          <h3>What it means</h3>
          <p>{guide.whatItMeans}</p>
          <h3>Words you will hear</h3>
          <div className="chips">
            {guide.wordsYoullHear.map((w) => (
              <Link key={w} className="chip" href={`/glossary#${termSlug(w)}`}>
                {w}
              </Link>
            ))}
          </div>
          <h3>Treatments usually discussed</h3>
          <ul>
            {guide.treatmentsDiscussed.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
          <div className="questions">
            <h3>Questions to ask</h3>
            <ul>
              {guide.questions.map((q, i) => (
                <li key={i}>{q}</li>
              ))}
            </ul>
          </div>
          <p>
            {guide.trialsNote}{" "}
            <Link href={`/trials?type=${guide.id}`}>
              Search live trials for {guide.selector} →
            </Link>
          </p>
        </article>
      )}

      <h2>Build your appointment questions</h2>
      <p>
        Pick a topic and check the questions you want to bring. Your list is
        built from a curated bank of 35 questions across 7 topics.
      </p>
      <div className="chips">
        {questionBank.map((t) => (
          <button
            key={t.topic}
            className={topic === t.topic ? "chip on" : "chip"}
            onClick={() => setTopic(t.topic)}
          >
            {t.topic}
          </button>
        ))}
      </div>
      {activeTopic && (
        <div className="card checklist">
          {activeTopic.questions.map((q) => {
            const key = `${activeTopic.topic}::${q}`;
            return (
              <label key={key}>
                <input
                  type="checkbox"
                  checked={!!checked[key]}
                  onChange={(e) =>
                    setChecked((c) => ({ ...c, [key]: e.target.checked }))
                  }
                />
                {q}
              </label>
            );
          })}
        </div>
      )}
      {Object.values(checked).some(Boolean) && (
        <div className="card">
          <h3>Your list so far</h3>
          <ul>
            {Object.entries(checked)
              .filter(([, v]) => v)
              .map(([k]) => (
                <li key={k}>{k.split("::")[1]}</li>
              ))}
          </ul>
          <button
            className="btn secondary"
            onClick={() => {
              const text = Object.entries(checked)
                .filter(([, v]) => v)
                .map(([k]) => `• ${k.split("::")[1]}`)
                .join("\n");
              navigator.clipboard?.writeText(
                `Questions for our appointment\n${text}`
              );
            }}
          >
            Copy my list
          </button>
        </div>
      )}
    </div>
  );
}
