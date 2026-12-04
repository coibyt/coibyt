// One step of choosing a place (country → region → city → area): a row that opens
// the next step below it. Used by location-picker.tsx and the home page map.
export const PLACE_ROW = "flex min-h-[48px] w-full items-center gap-2 rounded-xl border px-4 py-2.5 text-left text-base font-bold";
export const PLACE_IDLE = "border-ink-100 text-ink-900 hover:border-primary-200";
export const PLACE_HERE = "border-primary-600 bg-primary-50 text-primary-800";
export const PLACE_CHIP = "inline-flex min-h-[40px] items-center rounded-full border px-3.5 text-sm font-semibold";
export const PLACE_CHIP_IDLE = "border-ink-100 text-ink-700 hover:border-primary-200";
export const PLACE_CHIP_HERE = "border-primary-600 bg-primary-600 text-white";

/** Opening one step closes the others of its group. */
export function PlaceStep({ label, note, group, open, here, children }: { label: string; note?: string; group: string; open?: boolean; here?: boolean; children: React.ReactNode }) {
  return (
    <details name={group} open={open} className="mt-2 [&[open]>summary>span:last-child]:rotate-180">
      <summary className={`cursor-pointer list-none [&::-webkit-details-marker]:hidden ${PLACE_ROW} ${here ? PLACE_HERE : PLACE_IDLE}`}>
        <span className="min-w-0 flex-1 truncate">
          {label}
          {note && <span className="ml-2 text-xs font-medium text-ink-400">{note}</span>}
        </span>
        <span aria-hidden className="shrink-0 text-ink-400 transition-transform">▾</span>
      </summary>
      <div className="ml-3 border-l-2 border-[#e8d3a6] pb-1 pl-3">{children}</div>
    </details>
  );
}
