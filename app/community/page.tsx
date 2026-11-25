"use client";

import { useState } from "react";
import Link from "next/link";
import {
  COMMUNITY_CATEGORIES,
  communityThreads,
  communityVoices,
} from "@/lib/community";

const ANSWER_DISCLAIMER =
  "General information only — not medical advice. Your care team's guidance comes first; if anything here conflicts with what they told you, they are right and this page is background.";

export default function CommunityPage() {
  const [category, setCategory] = useState<string>("");
  const [form, setForm] = useState({
    name: "",
    contact: "",
    category: "Success stories",
    title: "",
    story: "",
    consent: false,
  });
  const [msg, setMsg] = useState("");

  const threads = communityThreads.filter(
    (t) => !category || t.category === category
  );

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    try {
      const res = await fetch("/api/community-submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Could not submit.");
      setMsg(
        "Thank you — your submission was received and is held for review. Nothing is published automatically; a story appears here only after review and with the name you chose."
      );
      setForm({
        name: "",
        contact: "",
        category: "Success stories",
        title: "",
        story: "",
        consent: false,
      });
    } catch (err: any) {
      setMsg(err.message);
    }
  }

  return (
    <div>
      <h1>Community — questions families actually ask</h1>
      <p className="lede">
        The same questions come up in every brain-tumor family group: what
        happens next, what the first week home is like, how anyone copes.
        This hub collects those questions by topic, with curated answers and
        links into the Atlas — so the answer is here at 2 a.m., not buried in
        a feed. It is not an open forum: v1 is curated on purpose, so nothing
        here is unreviewed medical advice from a stranger.
      </p>

      <div className="chips" role="tablist" aria-label="Filter by category">
        <button
          className={`chip ${category === "" ? "on" : ""}`}
          onClick={() => setCategory("")}
        >
          All topics
        </button>
        {COMMUNITY_CATEGORIES.map((c) => (
          <button
            key={c}
            className={`chip ${category === c ? "on" : ""}`}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {threads.map((t) => (
        <div className="card" key={t.id}>
          <span className="kind-tag">{t.category}</span>
          <h3>{t.question}</h3>
          <p className="small">
            <em>{t.promptNote}</em> Written as a topic prompt from patterns in
            family groups — not a quote from a real person.
          </p>
          {t.answer.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <p className="small">{ANSWER_DISCLAIMER}</p>
          <div className="chips">
            {t.links.map((l) => (
              <Link className="chip" key={l.href + l.label} href={l.href}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      ))}

      <h2>Success stories — shared by review, never auto-posted</h2>
      <p>
        This section is ready and honestly empty: we will not invent stories
        or put words in a real family&apos;s mouth. When a family chooses to
        share theirs, it is reviewed first and published only with their
        permission, under the name they pick. If you are a few steps ahead of
        someone else tonight, your story is the thing they are searching for.
      </p>

      <form className="card" onSubmit={submit}>
        <h3>Share your story — or a question for a future thread</h3>
        <label htmlFor="cname">Your name (first name is plenty)</label>
        <input
          id="cname"
          type="text"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <label htmlFor="ccontact">
          How we can reach you about review (never published)
        </label>
        <input
          id="ccontact"
          type="text"
          value={form.contact}
          onChange={(e) => setForm({ ...form, contact: e.target.value })}
          placeholder="Email or phone"
        />
        <label htmlFor="ccat">Category</label>
        <select
          id="ccat"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          {COMMUNITY_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <label htmlFor="ctitle">Title</label>
        <input
          id="ctitle"
          type="text"
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <label htmlFor="cstory">Your story or question</label>
        <textarea
          id="cstory"
          rows={6}
          required
          value={form.story}
          onChange={(e) => setForm({ ...form, story: e.target.value })}
        />
        <div className="checklist">
          <label>
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => setForm({ ...form, consent: e.target.checked })}
            />
            I understand my submission is reviewed before anything is
            published, and nothing is posted automatically.
          </label>
        </div>
        <button className="btn" type="submit">
          Submit for review
        </button>
        {msg && <p className="small">{msg}</p>}
      </form>

      <h2>Community voices — established support communities</h2>
      <p className="small">
        Curated links to real, staffed communities — not a live social feed,
        and no posts are scraped or quoted here.
      </p>
      <div className="grid">
        {communityVoices.map((v) => (
          <div className="card" key={v.name}>
            <h3>{v.name}</h3>
            <p>{v.note}</p>
            <p>
              <a href={v.url} target="_blank" rel="noreferrer">
                Visit →
              </a>
            </p>
          </div>
        ))}
      </div>
      <p className="small">
        Looking for a person, not a page? <Link href="/connect">Connect</Link>{" "}
        matches you by tumor type, grade, and role.
      </p>
    </div>
  );
}
