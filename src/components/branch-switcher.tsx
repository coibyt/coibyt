"use client";

import { useState } from "react";
import { Building2, ChevronDown, Plus, Loader2 } from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";

const LABELS: Record<string, { branch: string; addBranch: string }> = {
  vi: { branch: "Chi nhánh", addBranch: "Thêm chi nhánh" },
  en: { branch: "Branch", addBranch: "Add branch" },
  fi: { branch: "Toimipiste", addBranch: "Lisää toimipiste" },
  pl: { branch: "Oddział", addBranch: "Dodaj oddział" },
  de: { branch: "Filiale", addBranch: "Filiale hinzufügen" },
  km: { branch: "សាខា", addBranch: "បន្ថែមសាខា" },
  th: { branch: "สาขา", addBranch: "เพิ่มสาขา" },
};

/** Lets an owner with several branches jump between them from any dashboard
 * page (including the bookings calendar), and start a new branch. */
export function BranchSwitcher({
  branches,
  activeId,
  locale,
  color,
}: {
  branches: { id: string; name: string }[];
  activeId: string;
  locale: string;
  /** The open branch's colour (src/lib/branch-colors.ts): the picker wears it
   * so the owner sees at a glance which branch is open. */
  color?: { main: string; deep: string } | null;
}) {
  const router = useRouter();
  const l = LABELS[locale] ?? LABELS.en;
  const [switching, setSwitching] = useState(false);

  async function switchTo(businessId: string) {
    if (businessId === activeId) return;
    setSwitching(true);
    await fetch("/api/business/switch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ businessId }),
    });
    router.refresh();
    setSwitching(false);
  }

  // Nothing to switch between with a single branch.
  if (branches.length <= 1) return null;

  if (color) {
    return (
      <label
        className="relative flex min-w-0 max-w-full items-center gap-2 rounded-full py-1 pl-1 pr-8 text-white shadow-[0_10px_24px_-14px_rgba(0,0,0,0.6)] ring-1 ring-white/20"
        style={{ backgroundImage: `linear-gradient(120deg, ${color.main}, ${color.deep})` }}
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/20">
          {switching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Building2 className="h-4 w-4" />}
        </span>
        <span className="sr-only">{l.branch}</span>
        <select
          className="min-w-0 max-w-full cursor-pointer appearance-none truncate bg-transparent py-1 text-sm font-bold text-white outline-none"
          value={activeId}
          disabled={switching}
          onChange={(e) => switchTo(e.target.value)}
          aria-label={l.branch}
        >
          {branches.map((b) => (
            <option key={b.id} value={b.id} style={{ color: "#1f182d", background: "#fff" }}>
              {b.name}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 opacity-80" />
      </label>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <label className="flex min-w-0 items-center gap-2 text-sm font-medium text-ink-900">
        {switching ? (
          <Loader2 className="h-4 w-4 shrink-0 animate-spin text-ink-400" />
        ) : (
          <Building2 className="h-4 w-4 shrink-0 text-ink-400" />
        )}
        <span className="sr-only">{l.branch}</span>
        <select
          className="input !w-auto max-w-full !py-1.5 text-sm font-semibold"
          value={activeId}
          disabled={switching}
          onChange={(e) => switchTo(e.target.value)}
          aria-label={l.branch}
        >
          {branches.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

/** Only shown on the Settings page, so owners don't add a branch by accident. */
export function AddBranchButton({ locale }: { locale: string }) {
  const l = LABELS[locale] ?? LABELS.en;
  return (
    <Link href="/business/apply?branch=1" className="btn-outline !px-3 !py-1.5 text-xs">
      <Plus className="h-3.5 w-3.5" /> {l.addBranch}
    </Link>
  );
}
