"use client";

import { createContext, useContext, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";

interface SwitcherSlotContextValue {
  setSlot: (el: HTMLElement | null) => void;
}

const SwitcherSlotContext = createContext<SwitcherSlotContextValue | null>(null);

/** Lets a page claim the spot the branch switcher renders into, so it can be
 * laid out inline with that page's own header instead of always appearing as
 * its own standalone row above the page (see the bookings page, which folds
 * it into a single compact row on mobile). A page that never calls this
 * leaves the switcher exactly where it renders today. */
export function useSwitcherSlot() {
  const ctx = useContext(SwitcherSlotContext);
  if (!ctx) throw new Error("useSwitcherSlot must be used within DashboardBody");
  return ctx;
}

export function DashboardBody({
  switcher,
  branchColor,
  children,
}: {
  switcher: ReactNode;
  /** The open branch's colour (src/lib/branch-colors.ts), for owners with
   * several branches: the calendar wears it through these CSS variables. */
  branchColor?: { main: string; deep: string; soft: string; ring: string } | null;
  children: ReactNode;
}) {
  const [slot, setSlot] = useState<HTMLElement | null>(null);

  return (
    <SwitcherSlotContext.Provider value={{ setSlot }}>
      {/* A single wrapping element, not a bare fragment — the parent lays this
       * out as one grid column, and a fragment here would spill the switcher
       * and children out as separate top-level grid items, letting children
       * wrap onto a new grid row underneath the sidebar instead of beside it. */}
      <div
        style={
          branchColor
            ? ({
                "--branch": branchColor.main,
                "--branch-deep": branchColor.deep,
                "--branch-soft": branchColor.soft,
                "--branch-ring": branchColor.ring,
                "--branch-top": "4px",
              } as CSSProperties)
            : undefined
        }
      >
        {slot ? createPortal(switcher, slot) : switcher && <div className="mb-4">{switcher}</div>}
        {children}
      </div>
    </SwitcherSlotContext.Provider>
  );
}
