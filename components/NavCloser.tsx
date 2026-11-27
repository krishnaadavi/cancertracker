"use client";

import { useEffect } from "react";

// The header nav groups are native <details> elements. Left alone they stay
// open after a panel link is followed (client-side navigation never reloads
// the page, so the open menu keeps overlapping the new page) and after clicks
// anywhere else on the page. Close every open group on both. Summary clicks
// are left to the native toggle.
export function NavCloser() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const open = document.querySelectorAll<HTMLDetailsElement>(
        "details.nav-group[open]"
      );
      if (open.length === 0) return;
      const target = e.target as HTMLElement;
      const inGroup = target.closest("details.nav-group");
      const onPanelLink = target.closest(".nav-panel a");
      if (!inGroup || onPanelLink) {
        open.forEach((g) => {
          g.open = false;
        });
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
