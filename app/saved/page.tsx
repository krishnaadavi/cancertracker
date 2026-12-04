"use client";

import Link from "next/link";
import { GRADES, ROLES, TUMOR_TYPES } from "@/lib/data";
import { useFavorites, usePrefs } from "@/lib/local";
import { DataBackup } from "@/components/DataBackup";
import { useState } from "react";

export default function SavedPage() {
  const { favorites, toggle, clear: clearFavs } = useFavorites();
  const { prefs, save, clear: clearPrefs } = usePrefs();
  const [role, setRole] = useState("");
  const [tumorType, setTumorType] = useState("");
  const [grade, setGrade] = useState("");
  const [savedNote, setSavedNote] = useState(false);

  const groups: { label: string; kind: string }[] = [
    { label: "Pathways", kind: "node" },
    { label: "Words", kind: "term" },
    { label: "Trials", kind: "trial" },
    { label: "Guides", kind: "guide" },
  ];

  function openPrefsEditor() {
    setRole(prefs.role);
    setTumorType(prefs.tumorType);
    setGrade(prefs.grade);
  }

  return (
    <div>
      <h1>Saved — on this device</h1>
      <p className="lede">
        Saved in this browser, on this device. If you sign in, a copy is
        saved to your account too, so your saved pages follow you — your
        choice, never required. Star anything you want to find again: a
        pathway, a word, a trial, a guide.
      </p>

      {favorites.length === 0 && (
        <p className="notice">
          Nothing saved yet. Tap ☆ Save on anything you want to find again —
          a pathway, a word, a trial.
        </p>
      )}
      {groups.map((g) => {
        const items = favorites.filter((f) => f.kind === g.kind);
        if (items.length === 0) return null;
        return (
          <section key={g.kind}>
            <h2>{g.label}</h2>
            {items.map((f) => (
              <div className="card" key={`${f.kind}-${f.id}`}>
                <button
                  className="star-btn active"
                  onClick={() => toggle(f)}
                  aria-label={`Remove ${f.label} from saved`}
                >
                  ★ Saved
                </button>
                {f.href.startsWith("http") ? (
                  <a href={f.href} target="_blank" rel="noreferrer">
                    <strong>{f.label}</strong>
                  </a>
                ) : (
                  <Link href={f.href}>
                    <strong>{f.label}</strong>
                  </Link>
                )}
              </div>
            ))}
          </section>
        );
      })}

      <h2>Settings — about your situation</h2>
      <p>
        Set this once and the app meets you where you are: My Page opens on
        your guide, Trials opens filtered to your type, and Explore leads
        with your path. Stored on this device only, like everything on this
        page. Nothing here ever hides or gates content.
      </p>
      <div className="card">
        <p className="small">
          Current:{" "}
          {prefs.role || prefs.tumorType || prefs.grade
            ? [
                prefs.role,
                TUMOR_TYPES.find((t) => t.id === prefs.tumorType)?.label,
                prefs.grade ? `Grade ${prefs.grade}` : "",
              ]
                .filter(Boolean)
                .join(" · ")
            : "not set yet"}
        </p>
        <label htmlFor="role">I am…</label>
        <select
          id="role"
          value={role}
          onFocus={openPrefsEditor}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="">Choose…</option>
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {r === "Patient"
                ? "I am the patient"
                : r === "Caregiver"
                  ? "I am family or a caregiver"
                  : "I am a friend"}
            </option>
          ))}
        </select>
        <label htmlFor="ttype">Tumor type</label>
        <select
          id="ttype"
          value={tumorType}
          onChange={(e) => setTumorType(e.target.value)}
        >
          <option value="">Choose…</option>
          {TUMOR_TYPES.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </select>
        <label htmlFor="grade">Grade, if known</label>
        <select
          id="grade"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
        >
          <option value="">Choose…</option>
          {GRADES.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
        <button
          className="btn"
          onClick={() => {
            save({ role, tumorType, grade });
            setSavedNote(true);
          }}
        >
          Save my situation
        </button>
        {savedNote && <p className="small">Saved on this device.</p>}
      </div>

      <h2>Clear this device</h2>
      <p>
        Remove everything saved on this device — favorites and your
        situation — in one step.
      </p>
      <button
        className="btn secondary"
        onClick={() => {
          if (
            window.confirm(
              "Clear everything saved on this device — favorites and your situation?"
            )
          ) {
            clearFavs();
            clearPrefs();
            setRole("");
            setTumorType("");
            setGrade("");
          }
        }}
      >
        Clear everything saved on this device
      </button>

      <DataBackup />
    </div>
  );
}
