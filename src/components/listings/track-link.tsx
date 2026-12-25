"use client";

// A link on the salon directory pages that also counts the click
// (/api/tools/events, tool "listing"): "out:<id>" = went to another salon's
// own booking page or website, "claim:<id>" = a salon owner opened "claim this page".
// Counting never blocks or breaks the link.

const VISITOR_ID_KEY = "varaaai_visitor_id";

export function visitorId() {
  try {
    const existing = localStorage.getItem(VISITOR_ID_KEY);
    if (existing) return existing;
    const id = crypto.randomUUID();
    localStorage.setItem(VISITOR_ID_KEY, id);
    return id;
  } catch {
    return null;
  }
}

export function trackListing(event: string) {
  try {
    const body = JSON.stringify({ tool: "listing", event, visitorId: visitorId() });
    if (typeof navigator.sendBeacon === "function") {
      navigator.sendBeacon("/api/tools/events", new Blob([body], { type: "application/json" }));
      return;
    }
    void fetch("/api/tools/events", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
  } catch {
    // Counting is optional.
  }
}

export function TrackLink({
  href,
  event,
  external,
  nofollow,
  className,
  children,
}: {
  href: string;
  event: string;
  external?: boolean;
  nofollow?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={() => trackListing(event)}
      {...(external ? { target: "_blank", rel: "nofollow noopener noreferrer" } : nofollow ? { rel: "nofollow" } : {})}
    >
      {children}
    </a>
  );
}
