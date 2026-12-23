/** The sums behind /wiki/salon-toolkit/opening-cost. */
export type Country = "FI" | "VN";

export const FIELDS = ["rent", "depositMonths", "renovation", "equipment", "stock", "launch", "utilities", "insurance", "marketing", "loan", "wages", "ownPay", "seats", "perSeat", "days", "price", "vat", "material", "card", "share", "fill", "reserve"] as const;
export type Field = (typeof FIELDS)[number];
export type Inputs = Record<Field, number>;

/** Made-up numbers that only show how the form works; the page says so. */
export const EXAMPLE: Record<Country, Inputs> = {
  FI: { rent: 1200, depositMonths: 2, renovation: 5000, equipment: 6000, stock: 1500, launch: 1000, utilities: 250, insurance: 250, marketing: 150, loan: 0, wages: 0, ownPay: 1800, seats: 2, perSeat: 5, days: 22, price: 50, vat: 25.5, material: 4, card: 2, share: 0, fill: 60, reserve: 3 },
  VN: { rent: 12000000, depositMonths: 3, renovation: 60000000, equipment: 70000000, stock: 20000000, launch: 10000000, utilities: 3000000, insurance: 1000000, marketing: 2000000, loan: 0, wages: 14000000, ownPay: 10000000, seats: 4, perSeat: 5, days: 28, price: 200000, vat: 0, material: 25000, card: 0, share: 20, fill: 70, reserve: 3 },
};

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
  const oneOff = i.rent * i.depositMonths + i.renovation + i.equipment + i.stock + i.launch;
  const fixed = i.rent + i.utilities + i.insurance + i.marketing + i.loan + i.wages + i.ownPay;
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
