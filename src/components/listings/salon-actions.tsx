"use client";

// Like, share and save on a directory salon's page. No account needed: likes
// are counted once per browser (/api/listing-likes), saves stay in the browser.
import { useEffect, useState } from "react";
import { ArrowRight, Bookmark, Check, Heart, Share2 } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { visitorId } from "@/components/listings/track-link";
import { setLiked, setSaved, useLikedSalons, useSavedSalons } from "@/lib/saved-salons";
import { savedStrings } from "@/lib/saved-strings";

const BUTTON =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8d3a6]";
const OFF = "border-white/25 bg-white/5 text-white hover:bg-white/15";
const ON = "border-[#e8d3a6]/70 bg-[#e8d3a6]/15 text-[#e8d3a6]";

export function SalonActions({ id, name, address, path, lang, prices }: { id: string; name: string; address: string; path: string; lang: string; prices: Record<string, number> }) {
  const t = savedStrings(lang);
  const liked = useLikedSalons().includes(id);
  const saved = useSavedSalons().some((x) => x.id === id);
  const [likes, setLikes] = useState(0);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  // The page itself is cached for an hour, so the number is read here.
  useEffect(() => {
    let gone = false;
    fetch(`/api/listing-likes?id=${encodeURIComponent(id)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!gone && typeof d?.likes === "number") setLikes(d.likes);
      })
      .catch(() => {});
    return () => {
      gone = true;
    };
  }, [id]);

  async function like() {
    const on = !liked;
    const before = likes;
    setBusy(true);
    setLiked(id, on);
    setLikes(Math.max(0, before + (on ? 1 : -1)));
    try {
      const r = await fetch("/api/listing-likes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, on, visitorId: visitorId() }),
      });
      if (!r.ok) throw new Error();
      setLikes((await r.json()).likes);
    } catch {
      setLiked(id, !on);
      setLikes(before);
    }
    setBusy(false);
  }

  async function share() {
    const url = `${window.location.origin}${window.location.pathname}`;
    if (typeof navigator.share === "function") {
      // Rejects when the visitor closes the share sheet.
      await navigator.share({ title: name, url }).catch(() => {});
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt(t.share, url);
    }
  }

  return (
    <div className="mt-5">
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={like} disabled={busy} aria-pressed={liked} className={`${BUTTON} ${liked ? ON : OFF}`}>
          <Heart className={`h-[18px] w-[18px] ${liked ? "fill-current" : ""}`} aria-hidden />
          {liked ? t.liked : t.like}
          {likes > 0 && <span className="tabular-nums opacity-80">{likes}</span>}
        </button>
        <button type="button" onClick={share} className={`${BUTTON} ${OFF}`}>
          {copied ? <Check className="h-[18px] w-[18px]" aria-hidden /> : <Share2 className="h-[18px] w-[18px]" aria-hidden />}
          <span aria-live="polite">{copied ? t.copied : t.share}</span>
        </button>
        <button type="button" onClick={() => setSaved({ id, name, address, path, prices }, !saved)} aria-pressed={saved} className={`${BUTTON} ${saved ? ON : OFF}`}>
          <Bookmark className={`h-[18px] w-[18px] ${saved ? "fill-current" : ""}`} aria-hidden />
          {saved ? t.saved : t.save}
        </button>
      </div>
      {saved && (
        <Link href="/saved" className="mt-2 inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-[#e8d3a6] underline-offset-4 hover:underline">
          {t.seeSaved}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      )}
    </div>
  );
}
