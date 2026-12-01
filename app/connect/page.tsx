"use client";

import { useCallback, useEffect, useState } from "react";
import { GRADES, ROLES, TUMOR_TYPES } from "@/lib/data";

interface Profile {
  id: string;
  display_name: string;
  role: string;
  tumor_type: string;
  grade: string;
  open_to: string;
  about: string;
  is_example: boolean;
}

const MY_PROFILE_KEY = "ct-my-profile";

export default function ConnectPage() {
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [typeFilter, setTypeFilter] = useState("");
  const [gradeFilter, setGradeFilter] = useState("");
  const [roleFilter, setRoleFilter] = useState("");

  const [form, setForm] = useState({
    displayName: "",
    role: "Caregiver",
    tumorType: "glioblastoma",
    grade: "",
    openTo: "both",
    about: "",
    contact: "",
  });
  const [mine, setMine] = useState<{ id: string; ownerToken: string } | null>(null);
  const [createMsg, setCreateMsg] = useState("");
  const [requests, setRequests] = useState<any[] | null>(null);
  const [reqMsg, setReqMsg] = useState<Record<string, string>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    const params = new URLSearchParams();
    if (typeFilter) params.set("type", typeFilter);
    if (gradeFilter) params.set("grade", gradeFilter);
    if (roleFilter) params.set("role", roleFilter);
    try {
      const res = await fetch(`/api/profiles?${params.toString()}`);
      const data = await res.json();
      setConfigured(data.configured);
      setProfiles(data.profiles ?? []);
    } catch {
      setConfigured(false);
    }
  }, [typeFilter, gradeFilter, roleFilter]);

  useEffect(() => {
    load();
    try {
      const raw = window.localStorage.getItem(MY_PROFILE_KEY);
      if (raw) setMine(JSON.parse(raw));
    } catch {}
  }, [load]);

  async function createProfile(e: React.FormEvent) {
    e.preventDefault();
    setCreateMsg("");
    try {
      const res = await fetch("/api/profiles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Could not create the profile.");
      const mineData = { id: data.id, ownerToken: data.ownerToken };
      setMine(mineData);
      try {
        window.localStorage.setItem(MY_PROFILE_KEY, JSON.stringify(mineData));
      } catch {}
      setCreateMsg(
        "Your profile is listed below. Keep this page's device — your owner token is stored on it, and it is how you send requests and read the ones sent to you."
      );
      load();
    } catch (err: any) {
      setCreateMsg(err.message);
    }
  }

  async function sendRequest(p: Profile) {
    if (!mine) {
      setReqMsg((m) => ({
        ...m,
        [p.id]: "Create your own profile first — requests come from profile owners, so nobody can write to people here anonymously.",
      }));
      return;
    }
    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toProfileId: p.id,
          fromProfileId: mine.id,
          ownerToken: mine.ownerToken,
          message: notes[p.id] ?? "",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Could not send the request.");
      setReqMsg((m) => ({ ...m, [p.id]: "Request sent. If they reply, it will be through the contact you shared on your profile." }));
    } catch (err: any) {
      setReqMsg((m) => ({ ...m, [p.id]: err.message }));
    }
  }

  async function loadRequests() {
    if (!mine) return;
    const res = await fetch(
      `/api/requests?profileId=${encodeURIComponent(mine.id)}&ownerToken=${encodeURIComponent(mine.ownerToken)}`
    );
    const data = await res.json();
    if (res.ok) setRequests(data.requests ?? []);
    else setRequests([]);
  }

  return (
    <div>
      <h1>Connect — people on the same road</h1>
      <p className="lede">
        Structured introductions, not an open forum: match by tumor type,
        grade, and role, and find someone a few steps ahead of where you are.
        The community is just starting — this page says so honestly, and
        starts empty by design.
      </p>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>Established mentor programs — real networks, today</h3>
        <p>
          This room is new and small. These programs are neither — they
          have matched thousands of families one-to-one, and today they
          can almost certainly find your person faster than we can. Use
          them; that is what they are for.
        </p>
        <ul>
          <li>
            <a href="https://imermanangels.org" target="_blank" rel="noreferrer">
              <strong>Imerman Angels</strong>
            </a>{" "}
            — free one-to-one matching with a "Mentor Angel" who has lived
            the same cancer, as a patient or a caregiver.
          </li>
          <li>
            <a href="https://www.abta.org" target="_blank" rel="noreferrer">
              <strong>American Brain Tumor Association</strong>
            </a>{" "}
            — brain-tumor-specific support, including patient and caregiver
            connection programs and a care line staffed by real people.
          </li>
        </ul>
        <p className="small">
          And when you are a few steps ahead, come back — the person
          searching tonight needs exactly who you are becoming.
        </p>
      </div>

      {configured === false && (
        <p className="notice">
          Connect is not configured on this site yet (no database connected),
          so profiles cannot be listed or created here yet. Everything else
          on Brain Cancer Navigator works without it.
        </p>
      )}

      {configured && (
        <>
          <div className="chips">
            <select
              aria-label="Filter by tumor type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              style={{ width: "auto" }}
            >
              <option value="">All types</option>
              {TUMOR_TYPES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter by grade"
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              style={{ width: "auto" }}
            >
              <option value="">All grades</option>
              {GRADES.filter((g) => g !== "Not sure").map((g) => (
                <option key={g} value={g}>
                  Grade {g}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter by role"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              style={{ width: "auto" }}
            >
              <option value="">All roles</option>
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          {profiles.length === 0 && (
            <p className="notice">
              No profiles match yet. Being the first listing for your tumor
              type is a genuinely useful thing to do — the next family like
              yours will find you here.
            </p>
          )}
          {profiles.map((p) => (
            <div className="card" key={p.id}>
              <span className="kind-tag">
                {p.role} ·{" "}
                {TUMOR_TYPES.find((t) => t.id === p.tumor_type)?.label ??
                  p.tumor_type}
                {p.grade ? ` · Grade ${p.grade}` : ""}
              </span>
              {p.is_example && (
                <>
                  {" "}
                  <span className="label-ember">Example profile</span>
                </>
              )}
              <h3>{p.display_name}</h3>
              <p>{p.about}</p>
              <p className="small">
                Open to:{" "}
                {p.open_to === "talk"
                  ? "talking"
                  : p.open_to === "listen"
                    ? "listening"
                    : "talking and listening"}
              </p>
              {mine?.id !== p.id && (
                <>
                  <input
                    type="text"
                    placeholder="A short note with your request (optional)"
                    value={notes[p.id] ?? ""}
                    onChange={(e) =>
                      setNotes((n) => ({ ...n, [p.id]: e.target.value }))
                    }
                  />
                  <button className="btn secondary" onClick={() => sendRequest(p)}>
                    Ask to connect
                  </button>
                  {reqMsg[p.id] && <p className="small">{reqMsg[p.id]}</p>}
                </>
              )}
            </div>
          ))}

          <h2>Add your profile</h2>
          <form className="card" onSubmit={createProfile}>
            <label htmlFor="dn">Display name (first name is plenty)</label>
            <input
              id="dn"
              type="text"
              required
              value={form.displayName}
              onChange={(e) => setForm({ ...form, displayName: e.target.value })}
            />
            <label htmlFor="role2">Your role</label>
            <select
              id="role2"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            <label htmlFor="tt2">Brain tumor type</label>
            <select
              id="tt2"
              value={form.tumorType}
              onChange={(e) => setForm({ ...form, tumorType: e.target.value })}
            >
              {TUMOR_TYPES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
            <label htmlFor="gr2">Grade, if known</label>
            <select
              id="gr2"
              value={form.grade}
              onChange={(e) => setForm({ ...form, grade: e.target.value })}
            >
              <option value="">Not sure / prefer not to say</option>
              {GRADES.filter((g) => g !== "Not sure").map((g) => (
                <option key={g} value={g}>
                  Grade {g}
                </option>
              ))}
            </select>
            <label htmlFor="open2">You are open to</label>
            <select
              id="open2"
              value={form.openTo}
              onChange={(e) => setForm({ ...form, openTo: e.target.value })}
            >
              <option value="both">Talking and listening</option>
              <option value="talk">Talking (I could use support)</option>
              <option value="listen">Listening (I can support others)</option>
            </select>
            <label htmlFor="about2">A line or two about where you are in this</label>
            <textarea
              id="about2"
              rows={3}
              value={form.about}
              onChange={(e) => setForm({ ...form, about: e.target.value })}
            />
            <label htmlFor="contact2">
              How a match can reach you (shared only with people you accept
              requests from — never shown in listings)
            </label>
            <input
              id="contact2"
              type="text"
              value={form.contact}
              onChange={(e) => setForm({ ...form, contact: e.target.value })}
              placeholder="Email or phone"
            />
            <button className="btn" type="submit">
              Create my profile
            </button>
            {createMsg && <p className="small">{createMsg}</p>}
          </form>

          {mine && (
            <div className="card">
              <h3>Requests sent to you</h3>
              <button className="btn secondary" onClick={loadRequests}>
                Check my requests
              </button>
              {requests !== null &&
                (requests.length === 0 ? (
                  <p className="small">No requests yet.</p>
                ) : (
                  requests.map((r: any) => (
                    <p key={r.id}>
                      <strong>{r.from_name}</strong> — {r.message || "(no note)"}
                      {r.contact ? ` · Reach them at: ${r.contact}` : ""}
                    </p>
                  ))
                ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
