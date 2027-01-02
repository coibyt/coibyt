"use client";

import { CrashScreen } from "@/components/crash-screen";

/** A page crashed: the navbar and footer stay, the page itself reloads once. */
export default function PageError({ error }: { error: Error & { digest?: string } }) {
  return <CrashScreen error={error} />;
}
