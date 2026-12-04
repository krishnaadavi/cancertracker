"use client";

import { useState } from "react";

// Actions under each ready-made text on What to Say: copy it, or open it
// straight into a text message or WhatsApp — the two places these texts
// actually get sent. The page is written to be forwarded; this makes
// forwarding one tap instead of copy-switch-paste.
export function ReadyTextActions({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const encoded = encodeURIComponent(text);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <p className="ready-actions">
      <button type="button" className="btn secondary small" onClick={copy}>
        {copied ? "Copied ✓" : "Copy"}
      </button>{" "}
      <a
        className="btn secondary small"
        href={`sms:?&body=${encoded}`}
        aria-label="Open this text in your messages app"
      >
        Text it
      </a>{" "}
      <a
        className="btn secondary small"
        href={`https://wa.me/?text=${encoded}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Open this text in WhatsApp"
      >
        WhatsApp
      </a>
    </p>
  );
}
