// A salon's banner drawn from its data, no picture needed: VaraaAi purple
// with a gold edge, a monogram, the name, the area, the services and the
// lowest price. Used in map popups and on the directory cards, so every
// salon looks finished without any made-up photos of it.
// Plain markup (no hooks), so it works in server and client components.

function monogram(name: string) {
  const words = name
    .replace(/[^\p{L}\p{N}\s&-]/gu, "")
    .split(/[\s&-]+/)
    .filter((w) => w && !/^(the|salon|spa|beauty|studio|nail|nails|hair|and|ja|of|by)$/i.test(w));
  const pick = (words.length ? words : name.split(/\s+/)).slice(0, 2);
  return pick.map((w) => w.charAt(0).toUpperCase()).join("") || "★";
}

export function SalonBanner({
  name,
  area,
  services,
  fromPrice,
  fromLabel,
  refPrice = null,
  compact = false,
  heading = false,
}: {
  name: string;
  area: string;
  services: string[];
  /** Already formatted, e.g. "150.000 ₫"; null hides the price pill. */
  fromPrice: string | null;
  /** "từ" / "alk." / "from". */
  fromLabel: string;
  /** "Typical price: …" for a salon whose own prices aren't known. */
  refPrice?: string | null;
  /** Smaller type for map popups. */
  compact?: boolean;
  /** Render the name as an <h3> (directory cards). */
  heading?: boolean;
}) {
  // No <p>: the map popup gives those wide margins.
  const Name = heading ? "h3" : "div";
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#e8d3a6]/60 bg-gradient-to-br from-[#2e1a47] via-[#4a2a72] to-[#6b3fa0] text-white ${
        compact ? "p-3" : "p-4 sm:p-5"
      }`}
    >
      <div className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-[#e8d3a6]/15 blur-2xl" />
      <div className="relative flex items-start gap-3">
        <span
          aria-hidden
          className={`flex shrink-0 items-center justify-center rounded-full border border-[#e8d3a6] bg-[#e8d3a6]/15 font-extrabold tracking-wide text-[#e8d3a6] ${
            compact ? "h-9 w-9 text-xs" : "h-12 w-12 text-sm"
          }`}
        >
          {monogram(name)}
        </span>
        <div className="min-w-0 flex-1">
          <Name className={`font-extrabold leading-snug text-white ${compact ? "text-sm" : "text-lg sm:text-xl"}`}>{name}</Name>
          <div className={`mt-0.5 font-medium text-[#e8d3a6] ${compact ? "text-[11px]" : "text-xs sm:text-sm"}`}>{area}</div>
          {fromPrice && (
            <span
              className={`mt-1.5 inline-flex rounded-full bg-[#e8d3a6] font-bold text-[#2e1a47] ${compact ? "px-2 py-0.5 text-[11px]" : "px-3 py-1 text-xs sm:text-sm"}`}
            >
              {fromLabel} {fromPrice}
            </span>
          )}
        </div>
      </div>
      {!fromPrice && refPrice && (
        <div className={`relative font-semibold leading-snug text-[#e8d3a6] ${compact ? "mt-2 text-xs" : "mt-3 text-sm"}`}>{refPrice}</div>
      )}
      {services.length > 0 && (
        <div className={`relative flex flex-wrap gap-1.5 ${compact ? "mt-2" : "mt-3"}`}>
          {services.slice(0, compact ? 3 : 5).map((s) => (
            <span key={s} className={`rounded-full border border-white/25 bg-white/10 font-semibold text-white ${compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-0.5 text-xs"}`}>
              {s}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
