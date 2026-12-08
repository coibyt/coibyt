"use client";

import { useEffect, useRef } from "react";
import { Lock } from "lucide-react";
import { usePathname, Link } from "@/i18n/navigation";
import { isCompactDashboardPage } from "@/components/dashboard-shell";
import type { NavGroup, NavLink } from "@/lib/dashboard-nav-groups";

const ROOT = "/business/dashboard";

/** Whether a menu link is the page being shown. The overview's link carries
 * ?view=overview; sections with sub-pages (Tiện ích) stay lit on them too. */
function isActive(href: string, pathname: string) {
  const [base, query] = href.split("?");
  if (base === ROOT) return pathname === ROOT && (!query || query === "view=overview");
  return pathname === base || pathname.startsWith(`${base}/`);
}

/** Keeps the lit item of a sideways-scrolling row in view on a phone. */
function useCenterCurrent(pathname: string) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = ref.current;
    const current = nav?.querySelector<HTMLElement>("[data-current='true']");
    if (!nav || !current || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollLeft = current.offsetLeft - nav.offsetLeft - (nav.clientWidth - current.offsetWidth) / 2;
  }, [pathname]);
  return ref;
}

function Badge({ n }: { n?: number }) {
  return n ? <span className="ml-2 rounded-full bg-berry-500 px-1.5 text-[10px] font-bold leading-4 text-white">{n}</span> : null;
}

function LinkLabel({ l, active }: { l: NavLink; active: boolean }) {
  return (
    <>
      {l.label}
      {l.locked && <Lock className={`ml-1.5 inline h-3 w-3 align-[-1px] ${active ? "text-[#e8d3a6]" : "text-[#b08a3e]"}`} />}
      <Badge n={l.badge} />
    </>
  );
}

export function DashboardSidebar({
  links,
  groups,
  title,
}: {
  // locked: shown with a padlock (loyalty and marketing before the profile is complete).
  links: NavLink[];
  /** The owner's menu in groups (src/lib/dashboard-nav-groups.ts); staff get the flat `links`. */
  groups?: NavGroup[];
  title: string;
}) {
  const pathname = usePathname();
  // The booking calendar wants the height: on a phone the title goes and the
  // menu becomes slim rows (see DashboardShell).
  const compact = isCompactDashboardPage(pathname);
  const navRef = useCenterCurrent(pathname);
  const subRef = useCenterCurrent(pathname);

  const heading = (
    <h2 className={`mb-4 text-sm font-bold uppercase tracking-wide text-ink-400 ${compact ? "hidden md:block" : ""}`}>{title}</h2>
  );
  const pill = (active: boolean, small = false) =>
    `whitespace-nowrap rounded-xl font-medium transition-colors ${small ? "px-3 py-1.5 text-[13px]" : "px-3 py-2 text-sm"} ${
      compact ? "max-md:px-2.5 max-md:py-1.5 max-md:text-[13px]" : ""
    } ${active ? "bg-ink-900 text-white" : "text-ink-700 hover:bg-mist-50"}`;
  const rowScroll = `flex flex-row gap-1 overflow-x-auto ${compact ? "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden" : ""}`;

  if (!groups) {
    return (
      <aside>
        {heading}
        <nav ref={navRef} className={`${rowScroll} md:flex-col`}>
          {links.map((l) => {
            const active = isActive(l.href, pathname);
            return (
              <Link key={l.href} href={l.href} aria-current={active ? "page" : undefined} data-current={active} className={pill(active)}>
                <LinkLabel l={l} active={active} />
              </Link>
            );
          })}
        </nav>
      </aside>
    );
  }

  const current = groups.find((g) => g.links.some((l) => isActive(l.href, pathname)));
  const groupBadge = (g: NavGroup) => g.links.reduce((n, l) => n + (l.badge ?? 0), 0);

  return (
    <aside>
      {heading}

      {/* Phone: the groups in one row, the open group's pages in a second. */}
      <div className="md:hidden">
        <nav ref={navRef} className={rowScroll}>
          {groups.map((g) => {
            const active = g === current;
            return (
              <Link key={g.key} href={g.links[0].href} data-current={active} aria-current={active ? "true" : undefined} className={pill(active)}>
                {g.label}
                <Badge n={groupBadge(g)} />
              </Link>
            );
          })}
        </nav>
        {current && current.links.length > 1 && (
          <nav ref={subRef} className={`mt-1.5 flex flex-row gap-1 overflow-x-auto border-t border-ink-100 pt-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}>
            {current.links.map((l) => {
              const active = isActive(l.href, pathname);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  data-current={active}
                  className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors ${
                    active ? "bg-primary-50 text-primary-800 ring-1 ring-primary-200" : "text-ink-500 hover:bg-mist-50"
                  }`}
                >
                  <LinkLabel l={l} active={false} />
                </Link>
              );
            })}
          </nav>
        )}
      </div>

      {/* Computer: the groups down the side, the open one unfolded. */}
      <nav className="hidden flex-col gap-1 md:flex">
        {groups.map((g) => {
          const open = g === current;
          return (
            <div key={g.key}>
              <Link
                href={g.links[0].href}
                className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
                  open ? "bg-ink-900 text-white" : "text-ink-700 hover:bg-mist-50"
                }`}
              >
                <span className="truncate">{g.label}</span>
                {!open && <Badge n={groupBadge(g)} />}
              </Link>
              {open && g.links.length > 1 && (
                <div className="mb-1 ml-3 mt-1 flex flex-col gap-0.5 border-l border-ink-100 pl-2">
                  {g.links.map((l) => {
                    const active = isActive(l.href, pathname);
                    return (
                      <Link
                        key={l.href}
                        href={l.href}
                        aria-current={active ? "page" : undefined}
                        className={`rounded-lg px-2.5 py-1.5 text-[13px] transition-colors ${
                          active ? "bg-primary-50 font-semibold text-primary-800" : "text-ink-600 hover:bg-mist-50"
                        }`}
                      >
                        <LinkLabel l={l} active={false} />
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
