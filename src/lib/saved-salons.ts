"use client";

// Salons a visitor saved from the directory (/salonki, /tiem …). Kept in this
// browser, so it works without an account; the list is at /saved.
import { useMemo, useSyncExternalStore } from "react";

export interface SavedSalon {
  id: string;
  name: string;
  address: string;
  /** The salon's page without the language prefix: "/tiem/<id>". */
  path: string;
  /** Lowest price of each service when the salon was saved, to show later whether it changed. */
  prices?: Record<string, number>;
}

const SAVED = "varaaai_saved_salons";
const LIKED = "varaaai_liked_salons";
const CHANGED = "varaaai-saved-salons";

function read(key: string) {
  try {
    return localStorage.getItem(key) ?? "[]";
  } catch {
    return "[]";
  }
}

function parse<T>(raw: string): T[] {
  try {
    const x = JSON.parse(raw);
    return Array.isArray(x) ? x : [];
  } catch {
    return [];
  }
}

function write(key: string, value: unknown[]) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode or full storage: nothing is kept.
  }
  window.dispatchEvent(new Event(CHANGED));
}

function subscribe(cb: () => void) {
  window.addEventListener(CHANGED, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(CHANGED, cb);
    window.removeEventListener("storage", cb);
  };
}

function useStored<T>(key: string): T[] {
  const raw = useSyncExternalStore(subscribe, () => read(key), () => "[]");
  return useMemo(() => parse<T>(raw), [raw]);
}

export function useSavedSalons() {
  return useStored<SavedSalon>(SAVED);
}

export function useLikedSalons() {
  return useStored<string>(LIKED);
}

/** Newest first. */
export function setSaved(salon: SavedSalon, on: boolean) {
  const rest = parse<SavedSalon>(read(SAVED)).filter((x) => x.id !== salon.id);
  write(SAVED, on ? [salon, ...rest] : rest);
}

export function setLiked(id: string, on: boolean) {
  const rest = parse<string>(read(LIKED)).filter((x) => x !== id);
  write(LIKED, on ? [id, ...rest] : rest);
}
