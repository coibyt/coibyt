"use client";

import { CrashScreen } from "@/components/crash-screen";

/** The layout itself crashed (production only): replaces Next's bare white "Application error" page. */
export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  return (
    <html>
      <body style={{ margin: 0, background: "#faf9fc", fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" }}>
        <CrashScreen error={error} />
      </body>
    </html>
  );
}
