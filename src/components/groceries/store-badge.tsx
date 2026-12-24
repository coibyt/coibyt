"use client";

import { OpenBadge, useNow } from "@/components/restaurants/open-badge";
import { shopRegionOf } from "@/lib/groceries/regions";
import { SHOP } from "@/lib/groceries/strings";
import { openHours } from "@/lib/groceries/sundays";
import type { Lang, Store } from "@/lib/groceries/types";

type Props = { p: Pick<Store, "id" | "city" | "hours" | "special" | "tradingSundays">; lang: Lang; light?: boolean };

/** "Open until 19:00", in the store's own country and with its trading Sundays. */
export function StoreBadge({ p, now, lang, light }: Props & { now: Date | null }) {
  const { hours, special } = openHours(p, now);
  return <OpenBadge place={{ hours, special, city: p.city }} now={now} lang={lang} light={light} region={shopRegionOf(p.id).food.id} holiday={SHOP[lang].holiday} />;
}
export const LiveStoreBadge = (props: Props) => <StoreBadge {...props} now={useNow()} />;
