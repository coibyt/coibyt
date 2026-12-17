"use client";

import { Heart } from "lucide-react";
import { useAcademyProgress, useHydrated } from "@/components/academy/use-progress";
import { isSaved, toggleSaved } from "@/lib/academy/progress";
import { shopStrings } from "@/lib/academy/shop-strings";

/** Keeps a course for later. Saved with the learning progress, so it follows the learner's account. */
export function SaveHeart({ courseId, locale, label = false, className = "" }: { courseId: string; locale: string; label?: boolean; className?: string }) {
  const s = shopStrings(locale);
  const { state, update } = useAcademyProgress();
  const on = useHydrated() && isSaved(state, courseId);
  const text = on ? s.unsave : s.save;
  return (
    <button type="button" aria-pressed={on} aria-label={label ? undefined : text} title={text} onClick={() => update((st) => toggleSaved(st, courseId))} className={className}>
      <Heart className={`h-5 w-5 transition ${on ? "fill-berry-500 text-berry-500" : ""}`} />
      {label && text}
    </button>
  );
}
