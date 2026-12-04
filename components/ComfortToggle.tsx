"use client";

import { useEffect } from "react";
import { useStoredState } from "@/lib/local";
import {
  COMFORT_KEY,
  DEFAULT_COMFORT,
  applyComfort,
  normalizeComfort,
  type Comfort,
  type Glare,
  type TextSize,
} from "@/lib/comfort";

const TEXT_OPTIONS: { value: TextSize; label: string }[] = [
  { value: "standard", label: "Standard" },
  { value: "large", label: "Large" },
  { value: "larger", label: "Largest" },
];

const GLARE_OPTIONS: { value: Glare; label: string }[] = [
  { value: "day", label: "Daylight" },
  { value: "warm", label: "Warm · low glare" },
];

// Reading comfort: bigger text and a warm, low-glare light for tired
// eyes — built for the neuro-fatigue many brain tumor patients and
// caregivers read through. Lives in the header on every page.
export function ComfortToggle() {
  const { value: stored, save: setStored } = useStoredState<Comfort>(
    COMFORT_KEY,
    DEFAULT_COMFORT,
  );
  const comfort = normalizeComfort(stored);

  useEffect(() => {
    applyComfort(comfort);
  }, [comfort]);

  return (
    <details className="nav-group comfort">
      <summary aria-label="Reading comfort settings">Comfort</summary>
      <div className="nav-panel">
        <p className="nav-promise">
          Reading with tired eyes is hard enough. Set this once — it stays
          on this device.
        </p>
        <p className="comfort-label" id="comfort-text-label">
          Text size
        </p>
        <div className="comfort-opts" role="group" aria-labelledby="comfort-text-label">
          {TEXT_OPTIONS.map((o) => (
            <button
              key={o.value}
              type="button"
              aria-pressed={comfort.text === o.value}
              onClick={() => setStored({ ...comfort, text: o.value })}
            >
              {o.label}
            </button>
          ))}
        </div>
        <p className="comfort-label" id="comfort-glare-label">
          Light
        </p>
        <div className="comfort-opts" role="group" aria-labelledby="comfort-glare-label">
          {GLARE_OPTIONS.map((o) => (
            <button
              key={o.value}
              type="button"
              aria-pressed={comfort.glare === o.value}
              onClick={() => setStored({ ...comfort, glare: o.value })}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>
    </details>
  );
}
