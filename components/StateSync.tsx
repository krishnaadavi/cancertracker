"use client";

import { useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import { SYNC_KEYS } from "@/lib/state-keys";

// Local-first sync. The site works entirely from localStorage; when a
// visitor signs in, this component (a) pulls their saved snapshot down
// once and writes it into localStorage — reloading once if anything
// actually changed, so every page's stored-state hooks pick it up — and
// (b) quietly pushes a fresh snapshot whenever the local state changes
// (checked on an interval). Signing out changes nothing locally.
function snapshot(): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const k of SYNC_KEYS) {
    try {
      const raw = window.localStorage.getItem(k);
      if (raw) out[k] = JSON.parse(raw);
    } catch {}
  }
  return out;
}

export function StateSync() {
  const { status } = useSession();
  const lastHash = useRef<string>("");
  const pulled = useRef(false);

  useEffect(() => {
    if (status !== "authenticated" || pulled.current) return;
    pulled.current = true;
    (async () => {
      try {
        const res = await fetch("/api/my-state");
        if (!res.ok) return;
        const data = await res.json();
        const local = snapshot();
        if (data.state && typeof data.state === "object") {
          let changed = false;
          for (const k of SYNC_KEYS) {
            if (k in data.state) {
              const v = JSON.stringify(data.state[k]);
              if (window.localStorage.getItem(k) !== v) {
                window.localStorage.setItem(k, v);
                changed = true;
              }
            }
          }
          lastHash.current = JSON.stringify(snapshot());
          if (changed && !window.sessionStorage.getItem("ct-sync-reloaded")) {
            window.sessionStorage.setItem("ct-sync-reloaded", "1");
            window.location.reload();
          }
        } else {
          // Nothing saved yet — push this device's state up as the first copy.
          lastHash.current = JSON.stringify(local);
          if (Object.keys(local).length > 0) {
            await fetch("/api/my-state", {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ state: local }),
            });
          }
        }
      } catch {}
    })();
  }, [status]);

  useEffect(() => {
    if (status !== "authenticated") return;
    const t = setInterval(async () => {
      const snap = snapshot();
      const h = JSON.stringify(snap);
      if (h === lastHash.current) return;
      try {
        const res = await fetch("/api/my-state", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ state: snap }),
        });
        if (res.ok) lastHash.current = h;
      } catch {}
    }, 20000);
    return () => clearInterval(t);
  }, [status]);

  return null;
}
