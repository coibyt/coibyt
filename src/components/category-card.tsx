import * as Icons from "lucide-react";
import { Link } from "@/i18n/navigation";

export function CategoryCard({
  slug,
  name,
  icon,
  href,
}: {
  slug: string;
  name: string;
  icon?: string | null;
  /** Where the tile goes; the category's search page when not given. */
  href?: string | null;
}) {
  const Icon =
    (icon && (Icons as unknown as Record<string, Icons.LucideIcon>)[icon]) ||
    Icons.Sparkles;

  return (
    <Link
      href={href ?? `/search?category=${slug}`}
      className="group flex flex-col items-center gap-3 rounded-2xl border border-[#efe6d6] bg-[#fdfbf7] px-3 py-6 text-center transition-colors hover:border-[#b08a3e] hover:bg-white"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#e8d3a6] text-primary-700 transition-colors group-hover:bg-[#faf3e3]">
        <Icon className="h-5 w-5" />
      </span>
      <span className="text-sm font-semibold text-ink-800">{name}</span>
    </Link>
  );
}
