import { CalendarDays, HeartHandshake, Recycle, Shirt, Smartphone, Sofa, Store, Tag, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = { selfservice: Store, charity: HeartHandshake, recycling: Recycle, vintage: Shirt, shop: Sofa, tech: Smartphone, outlet: Tag, market: CalendarDays };

/** The picture sign of a kind of place (KINDS in lib/flea/names.ts). */
export function KindIcon({ kind, className }: { kind: string; className?: string }) {
  const Icon = ICONS[kind] ?? Store;
  return <Icon className={className} aria-hidden />;
}
