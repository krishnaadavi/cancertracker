"use client";

import { useState } from "react";

/**
 * Share affordance for shareable pages: native share sheet where the
 * browser offers one (phones), clipboard copy everywhere else.
 */
export function ShareButton({ title }: { title?: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.href;
    const shareTitle = title ?? document.title;
    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, url });
        return;
      } catch {
        // User dismissed the share sheet, or share failed — fall through
        // to copying the link instead of leaving them with nothing.
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard unavailable (permissions) — select-the-URL fallback is
      // worse than a clear hint.
      setCopied(false);
    }
  }

  return (
    <button type="button" className="btn secondary small share-btn" onClick={share}>
      {copied ? "Link copied ✓" : "Share / copy link"}
    </button>
  );
}
