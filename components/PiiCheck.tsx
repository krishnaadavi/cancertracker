"use client";

import { useMemo, useState } from "react";
import { detectPii, scrubPii, summarizePii } from "@/lib/pii";

// Sits under a paste box. When the pasted text looks like it contains
// personal identifiers, offers to strip them in the browser — before the
// text is sent anywhere. The visitor can always keep the text as is.
export function PiiCheck({
  text,
  onScrub,
}: {
  text: string;
  onScrub: (cleaned: string) => void;
}) {
  const [dismissedFor, setDismissedFor] = useState<string | null>(null);
  const findings = useMemo(() => detectPii(text), [text]);

  if (findings.length === 0 || dismissedFor === text) return null;

  return (
    <div className="notice" role="status">
      <p>
        <strong>Before you send:</strong> this text looks like it contains{" "}
        {summarizePii(findings)}. The explanation works just as well without
        them — remove them here in your browser, before anything is sent?
      </p>
      <p>
        <button
          type="button"
          className="btn"
          onClick={() => onScrub(scrubPii(text))}
        >
          Remove them for me
        </button>{" "}
        <button
          type="button"
          className="btn secondary"
          onClick={() => setDismissedFor(text)}
        >
          Keep as is
        </button>
      </p>
    </div>
  );
}
