"use client";

import { Printer } from "lucide-react";

export function PrintButton({ label, className }: { label: string; className: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={className}>
      <Printer className="h-4 w-4" aria-hidden /> {label}
    </button>
  );
}
