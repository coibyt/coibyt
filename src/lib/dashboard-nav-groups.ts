/** The salon owner's dashboard menu, gathered into groups (owner's choice,
 * 2026-12-08, "phương án Trung"). Staff keep the flat menu.
 *
 * Each group opens on its first page, the one owners use most: the booking
 * calendar, the client search, the services menu, the income report,
 * the staff table. */
export type NavLink = { href: string; label: string; badge?: number; locked?: boolean };
export type NavGroup = { key: string; label: string; links: NavLink[] };

const D = "/business/dashboard";
/** The overview lives here; plain /business/dashboard opens the calendar. */
export const OVERVIEW_HREF = `${D}?view=overview`;

const GROUPS: { key: string; hrefs: string[] }[] = [
  { key: "bookings", hrefs: [`${D}/bookings`] },
  { key: "customers", hrefs: [`${D}/customers`, `${D}/messages`, `${D}/reviews`, `${D}/loyalty`] },
  { key: "sales", hrefs: [`${D}/services`, `${D}/tables`, `${D}/courts`, `${D}/stays`, `${D}/at-home`, `${D}/classes`, `${D}/orders`, `${D}/products`, `${D}/inventory`, `${D}/gift-cards`] },
  { key: "income", hrefs: [`${D}/income`, OVERVIEW_HREF] },
  { key: "staff", hrefs: [`${D}/staff`, `${D}/schedule`, `${D}/utilities`, `${D}/academy`, "/market/new"] },
  { key: "web", hrefs: [`${D}/website`, `${D}/landing`, `${D}/offers`, `${D}/fanpage`, `${D}/news`, `${D}/marketing`] },
  { key: "settings", hrefs: [`${D}/settings`, `${D}/hours`, `${D}/support`] },
];

const LABELS: Record<string, Record<string, string>> = {
  vi: { bookings: "Lịch hẹn", customers: "Khách hàng", sales: "Dịch vụ & Bán hàng", income: "Báo cáo thu nhập", staff: "Nhân viên", web: "Website & Marketing", settings: "Cài đặt" },
  en: { bookings: "Bookings", customers: "Clients", sales: "Services & Sales", income: "Income reports", staff: "Staff", web: "Website & Marketing", settings: "Settings" },
  fi: { bookings: "Varaukset", customers: "Asiakkaat", sales: "Palvelut & myynti", income: "Tuloraportit", staff: "Työntekijät", web: "Verkkosivut & markkinointi", settings: "Asetukset" },
};

/** Sorts the owner's links into the groups; a link no group names goes to the last one. */
export function ownerNavGroups(links: NavLink[], locale: string): NavGroup[] {
  const label = LABELS[locale] ?? LABELS.en;
  const byHref = new Map(links.map((l) => [l.href, l]));
  const used = new Set<string>();
  const groups = GROUPS.map((g) => {
    const items = g.hrefs.flatMap((h) => {
      const l = byHref.get(h);
      if (!l) return [];
      used.add(h);
      return [l];
    });
    return { key: g.key, label: label[g.key], links: items };
  });
  const rest = links.filter((l) => !used.has(l.href));
  groups[groups.length - 1].links.push(...rest);
  return groups.filter((g) => g.links.length > 0);
}
