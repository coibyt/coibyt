"use client";

import { useState } from "react";
import { ShopProductCard, type ShopProduct } from "@/components/shop-product-card";

/** The product grid of the Shop home design, with a tab per product group. */
export function SiteShopGrid({
  products,
  groups,
  slug,
  locale,
  allLabel,
}: {
  products: ShopProduct[];
  groups: { id: string; name: string }[];
  slug: string;
  locale: string;
  allLabel: string;
}) {
  const tabs = groups.filter((g) => products.some((p) => p.groupId === g.id));
  const [active, setActive] = useState<string | null>(null);
  const shown = (active ? products.filter((p) => p.groupId === active) : products).slice(0, 8);

  return (
    <>
      {tabs.length > 1 && (
        <div className="-mx-4 mb-10 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:justify-center sm:px-0">
          {[{ id: null as string | null, name: allLabel }, ...tabs].map((t) => (
            <button
              key={t.id ?? "all"}
              type="button"
              onClick={() => setActive(t.id)}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                active === t.id ? "border-lp-ink bg-lp-ink text-lp-bg" : "border-lp-line bg-lp-card text-lp-ink hover:border-lp-ink/40"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>
      )}
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
        {shown.map((p, i) => (
          <ShopProductCard key={p.id} product={p} slug={slug} locale={locale} siteLinks priority={i < 2} />
        ))}
      </div>
    </>
  );
}
