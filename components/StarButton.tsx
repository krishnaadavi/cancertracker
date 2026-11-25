"use client";

import { useFavorites, type Favorite } from "@/lib/local";

export function StarButton({ fav }: { fav: Favorite }) {
  const { isFav, toggle } = useFavorites();
  const active = isFav(fav.kind, fav.id);
  return (
    <button
      type="button"
      className={active ? "star-btn active" : "star-btn"}
      aria-label={active ? `Remove ${fav.label} from saved` : `Save ${fav.label}`}
      aria-pressed={active}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(fav);
      }}
    >
      {active ? "★ Saved" : "☆ Save"}
    </button>
  );
}
