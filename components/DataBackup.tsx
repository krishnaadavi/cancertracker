"use client";

import { useRef, useState } from "react";
import { downloadBackup, importBackup } from "@/lib/backup";

// Export / restore for everything stored on this device. Matters most for
// visitors who never sign in: their trackers, saved pages, and scan library
// live only in this browser unless they keep a backup file.
export function DataBackup() {
  const [status, setStatus] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  return (
    <div id="backup" className="card">
      <h2 style={{ marginTop: 0 }}>Back up your data</h2>
      <p>
        Everything you track and save here lives in this browser, on this
        device. Download a backup file and keep it somewhere safe — if you
        clear your browser data or move to a new phone, restoring the file
        brings it all back.
      </p>
      <p className="small">
        The file contains your own records, including any report text in
        your scan library. Treat it like a medical document: store it
        somewhere private.
      </p>
      <p>
        <button
          type="button"
          className="btn"
          onClick={() => {
            const n = downloadBackup();
            setStatus(
              n > 0
                ? `Backup downloaded — ${n} saved item${n === 1 ? "" : "s"} included.`
                : "Nothing saved on this device yet, so the backup is empty.",
            );
          }}
        >
          Download my backup
        </button>{" "}
        <button
          type="button"
          className="btn secondary"
          onClick={() => fileRef.current?.click()}
        >
          Restore from a backup file
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          style={{ display: "none" }}
          onChange={async (e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (!file) return;
            try {
              const n = await importBackup(file);
              setStatus(`Restored ${n} saved items. Reloading…`);
              setTimeout(() => window.location.reload(), 900);
            } catch {
              setStatus(
                "That file could not be read as a Brain Cancer Navigator backup. Nothing was changed.",
              );
            }
          }}
        />
      </p>
      {status && (
        <p className="small" role="status">
          {status}
        </p>
      )}
    </div>
  );
}
