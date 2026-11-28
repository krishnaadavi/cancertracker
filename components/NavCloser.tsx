"use client";

import { useEffect } from "react";

// The header nav groups are native <details> elements. Left alone they stay
// open after a panel link is followed (client-side navigation never reloads
// the page, so the open menu keeps overlapping the new page) and after clicks
// anywhere else on the page. Close every open group on both, and keep only
// one group open at a time (accordion). Summary clicks are left to the
// native toggle.
export function NavCloser() {
  useEffect(() => {
    function closeOthers(keep: HTMLDetailsElement | null) {
      document
        .querySelectorAll<HTMLDetailsElement>("details.nav-group[open]")
        .forEach((g) => {
          if (g !== keep) g.open = false;
        });
    }
    function onClick(e: MouseEvent) {
      const open = document.querySelectorAll<HTMLDetailsElement>(
        "details.nav-group[open]"
      );
      if (open.length === 0) return;
      const target = e.target as HTMLElement;
      const inGroup = target.closest("details.nav-group");
      const onPanelLink = target.closest(".nav-panel a");
      if (!inGroup || onPanelLink) {
        closeOthers(null);
      }
    }
    // The toggle event fires after a group opens or closes; when one
    // opens, close the rest so two panels never overlap.
    function onToggle(e: Event) {
      const g = e.target as HTMLDetailsElement;
      if (g.classList?.contains("nav-group") && g.open) closeOthers(g);
    }
    document.addEventListener("click", onClick);
    document.addEventListener("toggle", onToggle, true);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("toggle", onToggle, true);
    };
  }, []);
  return null;
}
