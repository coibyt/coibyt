"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export type ServiceTabGroup = {
  id: string;
  name: string;
  services: { id: string; name: string; meta: string; price: string; href: string; image?: string | null }[];
};

/** The Serene design's treatment menu: one tab per service group, each a
 * calm list with duration and price. */
export function SiteServiceTabs({ groups, bookLabel }: { groups: ServiceTabGroup[]; bookLabel: string }) {
  const [active, setActive] = useState(groups[0]?.id);
  const current = groups.find((g) => g.id === active) ?? groups[0];
  if (!current) return null;

  return (
    <div>
      {groups.length > 1 && (
        <div className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
          {groups.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setActive(g.id)}
              className={`shrink-0 snap-start rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                g.id === current.id
                  ? "bg-lp-accent text-lp-accent-ink shadow-[0_12px_30px_-12px_rgb(var(--lp-accent)/0.8)]"
                  : "border border-lp-line bg-lp-card text-lp-ink hover:border-lp-accent/50"
              }`}
            >
              {g.name}
            </button>
          ))}
        </div>
      )}
      <ul key={current.id} className="mx-auto mt-8 max-w-3xl divide-y divide-lp-line border-y border-lp-line animate-fade-in">
        {current.services.map((sv) => (
          <li key={sv.id}>
            <a href={sv.href} className="group flex items-center gap-4 py-5 transition-[padding] duration-300 hover:pl-2">
              {sv.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={sv.image}
                  alt=""
                  loading="lazy"
                  className="h-16 w-16 shrink-0 rounded-full object-cover ring-1 ring-lp-gold/40 ring-offset-2 ring-offset-lp-bg transition-transform duration-500 group-hover:scale-105 sm:h-20 sm:w-20"
                />
              )}
              <span className="min-w-0 flex-1">
                <span className="block font-serif text-xl text-lp-ink sm:text-2xl">{sv.name}</span>
                <span className="mt-1 block truncate text-sm text-lp-muted">{sv.meta}</span>
              </span>
              <span className="shrink-0 text-right">
                <span className="block font-serif text-xl text-lp-accent sm:text-2xl">{sv.price}</span>
                <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-lp-muted transition-colors group-hover:text-lp-accent">
                  {bookLabel} <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
