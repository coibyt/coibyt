/** The sums behind /wiki/salon-toolkit/opening-cost. */
export const TOOLKIT_COUNTRIES = ["FI", "DE", "GB", "PL", "CZ", "VN"] as const;
export type Country = (typeof TOOLKIT_COUNTRIES)[number];
export const isToolkitCountry = (v: unknown): v is Country => TOOLKIT_COUNTRIES.includes(v as Country);
export const CURRENCY: Record<Country, { code: string; symbol: string }> = {
  FI: { code: "EUR", symbol: "€" },
  DE: { code: "EUR", symbol: "€" },
  GB: { code: "GBP", symbol: "£" },
  PL: { code: "PLN", symbol: "zł" },
  CZ: { code: "CZK", symbol: "Kč" },
  VN: { code: "VND", symbol: "₫" },
};

export const FIELDS = ["rent", "depositMonths", "preRent", "renovation", "equipment", "stock", "launch", "utilities", "insurance", "marketing", "misc", "loan", "wages", "ownPay", "seats", "perSeat", "days", "price", "vat", "material", "card", "share", "fill", "reserve", "cash"] as const;
export type Field = (typeof FIELDS)[number];
export type Inputs = Record<Field, number>;

/** Made-up numbers that only show how the form works; the page says so. */
export const EXAMPLE: Record<Country, Inputs> = {
  FI: { rent: 1200, depositMonths: 2, preRent: 1, renovation: 5000, equipment: 6000, stock: 1500, launch: 1000, utilities: 250, insurance: 250, marketing: 150, misc: 100, loan: 0, wages: 0, ownPay: 1800, seats: 2, perSeat: 5, days: 22, price: 50, vat: 25.5, material: 4, card: 2, share: 0, fill: 60, reserve: 3, cash: 0 },
  DE: { rent: 1300, depositMonths: 3, preRent: 1, renovation: 5000, equipment: 6000, stock: 1500, launch: 1000, utilities: 300, insurance: 250, marketing: 150, misc: 100, loan: 0, wages: 0, ownPay: 1800, seats: 2, perSeat: 5, days: 22, price: 45, vat: 19, material: 4, card: 2, share: 0, fill: 60, reserve: 3, cash: 0 },
  GB: { rent: 1200, depositMonths: 3, preRent: 1, renovation: 5000, equipment: 5000, stock: 1300, launch: 1000, utilities: 300, insurance: 100, marketing: 150, misc: 80, loan: 0, wages: 0, ownPay: 1700, seats: 2, perSeat: 5, days: 22, price: 38, vat: 0, material: 4, card: 2, share: 0, fill: 60, reserve: 3, cash: 0 },
  PL: { rent: 4000, depositMonths: 2, preRent: 1, renovation: 18000, equipment: 22000, stock: 5000, launch: 4000, utilities: 900, insurance: 1700, marketing: 500, misc: 400, loan: 0, wages: 0, ownPay: 5000, seats: 2, perSeat: 5, days: 22, price: 160, vat: 8, material: 15, card: 2, share: 0, fill: 60, reserve: 3, cash: 0 },
  CZ: { rent: 18000, depositMonths: 2, preRent: 1, renovation: 90000, equipment: 110000, stock: 25000, launch: 20000, utilities: 5000, insurance: 9000, marketing: 3000, misc: 2000, loan: 0, wages: 0, ownPay: 30000, seats: 2, perSeat: 5, days: 22, price: 800, vat: 0, material: 80, card: 2, share: 0, fill: 60, reserve: 3, cash: 0 },
  VN: { rent: 10000000, depositMonths: 2, preRent: 1, renovation: 22000000, equipment: 37350000, stock: 18000000, launch: 14000000, utilities: 2500000, insurance: 1000000, marketing: 2000000, misc: 1000000, loan: 0, wages: 10000000, ownPay: 10000000, seats: 4, perSeat: 5, days: 28, price: 200000, vat: 0, material: 25000, card: 0, share: 20, fill: 70, reserve: 3, cash: 0 },
};

/** Numbers kept on the visitor's device. Boxes added after they were saved start at zero, so an old total does not change by itself. */
const ADDED: Field[] = ["preRent", "misc", "cash"];
export const restore = (kept: Partial<Inputs>, c: Country) =>
  Object.fromEntries(FIELDS.map((f) => [f, typeof kept[f] === "number" ? kept[f] : ADDED.includes(f) ? 0 : EXAMPLE[c][f]])) as Inputs;

export interface Result {
  oneOff: number;
  fixed: number;
  reserve: number;
  capital: number;
  /** What one customer leaves after VAT, materials, card fees and the worker's share. */
  perClient: number;
  /** Customers needed to cover the fixed costs; null when every customer costs money. */
  clientsMonth: number | null;
  clientsDay: number | null;
  capacityDay: number;
  /** Profit or loss a month at the expected fill rate. */
  monthly: number;
  expectedDay: number;
  /** Months until the one-off money is earned back; null when it never is. */
  paybackMonths: number | null;
}

export function calculate(i: Inputs): Result {
  const oneOff = i.rent * (i.depositMonths + i.preRent) + i.renovation + i.equipment + i.stock + i.launch;
  const fixed = i.rent + i.utilities + i.insurance + i.marketing + i.misc + i.loan + i.wages + i.ownPay;
  const reserve = fixed * i.reserve;
  const net = i.price / (1 + i.vat / 100);
  const perClient = net - i.material - (i.price * i.card) / 100 - (net * i.share) / 100;
  const clientsMonth = perClient > 0 ? Math.ceil(fixed / perClient) : null;
  const capacityDay = i.seats * i.perSeat;
  const expectedDay = (capacityDay * i.fill) / 100;
  const monthly = expectedDay * i.days * perClient - fixed;
  return {
    oneOff,
    fixed,
    reserve,
    capital: oneOff + reserve,
    perClient,
    clientsMonth,
    clientsDay: clientsMonth !== null && i.days > 0 ? Math.ceil(clientsMonth / i.days) : null,
    capacityDay,
    monthly,
    expectedDay,
    paybackMonths: monthly > 0 ? Math.ceil(oneOff / monthly) : null,
  };
}
