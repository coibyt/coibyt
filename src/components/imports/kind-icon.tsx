import { Apple, Beef, ShoppingBasket, Soup, Store, Wine, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = { korean: Soup, japanese: ShoppingBasket, fruit: Apple, food: Beef, gourmet: Wine, general: Store };

/** The picture sign of a kind of store (KINDS in lib/imports/names.ts). */
export function KindIcon({ kind, className }: { kind: string; className?: string }) {
  const Icon = ICONS[kind] ?? Store;
  return <Icon className={className} aria-hidden />;
}
