// Reading comfort preferences: text size and light (glare) mode.
// Stored on-device under ct-comfort (and synced for signed-in visitors).
// Applied as data attributes on <html>; globals.css does the rest —
// nearly all type on the site is rem-based, so scaling the root font
// size scales everything proportionally.

export type TextSize = "standard" | "large" | "larger";
export type Glare = "day" | "warm";

export interface Comfort {
  text: TextSize;
  glare: Glare;
}

export const COMFORT_KEY = "ct-comfort";
export const DEFAULT_COMFORT: Comfort = { text: "standard", glare: "day" };

export function normalizeComfort(raw: unknown): Comfort {
  const c = (raw ?? {}) as Partial<Comfort>;
  return {
    text:
      c.text === "large" || c.text === "larger" || c.text === "standard"
        ? c.text
        : "standard",
    glare: c.glare === "warm" || c.glare === "day" ? c.glare : "day",
  };
}

export function applyComfort(comfort: Comfort) {
  const el = document.documentElement;
  if (comfort.text === "standard") el.removeAttribute("data-text");
  else el.setAttribute("data-text", comfort.text);
  if (comfort.glare === "day") el.removeAttribute("data-glare");
  else el.setAttribute("data-glare", comfort.glare);
}

// Runs before first paint (inlined in the root layout) so a returning
// visitor never sees a flash of the standard settings.
export const COMFORT_BOOT_SCRIPT = `(function(){try{var raw=localStorage.getItem("${COMFORT_KEY}");if(!raw)return;var c=JSON.parse(raw);var el=document.documentElement;if(c.text==="large"||c.text==="larger")el.setAttribute("data-text",c.text);if(c.glare==="warm")el.setAttribute("data-glare","warm");}catch(e){}})();`;
