"use client";

import { useEffect, useMemo, useState } from "react";
import { glossary, glossaryCategories, termSlug } from "@/lib/data";
import { StarButton } from "@/components/StarButton";

export default function GlossaryPage() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string>("");

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const terms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return glossary.filter((t) => {
      if (cat && t.cat !== cat) return false;
      if (!q) return true;
      return (
        t.term.toLowerCase().includes(q) ||
        t.aka.some((a) => a.toLowerCase().includes(q)) ||
        t.short.toLowerCase().includes(q)
      );
    });
  }, [query, cat]);

  return (
    <div>
      <h1>Glossary — {glossary.length} words, in plain language</h1>
      <p className="lede">
        Every word here was written and reviewed by hand: what it means, why
        it matters, and what to ask. Search by the word — or by the name you
        heard it called.
      </p>
      <input
        type="search"
        placeholder="Search a word or an alias — try 'TMZ'"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search the glossary"
      />
      <div className="chips">
        <button
          className={cat === "" ? "chip on" : "chip"}
          onClick={() => setCat("")}
        >
          All categories
        </button>
        {glossaryCategories.map((c) => (
          <button
            key={c}
            className={cat === c ? "chip on" : "chip"}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="small">
        Showing {terms.length} of {glossary.length} terms.
      </p>
      {terms.map((t) => (
        <div className="card" key={t.term} id={termSlug(t.term)}>
          <StarButton
            fav={{
              kind: "term",
              id: t.term,
              label: t.term,
              href: `/glossary#${termSlug(t.term)}`,
            }}
          />
          <span className="kind-tag">{t.cat}</span>
          <h3>{t.term}</h3>
          {t.aka.length > 0 && (
            <p className="small">Also called: {t.aka.join(", ")}</p>
          )}
          <p>
            <strong>{t.short}</strong>
          </p>
          <p>{t.plain}</p>
          <p>
            <em>Why it matters:</em> {t.matters}
          </p>
          {t.ask.length > 0 && (
            <div className="questions">
              <h3>Questions to ask</h3>
              <ul>
                {t.ask.map((q, i) => (
                  <li key={i}>{q}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ))}
      {terms.length === 0 && (
        <p className="notice">
          No match in the library. Try{" "}
          <a href="/plain-words">Plain Words</a> — Ember can explain words the
          library does not cover yet.
        </p>
      )}
    </div>
  );
}
