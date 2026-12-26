/** 163 → "2:43" (kept apart so the player does not pull every transcript into the browser) */
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
