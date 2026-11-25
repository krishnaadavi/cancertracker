"use client";

import { useCallback, useEffect, useState } from "react";

export interface Favorite {
  kind: "node" | "term" | "trial" | "guide";
  id: string;
  label: string;
  href: string;
}

export interface Prefs {
  role: string;
  tumorType: string; // guide id, "" when unset
  grade: string;
}

const FAV_KEY = "ct-favorites";
const PREF_KEY = "ct-prefs";

function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  useEffect(() => {
    setFavorites(read<Favorite[]>(FAV_KEY, []));
  }, []);

  const toggle = useCallback((fav: Favorite) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.kind === fav.kind && f.id === fav.id);
      const next = exists
        ? prev.filter((f) => !(f.kind === fav.kind && f.id === fav.id))
        : [...prev, fav];
      try {
        window.localStorage.setItem(FAV_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const isFav = useCallback(
    (kind: Favorite["kind"], id: string) =>
      favorites.some((f) => f.kind === kind && f.id === id),
    [favorites]
  );

  const clear = useCallback(() => {
    setFavorites([]);
    try {
      window.localStorage.removeItem(FAV_KEY);
    } catch {}
  }, []);

  return { favorites, toggle, isFav, clear };
}

export function usePrefs() {
  const [prefs, setPrefs] = useState<Prefs>({
    role: "",
    tumorType: "",
    grade: "",
  });
  useEffect(() => {
    setPrefs(read<Prefs>(PREF_KEY, { role: "", tumorType: "", grade: "" }));
  }, []);

  const save = useCallback((next: Prefs) => {
    setPrefs(next);
    try {
      window.localStorage.setItem(PREF_KEY, JSON.stringify(next));
    } catch {}
  }, []);

  const clear = useCallback(() => {
    const empty = { role: "", tumorType: "", grade: "" };
    setPrefs(empty);
    try {
      window.localStorage.removeItem(PREF_KEY);
    } catch {}
  }, []);

  return { prefs, save, clear };
}
