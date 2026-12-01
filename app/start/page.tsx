"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { guides, questionBank, termSlug, GRADES, DISCLAIMER } from "@/lib/data";
import { recordsNeeded } from "@/lib/second-opinion";
import { usePrefs, useStoredState } from "@/lib/local";

export default function StartPage() {
  const { prefs, save } = usePrefs();
  const [selected, setSelected] = useState<string>("");
  const [grade, setGrade] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const { value: recordsChecked, save: saveRecords } = useStoredState<
    Record<string, boolean>
  >("ct-start-records", {});
  const { value: questionsChecked, save: saveQuestions } = useStoredState<
    Record<string, boolean>
  >("ct-start-questions", {});

  useEffect(() => {
    if (!selected && prefs.tumorType) setSelected(prefs.tumorType);
    if (!grade && prefs.grade) setGrade(prefs.grade);
  }, [prefs.tumorType, prefs.grade, selected, grade]);

  const guide = useMemo(
    () => guides.find((g) => g.id === selected) ?? null,
    [selected]
  );

  const diagnosisTopic = questionBank.find((t) => t.topic === "The diagnosis");
  const questionList = useMemo(() => {
    const fromGuide = guide ? guide.questions : [];
    const fromBank = diagnosisTopic ? diagnosisTopic.questions : [];
    return Array.from(new Set([...fromGuide, ...fromBank]));
  }, [guide, diagnosisTopic]);

  const recordsDone = recordsNeeded.filter(
    (_, i) => recordsChecked[String(i)]
  ).length;
  const questionsDone = questionList.filter(
    (q) => questionsChecked[q]
  ).length;

  function pickGuide(id: string) {
    setSelected(id);
    save({ ...prefs, tumorType: id, grade: grade || prefs.grade });
  }

  function pickGrade(g: string) {
    setGrade(g);
    save({ ...prefs, tumorType: selected || prefs.tumorType, grade: g });
  }

  async function copyQuestions() {
    const chosen = questionList.filter((q) => questionsChecked[q]);
    const list = chosen.length > 0 ? chosen : questionList;
    const text =
      `Questions for our appointment${guide ? ` — ${guide.name}` : ""}:\n\n` +
      list.map((q, i) => `${i + 1}. ${q}`).join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  }

  return (
    <div>
      <h1>Start Here — the first two weeks, in order</h1>
      <p className="lede">
        A diagnosis hands you a library when what you need is a sequence.
        This page is the sequence: six steps, in order, each one short. Do
        them across days, not in one sitting — and skip ahead whenever your
        situation does. Everything you check off is stored only on this
        device.
      </p>

      <p className="notice">
        Your progress so far: <strong>{recordsDone} of {recordsNeeded.length}</strong>{" "}
        records gathered · <strong>{questionsDone} of {questionList.length}</strong>{" "}
        questions picked for the appointment. Nothing here needs an account,
        and nothing leaves this device.
      </p>

      <h2>Step 1 — Name it, in plain words</h2>
      <p>
        Everything else hangs off two facts: the tumor type and its grade.
        Brain tumors are graded 1–4, not staged. Pick what your team told
        you — if you are not sure yet, that is normal at this point; the
        pathology report is what settles it, and you can come back and
        change this any time.
      </p>
      <div className="chips" role="tablist" aria-label="Tumor type">
        {guides.map((g) => (
          <button
            key={g.id}
            className={selected === g.id ? "chip on" : "chip"}
            onClick={() => pickGuide(g.id)}
          >
            {g.selector}
          </button>
        ))}
      </div>
      <div className="chips" role="tablist" aria-label="Grade">
        {GRADES.map((g) => (
          <button
            key={g}
            className={grade === g ? "chip on" : "chip"}
            onClick={() => pickGrade(g)}
          >
            {g === "Not sure" ? "Grade not sure" : `Grade ${g}`}
          </button>
        ))}
      </div>
      {guide ? (
        <article>
          <p className="notice">{guide.gradeNote}</p>
          <h3>What it means</h3>
          <p>{guide.whatItMeans}</p>
          <p>
            This is saved as your page now.{" "}
            <Link href={`/my-page#${guide.id}`}>
              Open your full one-page brief →
            </Link>
          </p>
        </article>
      ) : (
        <p className="notice">
          Pick a type above and this page personalizes itself — the words,
          the questions, and the trials all follow from it. Not sure of the
          words on your report?{" "}
          <Link href="/plain-words">Decode them in Plain Words →</Link>
        </p>
      )}

      <h2>Step 2 — Learn the words you will hear</h2>
      {guide ? (
        <>
          <p>
            These are the terms that will come up in appointments and
            reports for {guide.selector}. Tap any of them for the plain
            explanation:
          </p>
          <div className="chips">
            {guide.wordsYoullHear.map((w) => (
              <Link key={w} className="chip" href={`/glossary#${termSlug(w)}`}>
                {w}
              </Link>
            ))}
          </div>
        </>
      ) : (
        <p>
          Once you pick a type in Step 1, the words that matter for it
          appear here. Meanwhile the full{" "}
          <Link href="/glossary">Glossary</Link> covers every term on this
          site, and <Link href="/plain-words">Plain Words</Link> decodes
          anything a doctor said, word for word.
        </p>
      )}
      <p>
        Got a scan image and no idea what you are looking at?{" "}
        <Link href="/plain-pictures">
          Plain Pictures gives you the orientation — never a diagnosis →
        </Link>
      </p>

      <h2>Step 3 — Gather your records</h2>
      <p>
        This is the step families control, and the one that most often
        stalls everything else — a second opinion, a trial, even a first
        appointment at a new center all wait on records. Start these
        requests now, in parallel; each one is a phone call or a portal
        message, and they take days to fulfill. Check them off as they
        arrive:
      </p>
      <div className="checklist">
        {recordsNeeded.map((r, i) => (
          <label key={i}>
            <input
              type="checkbox"
              checked={!!recordsChecked[String(i)]}
              onChange={(e) =>
                saveRecords((prev) => ({
                  ...prev,
                  [String(i)]: e.target.checked,
                }))
              }
            />
            <span>
              <strong>{r.item}.</strong> {r.detail}
            </span>
          </label>
        ))}
      </div>
      <p>
        Why each item matters, and how second opinions actually work:{" "}
        <Link href="/second-opinion">Second Opinion →</Link>
      </p>

      <div className="card">
        <h3>Doors that close — ask these before the moment passes</h3>
        <p>
          Most of this road can be revisited later. A few doors only open
          once, and each is worth one question, asked early:
        </p>
        <p>
          <strong>Before surgery:</strong>
        </p>
        <ul>
          <li>
            <strong>Can tumor tissue be saved (banked)?</strong> Some
            trials and personalized treatments — including vaccine
            approaches made from the patient&apos;s own tumor — can only
            use tissue saved from the operation. Tissue that is not saved
            cannot be recovered later.
          </li>
          <li>
            <strong>Will genomic profiling (NGS) be run on the tissue?</strong>{" "}
            Ask while the specimen is fresh in the lab&apos;s queue — see{" "}
            <Link href="/genes">Genes &amp; Markers</Link> for why it can
            change the plan.
          </li>
        </ul>
        <p>
          <strong>Before radiation or the first chemo:</strong>
        </p>
        <ul>
          <li>
            <strong>Are there trials we would qualify for only now?</strong>{" "}
            Some studies enroll only before radiation, or within a set
            number of weeks after surgery. If trials interest you, raise
            it at the first oncology meeting — not the third.
          </li>
          <li>
            <strong>What must happen before treatment starts?</strong>{" "}
            A baseline scan or labs that get missed can close a trial
            window or delay a start. Ask for the list in writing.
          </li>
          <li>
            <strong>Start the second opinion now, in parallel.</strong>{" "}
            Records take days to transfer; a second opinion runs alongside
            treatment planning, not instead of it.
          </li>
        </ul>
        <p className="small">
          None of these questions commits you to anything. They keep
          options alive until you and the care team decide.
        </p>
      </div>

      <h2>Step 4 — Walk in with questions</h2>
      <p>
        The first big appointment goes fast and covers a lot. Check the
        questions you want to bring — the list combines the questions for
        your tumor type with the diagnosis questions from the curated bank —
        then copy them to your phone or print them.
      </p>
      <div className="checklist">
        {questionList.map((q) => (
          <label key={q}>
            <input
              type="checkbox"
              checked={!!questionsChecked[q]}
              onChange={(e) =>
                saveQuestions((prev) => ({ ...prev, [q]: e.target.checked }))
              }
            />
            <span>{q}</span>
          </label>
        ))}
      </div>
      <p>
        <button className="btn" onClick={copyQuestions}>
          {copied
            ? "Copied ✓"
            : questionsDone > 0
              ? `Copy my ${questionsDone} questions`
              : "Copy all questions"}
        </button>{" "}
        <Link href="/my-page">Build a longer list by topic on My Page →</Link>
      </p>

      <h2>Step 5 — Know what cannot wait</h2>
      <p>
        Most of this road is scheduled. A few things are not: a seizure, a
        fever after surgery, a headache that keeps getting worse, new
        confusion. Those are call-the-team-now — or go in — not
        wait-for-the-appointment.
      </p>
      <p>
        <Link href="/red-flags">
          Read the Red Flags page now, while it is calm →
        </Link>{" "}
        It takes two minutes, and it is the page families are most glad
        they read early.
      </p>

      <h2>Step 6 — Tell people once, then set up the daily tools</h2>
      <div className="grid">
        <div className="card">
          <h3>Family Update</h3>
          <p>
            Compose one clear update — what happened, what it means, what
            is next — and copy it to every group chat instead of repeating
            the hardest news.
          </p>
          <p>
            <Link href="/family-update">Compose the update →</Link>
          </p>
        </div>
        <div className="card">
          <h3>Tracker</h3>
          <p>
            Seizures, medicines and steroid tapers, symptoms — logged in 30
            seconds a day, kept only on this device, ready to show the care
            team.
          </p>
          <p>
            <Link href="/tracker">Start the tracker →</Link>
          </p>
        </div>
        <div className="card">
          <h3>Connect</h3>
          <p>
            Find people who have been through the same tumor, grade, and
            road — and read the questions families actually ask.
          </p>
          <p>
            <Link href="/connect">Find your people →</Link>
          </p>
        </div>
        <div className="card">
          <h3>Week two: the wider map</h3>
          <p>
            When the first days settle: check{" "}
            <Link href="/trials">live trials</Link>, look at{" "}
            <Link href="/centers">centers &amp; specialists</Link>, and walk
            the <Link href="/#atlas">Pathway Atlas</Link> for the road
            ahead.
          </p>
        </div>
      </div>

      <p className="disclaimer">{DISCLAIMER}</p>
    </div>
  );
}
