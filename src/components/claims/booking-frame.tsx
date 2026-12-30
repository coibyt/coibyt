"use client";

import { useEffect, useRef } from "react";

/** The salon's own VaraaAi booking page, from this site, as tall as what it shows. */
export function BookingFrame({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const frame = ref.current;
    if (!frame) return;
    let watch: ResizeObserver | null = null;
    let path = "";
    const attach = () => {
      const doc = frame.contentDocument;
      if (!doc?.body || doc.URL === "about:blank") return;
      watch?.disconnect();
      const fit = () => {
        const now = frame.contentWindow?.location.pathname ?? "";
        frame.style.height = `${Math.max(420, Math.ceil(doc.body.getBoundingClientRect().height))}px`;
        // The next step starts at the top of the frame, which may be far above.
        if (path && now !== path && frame.getBoundingClientRect().top < 0) frame.scrollIntoView({ block: "start" });
        path = now;
      };
      watch = new ResizeObserver(fit);
      watch.observe(doc.body);
      fit();
    };
    // It may have loaded before this ran.
    if (frame.contentDocument?.readyState === "complete") attach();
    frame.addEventListener("load", attach);
    return () => {
      frame.removeEventListener("load", attach);
      watch?.disconnect();
    };
  }, []);
  return <iframe ref={ref} src={src} title={title} loading="lazy" className="block h-[720px] w-full scroll-mt-20 border-0" />;
}
