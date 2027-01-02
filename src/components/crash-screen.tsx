"use client";

import { useEffect, useState } from "react";

const RELOADED_KEY = "varaaai_crash_reload_at";
// A second crash within this time means reloading doesn't help: show the message instead.
const RELOAD_GAP_MS = 60_000;

const TEXT = {
  vi: {
    loading: "Đang tải lại trang…",
    title: "Trang vừa gặp trục trặc",
    body: "Dữ liệu đã lưu của bạn vẫn an toàn. Hãy bấm tải lại để tiếp tục.",
    reload: "Tải lại trang",
    home: "Về trang chủ",
  },
  en: {
    loading: "Reloading the page…",
    title: "Something went wrong on this page",
    body: "Everything you saved is safe. Reload the page to carry on.",
    reload: "Reload the page",
    home: "Go to the home page",
  },
  fi: {
    loading: "Ladataan sivua uudelleen…",
    title: "Sivulla tapahtui virhe",
    body: "Tallentamasi tiedot ovat turvassa. Lataa sivu uudelleen jatkaaksesi.",
    reload: "Lataa sivu uudelleen",
    home: "Siirry etusivulle",
  },
};

/** The page's language; global-error replaces <html>, so the address and the language cookie count too. */
function pageLocale(): keyof typeof TEXT {
  const inPath = location.pathname.match(/^\/([a-z]{2,3})(\/|$)/)?.[1];
  const inCookie = document.cookie.match(/(?:^|; )NEXT_LOCALE=([a-z]{2,3})/)?.[1];
  const found = inPath ?? inCookie ?? "vi";
  return found === "vi" || found === "fi" ? found : "en";
}

function report(error: Error & { digest?: string }, reloading: boolean) {
  fetch("/api/client-error", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: String(error.name ?? "").slice(0, 80),
      message: String(error.message ?? "").slice(0, 300),
      stack: String(error.stack ?? "").slice(0, 1200),
      digest: error.digest?.slice(0, 40),
      path: location.pathname.slice(0, 200),
      // Chrome's page translation marks <html> this way.
      translated: /\btranslated-(ltr|rtl)\b/.test(document.documentElement.className),
      reloading,
    }),
    keepalive: true,
  }).catch(() => {});
}

/** Decided and reported once per crash, however often the screen mounts. */
const decided = new WeakMap<Error, boolean>();
function mayReload(error: Error & { digest?: string }): boolean {
  const before = decided.get(error);
  if (before !== undefined) return before;
  let reload = false;
  try {
    reload = Date.now() - Number(sessionStorage.getItem(RELOADED_KEY) ?? 0) > RELOAD_GAP_MS;
    if (reload) sessionStorage.setItem(RELOADED_KEY, String(Date.now()));
  } catch {
    // Without storage a reload could loop for ever: leave it to the button.
    reload = false;
  }
  decided.set(error, reload);
  report(error, reload);
  return reload;
}

/** Shown in place of a page that crashed. The usual cause is a tab kept open
 * while the site was updated (its script files are gone), which a reload
 * cures, so it reloads once by itself. Inline styles only: in global-error
 * the site's own stylesheet may be missing. */
export function CrashScreen({ error }: { error: Error & { digest?: string } }) {
  const [locale, setLocale] = useState<keyof typeof TEXT | null>(null);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    setLocale(pageLocale());
    if (!mayReload(error)) {
      setStuck(true);
      return;
    }
    // A moment for the report to leave; offline, the button stays as a way out.
    const go = setTimeout(() => location.reload(), 400);
    const fallback = setTimeout(() => setStuck(true), 8000);
    return () => {
      clearTimeout(go);
      clearTimeout(fallback);
    };
  }, [error]);

  const t = TEXT[locale ?? "vi"];
  const button = { display: "block", width: "100%", boxSizing: "border-box", borderRadius: 999, padding: "13px 20px", fontSize: 15, fontWeight: 700, textAlign: "center", cursor: "pointer", textDecoration: "none" } as const;
  return (
    <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      {locale && !stuck && <p style={{ color: "#624f89", fontWeight: 600 }}>{t.loading}</p>}
      {locale && stuck && (
        <div role="alert" style={{ width: "100%", maxWidth: 380, background: "#fff", borderRadius: 28, border: "1px solid #ece8f3", borderTop: "4px solid #b08a3e", boxShadow: "0 20px 50px -20px rgba(31,24,45,.35)", padding: "28px 24px", textAlign: "center" }}>
          <p style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "#1f182d" }}>{t.title}</p>
          <p style={{ margin: "10px 0 20px", fontSize: 15, lineHeight: 1.5, color: "#5b5468" }}>{t.body}</p>
          <button type="button" onClick={() => location.reload()} style={{ ...button, background: "#624f89", color: "#fff", border: 0 }}>
            {t.reload}
          </button>
          <button type="button" onClick={() => location.assign("/")} style={{ ...button, marginTop: 8, background: "transparent", color: "#624f89", border: 0 }}>
            {t.home}
          </button>
        </div>
      )}
    </div>
  );
}
