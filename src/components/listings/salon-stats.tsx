"use client";

// Counts the view of a directory salon's page. An admin isn't counted and sees
// the salon's numbers instead; the server checks the admin again.
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { BarChart3 } from "lucide-react";
import { trackListing } from "@/components/listings/track-link";
import { listingStatsStrings } from "@/lib/listing-stats-strings";
import { STAT_KINDS } from "@/lib/listings/stat-kinds";

type Counts = Partial<Record<string, number>>;

export function SalonStats({ id, lang }: { id: string; lang: string }) {
  const { data, status } = useSession();
  const admin = data?.user?.role === "ADMIN";
  const [stats, setStats] = useState<{ month: Counts; all: Counts } | "failed" | null>(null);

  useEffect(() => {
    if (status === "loading") return;
    if (!admin) {
      trackListing(`view:${id}`);
      return;
    }
    let gone = false;
    fetch(`/api/admin/listing-stats?id=${encodeURIComponent(id)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => !gone && setStats(d))
      .catch(() => !gone && setStats("failed"));
    return () => {
      gone = true;
    };
  }, [id, admin, status]);

  if (!admin || !stats) return null;
  const t = listingStatsStrings(lang);
  return (
    <section className="mt-5 max-w-md rounded-2xl border border-[#e8d3a6]/50 bg-white/10 p-4 text-sm text-white">
      <h2 className="flex items-center gap-2 font-bold text-[#e8d3a6]">
        <BarChart3 className="h-4 w-4" aria-hidden />
        {t.title}
      </h2>
      {stats === "failed" ? (
        <p className="mt-2">{t.failed}</p>
      ) : (
        <table className="mt-2 w-full tabular-nums">
          <thead className="text-xs text-primary-100">
            <tr>
              <td />
              <th className="py-1 text-right font-medium">{t.month}</th>
              <th className="py-1 pl-4 text-right font-medium">{t.all}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {STAT_KINDS.map((k) => (
              <tr key={k}>
                <th className="py-1.5 text-left font-normal">{t[k]}</th>
                <td className="py-1.5 text-right font-semibold">{stats.month[k] ?? 0}</td>
                <td className="py-1.5 pl-4 text-right font-semibold">{stats.all[k] ?? 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <p className="mt-2 text-xs text-primary-100/80">{t.note}</p>
    </section>
  );
}
