"use client";

import { useState } from "react";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function load(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/trace", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error ?? "Could not load the trace.");
      setData(d);
    } catch (err: any) {
      setError(err.message);
    }
    setBusy(false);
  }

  async function download(format: "json" | "csv") {
    const res = await fetch("/api/admin/trace", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password, format }),
    });
    if (!res.ok) return;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ember-trace.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <h1>Ember trace — admin</h1>
      <p className="lede">
        Every Muse Ember call the site has made: when, which feature, the
        model, token counts, and estimated cost, tracked against the $10
        hackathon cap. Prompt text lives in the server-side log only and is
        never shown here or in exports — prompts contain words visitors
        pasted from their own medical reports.
      </p>
      {!data && (
        <form className="card" onSubmit={load}>
          <label htmlFor="pw">Admin password</label>
          <input
            id="pw"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="btn" type="submit" disabled={busy || !password}>
            {busy ? "Checking…" : "View the trace"}
          </button>
          {error && <p className="error">{error}</p>}
        </form>
      )}
      {data && (
        <div>
          {data.configured === false ? (
            <p className="notice">
              No database is connected, so no Ember calls have been logged
              yet.
            </p>
          ) : (
            <>
              <p>
                <strong>{data.totals.calls}</strong> calls ·{" "}
                <strong>{data.totals.totalTokens.toLocaleString()}</strong>{" "}
                tokens ({data.totals.promptTokens.toLocaleString()} in /{" "}
                {data.totals.completionTokens.toLocaleString()} out) ·{" "}
                <strong>${data.totals.costUsd.toFixed(4)}</strong> of $
                {data.capUsd} cap
              </p>
              <p>
                <button
                  className="btn secondary"
                  onClick={() => download("json")}
                >
                  Download JSON
                </button>{" "}
                <button
                  className="btn secondary"
                  onClick={() => download("csv")}
                >
                  Download CSV
                </button>
              </p>
              <div style={{ overflowX: "auto" }}>
                <table className="trace">
                  <thead>
                    <tr>
                      <th>Time (UTC)</th>
                      <th>Feature</th>
                      <th>Model</th>
                      <th>Prompt tokens</th>
                      <th>Completion tokens</th>
                      <th>Total</th>
                      <th>Est. cost</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.calls.map((c: any) => (
                      <tr key={c.id}>
                        <td>{new Date(c.timestamp).toISOString()}</td>
                        <td>{c.feature}</td>
                        <td>{c.model}</td>
                        <td>{c.promptTokens}</td>
                        <td>{c.completionTokens}</td>
                        <td>{c.totalTokens}</td>
                        <td>${c.costUsd.toFixed(4)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
