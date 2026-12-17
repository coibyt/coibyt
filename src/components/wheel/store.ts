import { isFinnishZone } from "@/lib/wheel/config";

/** What this browser remembers about the lucky wheel. */
const KEY = "varaaai_wheel";

export interface WheelMemory {
  /** The private key from the person's email, so their page opens again by itself. */
  token?: string;
  /** Email left, or turn used: never open by itself any more. */
  joined?: boolean;
  /** Last time it opened by itself or was opened. */
  shownAt?: number;
  /** Switched the music off. */
  muted?: boolean;
}

export function readWheel(): WheelMemory {
  try {
    return (JSON.parse(localStorage.getItem(KEY) ?? "{}") as WheelMemory) ?? {};
  } catch {
    return {};
  }
}

export function writeWheel(patch: Partial<WheelMemory>) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...readWheel(), ...patch }));
  } catch {
    // Storage blocked: the wheel still works, it just isn't remembered.
  }
}

export const timeZone = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  } catch {
    return "";
  }
};
export const inFinland = () => isFinnishZone(timeZone());
